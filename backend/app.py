# ==========================================
# GEVENT MONKEY PATCHING (MANDATORY TO BE AT THE VERY TOP)
# This fixes the MonkeyPatchWarning and prevents RecursionError with Gunicorn
# ==========================================
from gevent import monkey
monkey.patch_all()

import os
import re
import html
import json
import time
import socket
import logging
import shutil
import subprocess
import threading
import ipaddress
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlparse, urljoin
from flask import Flask, request, jsonify, Response, stream_with_context
from flask_cors import CORS
from flask_compress import Compress
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from werkzeug.middleware.proxy_fix import ProxyFix
import yt_dlp
import requests

# Ensure Deno binary is on PATH so gunicorn worker subprocesses inherit it.
# Check the actual binary file (not just the directory) to be certain it exists.
_deno_bin_candidates = [
    os.path.expanduser('~/.deno/bin/deno'),
    '/opt/render/.deno/bin/deno',
    '/root/.deno/bin/deno',
]
for _deno_bin in _deno_bin_candidates:
    if os.path.isfile(_deno_bin):
        _deno_dir = os.path.dirname(_deno_bin)
        if _deno_dir not in os.environ.get('PATH', ''):
            os.environ['PATH'] = _deno_dir + os.pathsep + os.environ.get('PATH', '')
        break

def get_ffmpeg_path():
    """Locates ffmpeg executable from PATH or bundled imageio-ffmpeg."""
    path = shutil.which('ffmpeg')
    if path:
        return path
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        pass
    return 'ffmpeg'

# Initialize Flask & Middleware
app = Flask(__name__)

# Apply ProxyFix to correctly get client IP behind reverse proxies (like Render load balancers)
app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1, x_port=1)

# ==========================================
# 🛡️ 1. STRICT CORS POLICY (SECURITY) 🛡️
# ==========================================
# Tool sites on their own domains: EXTRA_ORIGINS="https://a.com,https://www.a.com"
EXTRA_ORIGINS = [o.strip().rstrip("/") for o in os.environ.get("EXTRA_ORIGINS", "").split(",") if o.strip()]
CORS(app, resources={r"/api/*": {
    "origins": EXTRA_ORIGINS + [
        "https://downsocial.net",
        "https://www.downsocial.net",
        "https://video-downloader-mehran7.vercel.app",
        "https://video-downloader-lemon-three.vercel.app",
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:5000",
        "http://127.0.0.1:5000",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
        "http://localhost:8080",
        "http://127.0.0.1:8080"
    ]
}})

compress = Compress()
compress.init_app(app)

# ==========================================
# 🛑 2. RATE LIMITING (ANTI-DDoS & SPAM PROTECTION) 🛑
# Supports distributed Redis backend when available (Gunicorn multi-worker)
# ==========================================
storage_uri = os.environ.get("REDIS_URL") or os.environ.get("REDIS_TLS_URL") or "memory://"
limiter = Limiter(
    get_remote_address,
    app=app,
    default_limits=["5000 per day", "100 per minute"],
    storage_uri=storage_uri
)

# Configure Logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

# ==========================================
# 🔒 3. ANTI-SSRF & SAFE URL VALIDATION 🔒
# ==========================================
BLOCKED_NETWORKS = [
    ipaddress.ip_network("0.0.0.0/8"),
    ipaddress.ip_network("10.0.0.0/8"),
    ipaddress.ip_network("100.64.0.0/10"),
    ipaddress.ip_network("127.0.0.0/8"),
    ipaddress.ip_network("169.254.0.0/16"),
    ipaddress.ip_network("172.16.0.0/12"),
    ipaddress.ip_network("192.168.0.0/16"),
    ipaddress.ip_network("198.18.0.0/15"),
    ipaddress.ip_network("224.0.0.0/4"),
    ipaddress.ip_network("240.0.0.0/4"),
    ipaddress.ip_network("::1/128"),
    ipaddress.ip_network("fc00::/7"),
    ipaddress.ip_network("fe80::/10"),
    ipaddress.ip_network("::ffff:0:0/96"),
]

ALLOWED_HOST_SUFFIXES = (
    # Meta / Facebook / Instagram / Threads
    "fbcdn.net", "facebook.com", "fb.watch", "fb.gg",
    "cdninstagram.com", "instagram.com", "instagram.net", "instagr.am",
    "threads.net",
    # TikTok / ByteDance
    "tiktokcdn.com", "tiktokcdn-us.com", "tiktokcdn-eu.com", "tiktok.com",
    "byteoversea.com", "ibyteimg.com", "musical.ly",
    "muscdn.com", "tiktokv.com", "tiktokv.us",
    # Google / YouTube
    "googlevideo.com", "ytimg.com", "youtube.com", "youtu.be",
    "googleusercontent.com",
    # Snapchat
    "sc-cdn.net", "snapchat.com",
    # Standard Media CDNs used by verified platforms
    "akamaihd.net", "akamaized.net", "cloudfront.net", "fastly.net"
)

def is_ip_blocked(ip_obj) -> bool:
    """Checks if an IP address falls in private, loopback, link-local or reserved ranges."""
    return (
        ip_obj.is_private or 
        ip_obj.is_loopback or 
        ip_obj.is_link_local or 
        ip_obj.is_multicast or 
        ip_obj.is_reserved or 
        any(ip_obj in net for net in BLOCKED_NETWORKS)
    )

def is_safe_web_url(url: str) -> bool:
    """Validates public HTTP/HTTPS URLs (used for user input /api/download & unshortener hops)."""
    if not url or not isinstance(url, str):
        return False
    try:
        parsed = urlparse(url.strip())
        if parsed.scheme not in ("http", "https") or not parsed.hostname:
            return False
        hostname = parsed.hostname.lower()
        if hostname in ("localhost", "127.0.0.1", "::1") or hostname.endswith(".local") or hostname.endswith(".internal"):
            return False

        # Verify DNS resolution points to a public IP
        try:
            addr_info = socket.getaddrinfo(hostname, None)
            for res in addr_info:
                ip = ipaddress.ip_address(res[4][0])
                if is_ip_blocked(ip):
                    return False
        except socket.gaierror:
            return False

        return True
    except Exception:
        return False

def is_safe_media_url(url: str) -> bool:
    """Validates that a URL is a safe media streaming URL from an authorized CDN/platform (used for /api/direct)."""
    if not url or not isinstance(url, str):
        return False
    try:
        parsed = urlparse(url.strip())
        if parsed.scheme not in ("http", "https") or not parsed.hostname:
            return False
        hostname = parsed.hostname.lower()

        # Reject local/internal hostnames
        if hostname in ("localhost", "127.0.0.1", "::1") or hostname.endswith(".local") or hostname.endswith(".internal"):
            return False

        # Enforce authorized media CDN domain allow-list
        is_allowed = any(hostname == domain or hostname.endswith("." + domain) for domain in ALLOWED_HOST_SUFFIXES)
        if not is_allowed:
            logging.warning(f"[SSRF BLOCKED] Media host not in allow-list: {hostname}")
            return False

        # Verify resolved IP addresses are not private/reserved
        try:
            addr_info = socket.getaddrinfo(hostname, None)
            for res in addr_info:
                ip = ipaddress.ip_address(res[4][0])
                if is_ip_blocked(ip):
                    return False
        except socket.gaierror:
            pass

        return True
    except Exception:
        return False

# ==========================================
# 🚀 4. TTL CACHE 🚀
# ==========================================
class SimpleTTLCache:
    def __init__(self, ttl_seconds=1800):
        self.cache = {}
        self.ttl = ttl_seconds

    def get(self, key):
        if key in self.cache:
            entry = self.cache[key]
            if time.time() - entry['timestamp'] < self.ttl:
                logging.info(f"[CACHE HIT] Serving from memory: {key}")
                return entry['data']
            else:
                del self.cache[key]
        return None

    def set(self, key, value):
        self.cache[key] = {'data': value, 'timestamp': time.time()}

video_cache = SimpleTTLCache(ttl_seconds=120)

http_session = requests.Session()
adapter = requests.adapters.HTTPAdapter(pool_connections=200, pool_maxsize=500)
http_session.mount("http://", adapter)
http_session.mount("https://", adapter)

def resolve_short_url(url):
    """
    Manually resolves redirects for shortened URLs across all platforms
    (Facebook, TikTok, YouTube Shorts, Instagram, Snapchat, Threads, bit.ly, etc.)
    with strict SSRF redirect hop validation.
    """
    if not url or not is_safe_web_url(url):
        return url

    # Normalize threads.com to threads.net so yt-dlp recognizes the domain
    if 'threads.com' in url.lower():
        url = re.sub(r'threads\.com', 'threads.net', url, flags=re.IGNORECASE)

    short_patterns = [
        "/share/", "fb.watch", "fb.gg", "facebook.com/share",
        "vm.tiktok.com", "vt.tiktok.com", "tiktok.com/t/",
        "youtu.be", "youtube.com/shorts",
        "instagr.am", "instagram.com/share", "instagram.com/reel",
        "snapchat.com/t/", "t.co", "bit.ly", "tinyurl.com"
    ]

    is_short = any(pattern in url.lower() for pattern in short_patterns)

    if is_short:
        try:
            logging.info(f"[UNSHORTENER] Resolving shortened URL: {url}")
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36'
            }
            
            current_url = url
            # Follow redirects up to 6 hops with SSRF checking
            for _ in range(6):
                res = http_session.head(current_url, headers=headers, allow_redirects=False, timeout=6)
                if res.status_code in [301, 302, 303, 307, 308] and 'Location' in res.headers:
                    next_url = res.headers['Location']
                    if next_url.startswith('/'):
                        next_url = urljoin(current_url, next_url)
                    if not is_safe_web_url(next_url):
                        logging.warning(f"[UNSHORTENER BLOCKED] Suspicious redirect target: {next_url}")
                        break
                    # Detect Instagram/Threads login redirect — return original URL
                    # so yt-dlp can attempt extraction with its own cookies/session
                    parsed_next = urlparse(next_url)
                    if parsed_next.path.startswith('/accounts/login') or \
                       parsed_next.path.startswith('/login') or \
                       'accounts/login' in next_url or \
                       'login' in parsed_next.path.lower() and any(
                           d in parsed_next.netloc for d in ['instagram.com', 'threads.com', 'threads.net']
                       ):
                        logging.warning(f"[UNSHORTENER] Login redirect detected, returning original URL: {url}")
                        return url
                    current_url = next_url
                else:
                    break
            
            if 'threads.com' in current_url.lower():
                current_url = re.sub(r'threads\.com', 'threads.net', current_url, flags=re.IGNORECASE)
                    
            logging.info(f"[UNSHORTENER] Successfully un-shortened: {url} -> {current_url}")
            return current_url
        except Exception as e:
            logging.error(f"[UNSHORTENER ERROR] Failed to un-shorten URL: {str(e)}")
            
    return url

def get_platform_prefix(url):
    url_low = (url or '').lower()
    if 'youtube' in url_low or 'youtu.be' in url_low:
        return 'YT'
    elif 'instagram' in url_low or 'instagr.am' in url_low:
        return 'Insta'
    elif 'tiktok' in url_low:
        return 'TikTok'
    elif 'snapchat' in url_low:
        return 'Snap'
    elif 'threads' in url_low:
        return 'Threads'
    elif 'facebook' in url_low or 'fb.' in url_low:
        return 'FB'
    return 'Downsocial'

def get_platform_request_headers(url, extra_headers=None):
    """
    Constructs platform-optimized headers including required Referer for TikTok,
    Instagram, Facebook, and YouTube CDN media streams.
    """
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
        'Accept': '*/*',
        'Accept-Encoding': 'identity'
    }
    url_low = (url or '').lower()
    
    # TikTok / ByteDance CDN requires Referer https://www.tiktok.com/
    if any(k in url_low for k in ['tiktok', 'muscdn', 'tiktokv', 'byteoversea', 'ibyteimg']):
        headers['Referer'] = 'https://www.tiktok.com/'
    # Instagram CDN
    elif any(k in url_low for k in ['instagram', 'cdninstagram', 'instagr.am']):
        headers['Referer'] = 'https://www.instagram.com/'
    # Facebook CDN
    elif any(k in url_low for k in ['facebook', 'fbcdn.net', 'fb.watch', 'fb.gg']):
        headers['Referer'] = 'https://www.facebook.com/'
    # YouTube CDN (googlevideo.com should NOT have youtube.com referer as android client streams reject it)
    elif 'googlevideo.com' in url_low:
        headers['User-Agent'] = 'com.google.android.youtube/19.29.37 (Linux; U; Android 14) gzip'
    elif any(k in url_low for k in ['youtube', 'ytimg', 'youtu.be']):
        headers['Referer'] = 'https://www.youtube.com/'

    if extra_headers:
        headers.update(extra_headers)
    return headers

def get_youtube_cookie_file():
    possible_cookie_paths = [
        '/etc/secrets/cookies.txt',
        '/etc/secrets/cookies',
        '/etc/secrets/youtube_cookies.txt',
        '/etc/secrets/youtube_cookies',
        '/etc/secrets/yt_cookies.txt',
        '/etc/secrets/yt_cookies',
        '/etc/secrets/yt-cookies.txt',
        '/etc/secrets/cookies 1.txt',
        '/etc/secrets/cookies_1.txt',
        '/etc/secrets/cookies 1',
        '/etc/secrets/cookies 2.txt',
        '/etc/secrets/cookies_2.txt',
        '/etc/secrets/cookies 2',
        '/etc/secrets/cookies 3.txt',
        '/etc/secrets/cookies_3.txt',
        '/etc/secrets/cookies 3',
        os.path.join(os.path.dirname(__file__), 'cookies.txt'),
        os.path.join(os.path.dirname(__file__), 'cookies 1.txt'),
        os.path.join(os.path.dirname(__file__), 'cookies_1.txt'),
        os.path.join(os.path.dirname(__file__), 'cookies 2.txt'),
        os.path.join(os.path.dirname(__file__), 'cookies_2.txt'),
        os.path.join(os.path.dirname(__file__), 'cookies 3.txt'),
        os.path.join(os.path.dirname(__file__), 'cookies_3.txt'),
        os.path.join(os.path.dirname(__file__), 'cookies'),
    ]
    existing = [p for p in possible_cookie_paths if os.path.exists(p) and os.path.isfile(p)]
    if existing:
        try:
            import tempfile
            writable = os.path.join(tempfile.gettempdir(), 'yt_cookies.txt')
            shutil.copyfile(existing[0], writable)
            return writable
        except Exception:
            return existing[0]

    # Check environment variable YOUTUBE_COOKIES or COOKIES
    for env_var in ['YOUTUBE_COOKIES', 'COOKIES', 'COOKIES_CONTENT', 'COOKIE_DATA']:
        raw_cookies = os.environ.get(env_var)
        if raw_cookies and len(raw_cookies.strip()) > 50:
            try:
                import tempfile
                writable = os.path.join(tempfile.gettempdir(), 'yt_env_cookies.txt')
                with open(writable, 'w', encoding='utf-8') as cf:
                    cf.write(raw_cookies.strip())
                return writable
            except Exception:
                pass
    return None

def get_youtube_proxy():
    """Returns the optional YouTube proxy URL from the environment, or None."""
    proxy = (os.environ.get("PROXY_URL") or os.environ.get("HTTP_PROXY") or os.environ.get("HTTPS_PROXY") or '').strip()
    if proxy and not proxy.startswith(("http://", "https://", "socks5://", "socks4://")):
        proxy = "http://" + proxy
    return proxy or None

def get_ydl_options(url=None, use_cookies=True, use_proxy=True):
    is_youtube = bool(url) and ('youtube.com' in url.lower() or 'youtu.be' in url.lower())
    is_instagram = bool(url) and ('instagram.com' in url.lower() or 'instagr.am' in url.lower())
    is_threads = bool(url) and ('threads.com' in url.lower() or 'threads.net' in url.lower())

    opts = {
        'quiet': True,
        'no_warnings': True,
        'noplaylist': True,
        'nocheckcertificate': False,
        'extract_flat': False,
        'geo_bypass': True,
        'format': 'best/bestvideo*+bestaudio/best*',
        # Fail fast so fallbacks can run before the visitor gives up
        'socket_timeout': 12,
        'retries': 1,
        'extractor_retries': 1,
        'extractor_args': {
            'tiktok': {
                'app_version': ['34.1.2'],
                'manifest_app_version': ['34.1.2']
            }
        },
        'http_headers': {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
            'Sec-Fetch-Mode': 'navigate'
        }
    }

    # YouTube: check cookies & apply anti-bot client configurations
    if is_youtube:
        # 'android' must come before 'android_vr': both offer the MP4 with sound (itag 18),
        # but android_vr links usually stop with a 403 after the first 1 MB.
        yt_cookie_file = get_youtube_cookie_file() if use_cookies else None
        if yt_cookie_file:
            opts['cookiefile'] = yt_cookie_file
            opts['extractor_args']['youtube'] = {'player_client': ['web', 'mweb', 'android', 'android_vr']}
            logging.info(f"[COOKIES] Auto-loaded YouTube cookies from: {yt_cookie_file}")
        else:
            opts['extractor_args']['youtube'] = {'player_client': ['android', 'android_vr']}

        # Optional proxy support specifically for YouTube (bypasses datacenter IP bot detection)
        proxy = get_youtube_proxy() if use_proxy else None
        if proxy:
            opts['proxy'] = proxy
            logging.info("[PROXY] Using the configured proxy for YouTube extraction")

    # Enable JS runtimes for YouTube signature / n-challenge solving (Deno on Render, Node locally)
    js_runtimes = {}
    deno_path = shutil.which('deno')
    node_path = shutil.which('node')
    if deno_path:
        js_runtimes['deno'] = {}
        logging.info(f"[JS_RUNTIME] Deno found at: {deno_path}")
    elif node_path:
        js_runtimes['node'] = {}
        logging.info(f"[JS_RUNTIME] Node found at: {node_path}")
    else:
        logging.warning("[JS_RUNTIME] No JS runtime found on PATH — YouTube n-challenge solving unavailable")
    if js_runtimes:
        opts['js_runtimes'] = js_runtimes

    # --- Instagram / Threads cookies ---
    # Instagram and Threads require a logged-in session on datacenter IPs to avoid 429.
    # Add a secret file named 'insta_cookies' on Render Environment → Secret Files.
    if use_cookies and (is_instagram or is_threads):
        insta_cookie_paths = [
            '/etc/secrets/insta_cookies.txt',
            '/etc/secrets/insta_cookies',
            '/etc/secrets/insta_cookies_1.txt',
            '/etc/secrets/insta_cookies_1',
            os.path.join(os.path.dirname(__file__), 'insta_cookies.txt'),
            os.path.join(os.path.dirname(__file__), 'insta_cookies'),
        ]
        insta_cookie_file = next((p for p in insta_cookie_paths if os.path.isfile(p)), None)
        if insta_cookie_file:
            try:
                import tempfile
                temp_insta = os.path.join(tempfile.gettempdir(), 'insta_cookies.txt')
                shutil.copyfile(insta_cookie_file, temp_insta)
                opts['cookiefile'] = temp_insta
                logging.info(f"[COOKIES] Auto-loaded cookies for Instagram/Threads from: {insta_cookie_file}")
            except Exception as e:
                opts['cookiefile'] = insta_cookie_file
                logging.warning(f"[COOKIES] Using insta cookies directly: {e}")
        else:
            logging.warning("[COOKIES] No insta_cookies file found — Instagram/Threads may hit 429 on datacenter IPs")

    return opts

PAGE_HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
    'Sec-Fetch-Site': 'none',
    'Sec-Fetch-Mode': 'navigate',
}

def host_matches(url, *domains):
    host = (urlparse(url or '').hostname or '').lower()
    return any(host == d or host.endswith('.' + d) for d in domains)

def load_cookie_file(cookie_file):
    cookies = {}
    with open(cookie_file, 'r', encoding='utf-8', errors='ignore') as f:
        for line in f.read().splitlines():
            parts = line.split('\t')
            if len(parts) >= 7:
                cookies[parts[5]] = parts[6]
    return cookies

def direct_result(platform, media_type, title, high, normal=None, thumbnail=''):
    normal = normal or high
    return {
        "success": True, "type": media_type, "platform": platform, "title": title,
        "thumbnail": thumbnail, "duration": 0,
        "video_high": high, "video_normal": normal, "audio_high": high, "audio_normal": normal
    }

def find_threads_post(node, code):
    """Finds the requested post in the page JSON (the page also embeds replies and other posts)."""
    if isinstance(node, dict):
        if node.get('code') == code and ('video_versions' in node or 'image_versions2' in node):
            return node
        node = list(node.values())
    if isinstance(node, list):
        for child in node:
            found = find_threads_post(child, code)
            if found:
                return found
    return None

def parse_threads_page(page, code):
    for script in re.findall(r'<script type="application/json"[^>]*>(.*?)</script>', page, re.S):
        if code not in script or 'video_versions' not in script:
            continue
        try:
            post = find_threads_post(json.loads(script), code)
        except ValueError:
            continue
        if not post:
            continue
        title = ((post.get('caption') or {}).get('text') or 'Threads Post').strip()
        items = [post] + (post.get('carousel_media') or [])
        images = [c['url'] for i in items for c in ((i.get('image_versions2') or {}).get('candidates') or [])[:1] if c.get('url')]
        thumbnail = images[0] if images else ''
        for item in items:
            videos = [v['url'] for v in (item.get('video_versions') or []) if v.get('url')]
            if videos:
                return direct_result('threads', 'video', title, videos[0], videos[-1], thumbnail)
        if images:
            return direct_result('threads', 'image', title, images[0], thumbnail=thumbnail)
    return None

def extract_threads_direct(url, cookie_file=None):
    """
    Direct extraction for Threads posts. Tries the post page with session cookies, then
    without them (expired cookies redirect to the home page), then the public embed page.
    """
    code_m = re.search(r'/(?:post|t)/([A-Za-z0-9_\-]+)', url)
    if not code_m:
        return None
    code = code_m.group(1)

    cookie_sets = [{}]
    if cookie_file and os.path.exists(cookie_file):
        cookie_sets.insert(0, load_cookie_file(cookie_file))
    for cookies in cookie_sets:
        try:
            r = requests.get(url, headers=PAGE_HEADERS, cookies=cookies, timeout=12)
            result = parse_threads_page(r.text, code) if r.status_code == 200 else None
            if result:
                return result
        except Exception as e:
            logging.warning(f"[THREADS DIRECT ERROR] {e}")

    try:
        embed_url = url.split('?')[0].split('#')[0].rstrip('/') + '/embed'
        r = requests.get(embed_url, headers=PAGE_HEADERS, timeout=12)
        video_m = re.search(r'<video.*?src="([^"]+)"', r.text, re.S)
        if r.status_code == 200 and video_m:
            return direct_result('threads', 'video', 'Threads Video', html.unescape(video_m.group(1)))
    except Exception as e:
        logging.warning(f"[THREADS EMBED ERROR] {e}")
    return None

def extract_snapchat_direct(url):
    """Reads the public video URL from a Snapchat page (yt-dlp gets 403 on these)."""
    try:
        r = requests.get(url, headers=PAGE_HEADERS, timeout=12)
        if r.status_code != 200:
            return None
        meta = {}
        for tag in re.findall(r'<meta[^>]+>', r.text):
            key = re.search(r'(?:property|name)="([^"]+)"', tag)
            value = re.search(r'content="([^"]*)"', tag)
            if key and value:
                meta.setdefault(key.group(1), html.unescape(value.group(1)))
        video = meta.get('og:video:secure_url') or meta.get('og:video:url') or meta.get('og:video')
        if not video:
            content_m = re.search(r'"contentUrl":("(?:[^"\\]|\\.)+")', r.text)
            video = json.loads(content_m.group(1)) if content_m else None
        if not video or not is_safe_media_url(video):
            return None
        return direct_result('snapchat', 'video', meta.get('og:title') or 'Snapchat Video', video,
                             thumbnail=meta.get('og:image', ''))
    except Exception as e:
        logging.warning(f"[SNAPCHAT DIRECT ERROR] {e}")
        return None

EXTRACTION_BUDGET_SECONDS = 50
YT_CHUNK_SIZE = 10 * 1024 * 1024

def youtube_link_is_complete(fmt, proxy=None):
    """
    Some YouTube links serve only the first 1 MB and answer 403 to anything larger.
    Sends the same first request as open_media, so a passing link will really download.
    """
    proxies = {'http': proxy, 'https': proxy} if proxy else None
    headers = get_platform_request_headers(fmt['url'], {'Range': f'bytes=0-{YT_CHUNK_SIZE - 1}'})
    try:
        with http_session.get(fmt['url'], stream=True, headers=headers, timeout=(5, 8), proxies=proxies) as r:
            return r.status_code == 206
    except requests.exceptions.RequestException:
        return False

def keep_complete_youtube_formats(info, proxy=None):
    """Keeps only the YouTube files with sound that can be downloaded to the end."""
    candidates = [
        f for f in info.get('formats', [])
        if f.get('url') and f.get('protocol') in ('http', 'https') and f.get('acodec') not in (None, 'none')
    ]
    with ThreadPoolExecutor(max_workers=6) as pool:
        complete = list(pool.map(lambda f: youtube_link_is_complete(f, proxy), candidates))
    info['formats'] = [f for f, ok in zip(candidates, complete) if ok]
    if not any(f.get('vcodec') != 'none' for f in info['formats']):
        raise Exception("YouTube returned no downloadable video file with sound")

def extraction_attempts(url):
    """yt-dlp option sets to try in order, from the fastest route to the slowest."""
    if host_matches(url, 'youtube.com', 'youtu.be'):
        has_cookies, has_proxy = bool(get_youtube_cookie_file()), bool(get_youtube_proxy())
        attempts = [get_ydl_options(url, use_cookies=False, use_proxy=False)]
        if has_cookies:
            attempts.append(get_ydl_options(url, use_proxy=False))
        if has_proxy:
            attempts.append(get_ydl_options(url, use_cookies=False))
        return attempts
    attempts = [get_ydl_options(url)]
    if attempts[0].get('cookiefile'):
        # Expired Instagram cookies break extraction that works fine without a login
        attempts.append(get_ydl_options(url, use_cookies=False))
    return attempts

def extract_with_fallbacks(url):
    started = time.time()
    first_error = None
    for number, opts in enumerate(extraction_attempts(url), 1):
        if first_error and time.time() - started > EXTRACTION_BUDGET_SECONDS:
            break
        try:
            with yt_dlp.YoutubeDL(opts) as ydl:
                logging.info(f"[EXTRACTION START] Attempt {number} for: {url}")
                info = ydl.extract_info(url, download=False)
                if not info:
                    raise Exception("Empty metadata received from yt-dlp")
                if host_matches(url, 'youtube.com', 'youtu.be'):
                    keep_complete_youtube_formats(info, opts.get('proxy'))
                # Sync TikTok session cookies into http_session for CDN streaming.
                if 'tiktok.com' in url.lower():
                    for c in ydl.cookiejar:
                        http_session.cookies.set(c.name, c.value, domain='.tiktok.com', path='/')
                        http_session.cookies.set_cookie(c)
                return info
        except Exception as e:
            logging.warning(f"[EXTRACTION] Attempt {number} failed: {e}")
            first_error = first_error or e
    raise first_error

# ==========================================
# 🎯 ROUTE 1: UNIVERSAL EXTRACTION ENGINE 🎯
# ==========================================
@app.route('/api/download', methods=['GET'])
@limiter.limit("20 per minute")
def download_video():
    url = request.args.get('url')
    
    if not url:
        return jsonify({"success": False, "error": "URL is required!"}), 400

    if not is_safe_web_url(url):
        return jsonify({"success": False, "error": "Invalid or prohibited URL."}), 400

    resolved_url = resolve_short_url(url)
    if not is_safe_web_url(resolved_url):
        return jsonify({"success": False, "error": "Invalid or prohibited redirect destination."}), 400

    cached_data = video_cache.get(resolved_url)
    if cached_data:
        return jsonify(cached_data)

    # Direct page extraction for platforms yt-dlp cannot handle
    direct_res = None
    if host_matches(resolved_url, 'threads.net', 'threads.com'):
        direct_res = extract_threads_direct(resolved_url, get_ydl_options(resolved_url).get('cookiefile'))
    elif host_matches(resolved_url, 'snapchat.com'):
        direct_res = extract_snapchat_direct(resolved_url)
    if direct_res:
        logging.info(f"[DIRECT SUCCESS] {direct_res['platform']}: {direct_res['title'][:30]}")
        video_cache.set(resolved_url, direct_res)
        return jsonify(direct_res)

    try:
        try:
            info = extract_with_fallbacks(resolved_url)
        except Exception:
            # Threads posts often exist on Instagram under the same ID
            post_m = re.search(r'/(?:post|share|t)/([A-Za-z0-9_\-]+)', resolved_url)
            if not (post_m and host_matches(resolved_url, 'threads.net', 'threads.com')):
                raise
            info = extract_with_fallbacks(f"https://www.instagram.com/p/{post_m.group(1)}/")

        media_type = "image" if info.get('_type') == 'url_transparent' and not info.get('formats') else "video"
        
        video_high = None
        video_normal = None
        audio_high = None
        audio_normal = None

        formats = info.get('formats', [])
        # /api/direct streams plain files, so ignore HLS/DASH playlists when a file is available
        formats = [f for f in formats if f.get('protocol') in (None, 'http', 'https')] or formats

        if formats:
            # 1. Complete progressive video formats (contain BOTH video and audio)
            # A format has video and audio if:
            # - It has a direct URL
            # - Its extension is a video format (mp4, webm, mov, mkv)
            # - Its video codec is NOT 'none' and resolution is NOT 'audio only'
            # - Its audio codec is NOT 'none' (literal string 'none' means silent stream)
            # - Its format_note is NOT 'DASH video' (which is video-only)
            complete_video_formats = [
                f for f in formats 
                if f.get('url')
                and f.get('vcodec') != 'none' 
                and f.get('acodec') != 'none'
                and f.get('ext') in ['mp4', 'webm', 'mkv', 'mov']
                and f.get('resolution') != 'audio only'
                and (f.get('format_note') or '') != 'DASH video'
            ]
            
            # 2. Audio-only formats (for dedicated audio extraction)
            audio_only_formats = [
                f for f in formats 
                if (f.get('vcodec') == 'none' or f.get('resolution') == 'audio only')
                and f.get('acodec') and f.get('acodec') != 'none'
                and f.get('url')
            ]
            
            # 3. Any format containing audio (fallback for audio extraction)
            any_audio_formats = [
                f for f in formats 
                if f.get('acodec') and f.get('acodec') != 'none'
                and f.get('url')
            ]

            # 4. Fallback video-only streams (ONLY used if NO stream with audio exists anywhere)
            silent_video_formats = [
                f for f in formats 
                if f.get('url')
                and f.get('vcodec') != 'none'
                and f.get('ext') in ['mp4', 'webm', 'mkv', 'mov']
                and f.get('resolution') != 'audio only'
            ]

            # Map Video High & Normal
            if complete_video_formats:
                sorted_videos = sorted(
                    complete_video_formats,
                    key=lambda x: (x.get('height') or 0, x.get('tbr') or 0, x.get('filesize') or 0),
                    reverse=True
                )
                video_high = sorted_videos[0].get('url')
                video_normal = sorted_videos[-1].get('url') if len(sorted_videos) > 1 else video_high
            elif info.get('url'):
                video_high = info.get('url')
                video_normal = info.get('url')
            elif silent_video_formats:
                sorted_videos = sorted(
                    silent_video_formats,
                    key=lambda x: (x.get('height') or 0, x.get('tbr') or 0, x.get('filesize') or 0),
                    reverse=True
                )
                video_high = sorted_videos[0].get('url')
                video_normal = sorted_videos[-1].get('url') if len(sorted_videos) > 1 else video_high
            else:
                video_high = info.get('url')
                video_normal = info.get('url')

            # Map Audio High & Normal
            if audio_only_formats:
                sorted_audios = sorted(
                    audio_only_formats,
                    key=lambda x: (x.get('abr') or 0, x.get('filesize') or 0, x.get('tbr') or 0),
                    reverse=True
                )
                audio_high = sorted_audios[0].get('url')
                audio_normal = sorted_audios[-1].get('url') if len(sorted_audios) > 1 else audio_high
            elif any_audio_formats:
                sorted_audios = sorted(
                    any_audio_formats,
                    key=lambda x: (x.get('abr') or 0, x.get('tbr') or 0),
                    reverse=True
                )
                audio_high = sorted_audios[0].get('url')
                audio_normal = sorted_audios[-1].get('url') if len(sorted_audios) > 1 else audio_high
            elif complete_video_formats:
                audio_high = complete_video_formats[0].get('url')
                audio_normal = complete_video_formats[-1].get('url')
            else:
                audio_high = video_high
                audio_normal = video_normal
        else:
            # Direct single media URL fallback
            direct_url = info.get('url')
            video_high = direct_url
            video_normal = direct_url
            audio_high = direct_url
            audio_normal = direct_url

        # Ensure fallbacks if any field is still None
        video_high = video_high or video_normal or info.get('url')
        video_normal = video_normal or video_high or info.get('url')
        audio_high = audio_high or video_high
        audio_normal = audio_normal or audio_high

        response_data = {
            "success": True,
            "type": media_type,
            "title": info.get('title', 'Social Media Video'),
            "thumbnail": info.get('thumbnail', ''),
            "duration": info.get('duration', 0),
            "video_high": video_high,
            "video_normal": video_normal,
            "audio_high": audio_high,
            "audio_normal": audio_normal
        }

        video_cache.set(resolved_url, response_data)
        logging.info(f"[EXTRACTION SUCCESS] '{response_data['title'][:40]}' successfully mapped.")
        return jsonify(response_data)

    except yt_dlp.utils.DownloadError as de:
        logging.error(f"[EXTRACTION ERROR] yt-dlp error: {str(de)}")
        return jsonify({
            "success": False, 
            "error": "Could not extract video. It might be private, deleted, or require login.",
            "details": str(de)
        }), 400
    except Exception as e:
        error_msg = str(e)
        logging.error(f"[SERVER ERROR] Unexpected error: {error_msg}")
        return jsonify({"success": False, "error": "Could not process this video link. Please verify the URL and try again."}), 500

# ==========================================
# ⚡ ROUTE 2: ADVANCED STREAMING PROXY & MP3 CONVERTER ⚡
# ==========================================
class MediaUpstreamError(Exception):
    def __init__(self, status_code):
        super().__init__(f"Upstream status {status_code}")
        self.status_code = status_code

def open_media(file_url, range_header=None):
    """
    Opens a CDN media file and returns (status, headers, chunk iterator).
    YouTube's CDN rejects unbounded requests, so its files are fetched in bounded ranges.
    YouTube links are also tied to the IP that extracted them, so a 403 is retried via the proxy.
    """
    is_yt = host_matches(file_url, 'googlevideo.com')
    range_m = re.fullmatch(r'bytes=(\d+)-(\d*)', range_header or 'bytes=0-') if is_yt else None

    def fetch(byte_range, proxies):
        headers = get_platform_request_headers(file_url, {'Range': byte_range} if byte_range else None)
        return http_session.get(file_url, stream=True, headers=headers, timeout=(5, 30), proxies=proxies)

    first_range = range_header
    if range_m:
        start = int(range_m.group(1))
        last_wanted = int(range_m.group(2)) if range_m.group(2) else None
        first_end = start + YT_CHUNK_SIZE - 1
        if last_wanted is not None:
            first_end = min(first_end, last_wanted)
        first_range = f'bytes={start}-{first_end}'

    proxy = get_youtube_proxy() if is_yt else None
    routes = [None] + ([{'http': proxy, 'https': proxy}] if proxy else [])
    for proxies in routes:
        res = fetch(first_range, proxies)
        if res.status_code in (200, 206):
            break
        res.close()
    else:
        raise MediaUpstreamError(res.status_code)

    headers = {k: res.headers[k] for k in ('Content-Type', 'Content-Length', 'Content-Range') if k in res.headers}
    total_m = re.search(r'/(\d+)$', res.headers.get('Content-Range', ''))
    chunked = bool(range_m and res.status_code == 206 and total_m)
    status = res.status_code
    if chunked:
        total = int(total_m.group(1))
        end = total - 1 if last_wanted is None else min(last_wanted, total - 1)
        headers['Content-Length'] = str(end - start + 1)
        headers['Content-Range'] = f'bytes {start}-{end}/{total}'
        if not range_header:
            status = 200
            del headers['Content-Range']

    def chunks():
        current = res
        try:
            yield from current.iter_content(chunk_size=256 * 1024)
            if chunked:
                position = first_end + 1
                while position <= end:
                    current.close()
                    chunk_end = min(position + YT_CHUNK_SIZE - 1, end)
                    current = fetch(f'bytes={position}-{chunk_end}', proxies)
                    if current.status_code != 206:
                        raise MediaUpstreamError(current.status_code)
                    yield from current.iter_content(chunk_size=256 * 1024)
                    position = chunk_end + 1
        finally:
            current.close()

    return status, headers, chunks()

ALLOWED_FILE_TYPES = {'mp4', 'mp3', 'audio', 'jpg', 'jpeg', 'png', 'webp'}

@app.route('/api/direct', methods=['GET'])
@limiter.limit("25 per minute")
def direct_download():
    file_url = request.args.get('url')
    file_type = (request.args.get('type', 'mp4') or 'mp4').lower().strip()
    quality = (request.args.get('q', 'hq') or 'hq').lower().strip()
    raw_timestamp = request.args.get('t', str(int(time.time())))
    timestamp_id = re.sub(r'[^0-9]', '', str(raw_timestamp)) or str(int(time.time()))

    # 1. Parameter allow-list validation
    if file_type not in ALLOWED_FILE_TYPES:
        return jsonify({"error": "Unsupported file type requested."}), 400

    # 2. Strict Anti-SSRF Media URL validation
    if not file_url or not is_safe_media_url(file_url):
        return jsonify({"error": "Invalid or unauthorized media stream URL."}), 400

    raw_prefix = get_platform_prefix(file_url)
    prefix = re.sub(r'[^a-zA-Z0-9_-]', '', raw_prefix) or 'Downsocial'

    # --- MP3 AUDIO EXTRACTION & CONVERSION ---
    if file_type in ['mp3', 'audio']:
        try:
            ffmpeg_bin = get_ffmpeg_path()
            bitrate = '192k' if quality == 'hq' else '128k'
            
            _, _, media_chunks = open_media(file_url)

            cmd = [
                ffmpeg_bin,
                '-y',
                '-loglevel', 'error',
                '-i', 'pipe:0',
                '-vn',
                '-acodec', 'libmp3lame',
                '-b:a', bitrate,
                '-f', 'mp3',
                'pipe:1'
            ]

            proc = subprocess.Popen(
                cmd,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                bufsize=1024 * 1024
            )

            def feed_ffmpeg():
                try:
                    for chunk in media_chunks:
                        try:
                            proc.stdin.write(chunk)
                            proc.stdin.flush()
                        except (BrokenPipeError, OSError):
                            break
                except Exception as feed_err:
                    logging.error(f"[FFMPEG FEED ERROR] {str(feed_err)}")
                finally:
                    media_chunks.close()
                    try:
                        proc.stdin.close()
                    except Exception:
                        pass

            feeder_thread = threading.Thread(target=feed_ffmpeg, daemon=True)
            feeder_thread.start()

            # Wait for the first MP3 bytes so silent videos give an error, not an empty file
            first_chunk = proc.stdout.read(64 * 1024)
            if not first_chunk:
                proc.kill()
                proc.stdout.close()
                proc.stderr.close()
                return jsonify({"error": "This video has no audio track."}), 422

            def generate_mp3_chunks():
                try:
                    chunk = first_chunk
                    while chunk:
                        yield chunk
                        chunk = proc.stdout.read(64 * 1024)
                except Exception as stream_err:
                    logging.error(f"[MP3 STREAM ERROR] {str(stream_err)}")
                finally:
                    try:
                        proc.kill()
                    except Exception:
                        pass
                    try:
                        proc.stdout.close()
                        proc.stderr.close()
                    except Exception:
                        pass
                    feeder_thread.join(timeout=2)
                    logging.info("[MP3 STREAM] Finished and cleaned up FFmpeg process")

            resp_headers = {
                'Content-Disposition': f'attachment; filename="{prefix}_Audio_{timestamp_id}.mp3"',
                'Cache-Control': 'no-cache',
                'Accept-Ranges': 'none'
            }

            return Response(
                stream_with_context(generate_mp3_chunks()),
                status=200,
                content_type='audio/mpeg',
                headers=resp_headers
            )

        except MediaUpstreamError as e:
            logging.error(f"[MP3 UPSTREAM ERROR] Status {e.status_code}")
            return jsonify({"error": "Media source rejected the request (upstream error)."}), 502
        except Exception as e:
            logging.error(f"[MP3 CONVERSION ERROR] {str(e)}")
            return jsonify({"error": "Failed to convert audio to MP3."}), 500

    # --- STANDARD VIDEO/IMAGE STREAMING PROXY ---
    try:
        range_header = request.headers.get('Range', None)
        status_code, media_headers, media_chunks = open_media(file_url, range_header)

        # 2. Content-Length & Content-Type Validation (prevent streaming 510-byte corrupt error pages)
        content_type = media_headers.get('Content-Type', '').lower()
        content_length_str = media_headers.get('Content-Length', '0')
        try:
            content_length = int(content_length_str)
        except ValueError:
            content_length = 0

        if file_type in ['mp4', 'webm', 'mov', 'video']:
            if 'text/html' in content_type or (status_code == 200 and 0 < content_length < 50000):
                media_chunks.close()
                logging.error(f"[PROXY CORRUPT STREAM] Rejected small/HTML response (len: {content_length}, type: {content_type}) for {file_url}")
                return jsonify({"error": "Media source returned invalid or blocked stream from CDN."}), 502

        type_tag = 'Image' if file_type in ['jpg', 'jpeg', 'png', 'webp'] else 'Video'
        resp_headers = {
            'Content-Disposition': f'attachment; filename="{prefix}_{type_tag}_{timestamp_id}.{file_type}"',
            'Accept-Ranges': 'bytes'
        }

        for name in ('Content-Length', 'Content-Range'):
            if name in media_headers:
                resp_headers[name] = media_headers[name]

        def generate_chunks():
            try:
                yield from media_chunks
            except Exception as stream_err:
                logging.error(f"[STREAM ERROR] Connection dropped: {str(stream_err)}")
            finally:
                media_chunks.close()
                logging.info("[PROXY STREAM] Closed downstream connection")

        fallback_mime = 'image/jpeg' if file_type in ['jpg', 'jpeg'] else f'video/{file_type}'
        return Response(
            stream_with_context(generate_chunks()), 
            status=status_code,
            content_type=media_headers.get('Content-Type', fallback_mime),
            headers=resp_headers
        )
        
    except MediaUpstreamError as e:
        logging.error(f"[PROXY UPSTREAM ERROR] Status {e.status_code} for host {urlparse(file_url).hostname}")
        return jsonify({"error": "Media source rejected the request (upstream error)."}), 502
    except requests.exceptions.Timeout:
        logging.warning("[PROXY TIMEOUT] Target server took too long.")
        return jsonify({"error": "Request timed out. Target server is too slow."}), 504
    except requests.exceptions.RequestException as req_err:
        logging.error(f"[PROXY ERROR] Request failed: {str(req_err)}")
        return jsonify({"error": "Failed to connect to media server."}), 502
    except Exception as e:
        logging.error(f"[PROXY UNKNOWN ERROR] {str(e)}")
        return jsonify({"error": "An unexpected error occurred during stream."}), 500

@app.route('/', methods=['GET'])
def health_check():
    return jsonify({"status": "active", "service": "downsocial - All-in-One Video Downloader API v3.0", "version": "3.1.5-proxy-scoped"}), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, threaded=True)
