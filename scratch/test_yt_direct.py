import yt_dlp, sys
sys.stdout.reconfigure(encoding='utf-8')

url = "https://www.youtube.com/shorts/zhU7jeFawsQ"
opts = {
    'quiet': True,
    'extractor_args': {
        'youtube': {
            'player_client': ['android_vr', 'android']
        }
    }
}

try:
    with yt_dlp.YoutubeDL(opts) as ydl:
        info = ydl.extract_info(url, download=False)
        print("EXTRACTION SUCCESSFUL!")
        print("Title:", info.get('title'))
        print("Format count:", len(info.get('formats', [])))
        for f in info.get('formats', []):
            if f.get('vcodec') != 'none' and f.get('acodec') != 'none':
                print(f"Direct progressive format: {f.get('format_id')} - {f.get('resolution')} - {f.get('url')[:60]}...")
except Exception as e:
    print("FAILED:", e)
