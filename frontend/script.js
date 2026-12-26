// ---------------------------------------------------------
// 1. Texts shown by scripts. Translated pages carry their own list in window.I18N
// ---------------------------------------------------------
const t = (english) => (window.I18N && window.I18N[english]) || english;

// ---------------------------------------------------------
// 2. UI Manager (Handles interactions, menus, accordions)
// ---------------------------------------------------------
class UIManager {
    init() {
        this.bindMenus();
        this.bindNotifications();
        this.bindExpandableBoxes();
        this.enforceNewTabLinks();
        this.bindAccordions();
        this.bindHowToBtn();
        this.bindBrandOrbit();
        this.bindSmartToolLinks();
        this.bindHomeNavigation();
    }

    bindBrandOrbit() {
        const orbit = document.getElementById('brandOrbit');
        const centerBtn = document.getElementById('orbitCenterBtn');
        if (orbit && centerBtn) {
            centerBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                orbit.classList.toggle('active');
            });

            document.addEventListener('click', (e) => {
                if (!orbit.contains(e.target)) {
                    orbit.classList.remove('active');
                }
            });

            // When user switches back to this tab, ensure circle is closed
            window.addEventListener('focus', () => {
                orbit.classList.remove('active');
            });

            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible') {
                    orbit.classList.remove('active');
                }
            });
        }
    }

    bindSmartToolLinks() {
        const normalizePath = (urlStr) => {
            try {
                const u = new URL(urlStr, window.location.href);
                let p = u.pathname.toLowerCase().replace(/\/index\.html$/, '');
                if (!p.endsWith('/')) {
                    p += '/';
                }
                return u.origin + p;
            } catch (err) {
                return urlStr;
            }
        };

        const currentNormalized = normalizePath(window.location.href);

        document.querySelectorAll('.orbit-item, .tool-pill').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href || href === '#' || href.startsWith('javascript:')) return;

                // Always close the orbit circle immediately on click
                const orbit = document.getElementById('brandOrbit');
                if (orbit) orbit.classList.remove('active');

                // Browser DOM property `link.href` automatically resolves relative href to full absolute URL
                const targetNormalized = normalizePath(link.href);

                // If user clicks the link of the page they are ALREADY on, do not open a new tab
                if (targetNormalized === currentNormalized) {
                    e.preventDefault();

                    const urlInput = document.getElementById('videoUrl');
                    if (urlInput) {
                        urlInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        urlInput.focus();

                        urlInput.style.transition = 'box-shadow 0.3s ease, border-color 0.3s ease';
                        urlInput.style.borderColor = 'var(--accent-blue)';
                        urlInput.style.boxShadow = '0 0 20px rgba(232, 41, 74, 0.5)';
                        setTimeout(() => {
                            urlInput.style.boxShadow = '';
                            urlInput.style.borderColor = '';
                        }, 1200);
                    }
                } else {
                    // Open different tool in new tab with window.opener preserved so Home can close it
                    e.preventDefault();
                    window.open(link.href, '_blank');
                }
            });
        });
    }

    bindHomeNavigation() {
        // A tool opened from the main site's tab: Home goes back to that tab.
        // In every other case the link simply works as a normal link.
        if (document.body.dataset.page !== 'index' || document.body.dataset.tool === 'main') return;
        document.querySelectorAll('.nav-brand-home').forEach(link => {
            link.addEventListener('click', (e) => {
                if (!window.opener || window.opener.closed) return;
                e.preventDefault();
                window.opener.focus();
                window.close();
            });
        });
    }

    closeAllMenus() {
        document.getElementById('desktopLangMenu')?.classList.remove('active');
        document.getElementById('mobileLangMenu')?.classList.remove('active');
        document.getElementById('sidebar')?.classList.remove('active');
        document.getElementById('desktopNotifPanel')?.classList.remove('active');
        document.getElementById('mobileNotifPanel')?.classList.remove('active');
    }

    bindMenus() {
        const toggleMenu = (btnId, menuId, excludePanelId) => {
            const btn = document.getElementById(btnId);
            const menu = document.getElementById(menuId);
            if (btn && menu) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    menu.classList.toggle('active');
                    if (excludePanelId) document.getElementById(excludePanelId)?.classList.remove('active');
                });
            }
        };

        toggleMenu('desktopLangToggle', 'desktopLangMenu', 'desktopNotifPanel');
        toggleMenu('mobileLangToggle', 'mobileLangMenu');

        document.getElementById('menuIcon')?.addEventListener('click', () => document.getElementById('sidebar')?.classList.add('active'));
        document.getElementById('closeBtn')?.addEventListener('click', () => document.getElementById('sidebar')?.classList.remove('active'));

        document.addEventListener('click', (e) => {
            const closeIfOutside = (btnId, panelId) => {
                const btn = document.getElementById(btnId), panel = document.getElementById(panelId);
                if (btn && panel && !btn.contains(e.target) && !panel.contains(e.target)) {
                    panel.classList.remove('active');
                }
            };
            closeIfOutside('desktopLangToggle', 'desktopLangMenu');
            closeIfOutside('desktopNotifToggle', 'desktopNotifPanel');
            closeIfOutside('mobileNotifToggle', 'mobileNotifPanel');
        });
    }

    bindNotifications() {
        const setup = (toggleId, panelId) => {
            const toggle = document.getElementById(toggleId), panel = document.getElementById(panelId);
            if (toggle && panel) {
                toggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    panel.classList.toggle('active');
                    const dot = toggle.querySelector('.notif-dot');
                    if (dot) dot.style.display = 'none';
                    if (toggleId === 'desktopNotifToggle') document.getElementById('desktopLangMenu')?.classList.remove('active');
                });
            }
        };

        setup('desktopNotifToggle', 'desktopNotifPanel');
        setup('mobileNotifToggle', 'mobileNotifPanel');

        document.querySelectorAll('.expandable-notif').forEach(notif => {
            notif.addEventListener('click', function () { this.classList.toggle('active'); });
            notif.querySelector('.notif-content')?.addEventListener('click', e => e.stopPropagation());
        });
    }

    bindExpandableBoxes() {
        document.querySelectorAll('.expandable-box').forEach(box => {
            box.addEventListener('click', function () {
                const isActive = this.classList.contains('active');

                document.querySelectorAll('.expandable-box').forEach(b => {
                    b.classList.remove('active');
                    const btnText = b.querySelector('.more-details-text');
                    const icon = b.querySelector('.more-details-btn i');
                    if (btnText) btnText.innerText = t("More Details");
                    if (icon) { icon.classList.remove('fa-chevron-up'); icon.classList.add('fa-chevron-down'); }
                });

                const container = document.getElementById('featuresContainer');
                if (!isActive) {
                    this.classList.add('active');
                    if (container) container.classList.add('has-active-box');

                    const btnText = this.querySelector('.more-details-text');
                    const icon = this.querySelector('.more-details-btn i');
                    if (btnText) btnText.innerText = t("Show Less");
                    if (icon) { icon.classList.remove('fa-chevron-down'); icon.classList.add('fa-chevron-up'); }
                } else {
                    if (container) container.classList.remove('has-active-box');
                }
            });
            box.querySelector('.blog-content')?.addEventListener('click', e => e.stopPropagation());
        });
    }

    bindAccordions() {
        document.querySelectorAll('.accordion-header').forEach(header => {
            const newHeader = header.cloneNode(true);
            header.parentNode.replaceChild(newHeader, header);

            newHeader.addEventListener('click', () => {
                const item = newHeader.parentElement;
                document.querySelectorAll('.accordion-item').forEach(other => {
                    if (other !== item) other.classList.remove('active');
                });
                item.classList.toggle('active');
            });
        });
    }

    bindHowToBtn() {
        const btn = document.getElementById('readMoreHowTo');
        const content = document.getElementById('howToHiddenContent');
        if (btn && content) {
            btn.addEventListener('click', () => {
                content.classList.toggle('expanded');
                btn.classList.toggle('expanded');
                btn.innerHTML = content.classList.contains('expanded')
                    ? `${t('Read Less')} <i class="fas fa-chevron-up"></i>`
                    : `${t('Read More')} <i class="fas fa-chevron-down"></i>`;
            });
        }
    }

    enforceNewTabLinks() {
        document.querySelectorAll('.footer-btn').forEach(link => {
            const href = link.getAttribute('href');
            if (href && !href.includes('mailto:')) {
                link.removeAttribute('target');
                link.removeAttribute('rel');
            }
        });
    }
}

// ---------------------------------------------------------
// 3. Download Manager (Handles API Fetching & Results UI)
// ---------------------------------------------------------
class DownloadManager {
    constructor() {
        const isLocalHost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        this.baseUrl = isLocalHost ? "http://127.0.0.1:5000" : "https://video-downloader-uvw1.onrender.com";
        this.btn = document.getElementById('downloadBtn');
        this.input = document.getElementById('videoUrl');
        this.status = document.getElementById('statusMessage');
        this.card = document.getElementById('resultCard');
        this.videoPreview = document.getElementById('videoPreview');
        this.imagePreview = document.getElementById('imagePreview');

        this.historyKey = 'fb_video_history';
        this.createSuggestionBox();
    }

    init() {
        if (this.btn && this.input) {
            this.btn.addEventListener('click', () => this.processDownload());
            this.bindHistoryEvents();
        }
    }

    createSuggestionBox() {
        this.suggestionBox = document.createElement('div');
        this.suggestionBox.className = 'suggestion-box';

        const inputGroup = document.querySelector('.input-group');
        if (inputGroup) {
            inputGroup.style.position = 'relative';
            inputGroup.appendChild(this.suggestionBox);
        }
    }

    bindHistoryEvents() {
        this.input.addEventListener('focus', () => this.showSuggestions());
        this.input.addEventListener('click', () => this.showSuggestions());

        document.addEventListener('click', (e) => {
            if (!this.input.contains(e.target) && !this.suggestionBox.contains(e.target)) {
                this.hideSuggestions();
            }
        });

        window.addEventListener('resize', () => {
            if (this.suggestionBox.classList.contains('active')) {
                this.positionSuggestionBox();
            }
        });
    }

    showSuggestions() {
        let history = JSON.parse(localStorage.getItem(this.historyKey) || '[]');
        if (history.length === 0) {
            this.hideSuggestions();
            return;
        }

        this.suggestionBox.innerHTML = '';
        history.forEach(url => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            
            const icon = document.createElement('i');
            icon.className = 'fas fa-history';
            
            const textSpan = document.createElement('span');
            textSpan.textContent = url;
            
            item.appendChild(icon);
            item.appendChild(textSpan);
            
            item.addEventListener('click', () => {
                this.input.value = url;
                this.hideSuggestions();
            });
            this.suggestionBox.appendChild(item);
        });

        this.suggestionBox.classList.add('active');
        this.positionSuggestionBox();
    }

    positionSuggestionBox() {
        if (!this.input || !this.suggestionBox) return;
        this.suggestionBox.style.top = `${this.input.offsetTop + this.input.offsetHeight + 5}px`;
        this.suggestionBox.style.left = `${this.input.offsetLeft}px`;
        this.suggestionBox.style.width = `${this.input.offsetWidth}px`;
    }

    hideSuggestions() {
        if (this.suggestionBox) {
            this.suggestionBox.classList.remove('active');
        }
    }

    saveToHistory(url) {
        let history = JSON.parse(localStorage.getItem(this.historyKey) || '[]');
        history = history.filter(item => item !== url);
        history.unshift(url);
        if (history.length > 3) history = history.slice(0, 3);
        localStorage.setItem(this.historyKey, JSON.stringify(history));
    }

    async processDownload() {
        const url = this.input.value.trim();

        if (!url) {
            alert(t("Please paste a link first!"));
            return;
        }

        this.saveToHistory(url);
        this.hideSuggestions();
        this.input.value = '';
        this.input.blur();

        const origText = this.btn.innerHTML;
        this.btn.innerHTML = `${t("Processing...")} <i class='fas fa-spinner fa-spin'></i>`;
        this.btn.disabled = true;
        this.resetUI();

        try {
            const res = await fetch(`${this.baseUrl}/api/download?url=${encodeURIComponent(url)}`);

            // Checking if response is actually JSON and not an HTML error page
            const contentType = res.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                console.error("Backend crashed and returned HTML instead of JSON.");
                this.onError(t("The server had a problem. Please try again in a minute."));
                return;
            }

            const data = await res.json();

            if (res.ok && data.success) {
                this.onSuccess(data);
            } else {
                this.onError(t(data.error || "Extraction failed."));
            }

        } catch (err) {
            console.error("Network/Fetch Error:", err);
            // This happens if CORS fails or server is completely down
            this.onError(t("Could not reach the server. Check your connection and try again."));
        } finally {
            this.btn.innerHTML = origText;
            this.btn.disabled = false;
        }
    }

    resetUI() {
        if (this.card) this.card.style.display = "none";
        if (this.status) this.status.style.display = "none";
        if (this.videoPreview) {
            this.videoPreview.onerror = null;
            this.videoPreview.pause();
            this.videoPreview.removeAttribute('src');
        }
    }

    onSuccess(data) {
        if (this.card) this.card.style.display = "block";

        const isImg = data.type === "image";
        // TikTok CDN URLs have CORS restrictions — they cannot be played
        // directly in an HTML5 <video> tag from a different origin.
        const inputUrl = (this.input && this.input._lastUrl) || '';
        const isTikTok = data.platform === 'tiktok' ||
            (data.video_high && data.video_high.includes('tiktok')) ||
            (data.video_high && data.video_high.includes('tiktokv'));

        if (this.videoPreview) this.videoPreview.style.display = "none";
        if (this.imagePreview) this.imagePreview.style.display = "none";

        // Remove any old TikTok notice
        const oldNotice = this.card && this.card.querySelector('.tiktok-preview-notice');
        if (oldNotice) oldNotice.remove();

        if (isImg && this.imagePreview) {
            this.imagePreview.style.display = "block";
            this.imagePreview.src = data.video_high;
        } else if (isTikTok) {
            // Show a clean notice instead of the broken black video player
            const notice = document.createElement('div');
            notice.className = 'tiktok-preview-notice';
            notice.style.cssText = `
                display:flex; flex-direction:column; align-items:center; justify-content:center;
                gap:10px; padding:24px 16px; border-radius:12px;
                background:linear-gradient(135deg,#010101 0%,#1a1a1a 100%);
                border:1px solid rgba(255,255,255,0.08);
                text-align:center; margin-bottom:12px;
            `;
            notice.innerHTML = `
                <img src="https://www.tiktok.com/favicon.ico" width="32" height="32"
                     style="border-radius:8px;" onerror="this.style.display='none'">
                <div style="font-size:1rem;font-weight:600;color:#fff;">
                    📲 ${t('Your TikTok is ready!')}
                </div>
                <div style="font-size:0.82rem;color:rgba(255,255,255,0.55);max-width:240px;line-height:1.5;">
                    ${t('TikTok does not allow a preview here. Use the buttons below to download it.')}
                </div>
            `;
            // Insert before the download buttons row
            const btnsRow = this.card.querySelector('.download-btns') ||
                            this.card.querySelector('.btn-row') ||
                            this.card.querySelector('#btnVidHigh')?.parentElement;
            if (btnsRow) {
                this.card.insertBefore(notice, btnsRow);
            } else {
                this.card.prepend(notice);
            }
        } else {
            // Normal preview for YouTube, Facebook, Instagram, etc.
            if (this.videoPreview) {
                this.videoPreview.style.display = "block";
                const previewUrl = data.video_normal || data.video_high;
                // Some CDNs (Threads, Instagram) block playback on other sites: retry through our API
                this.videoPreview.onerror = () => {
                    this.videoPreview.onerror = null;
                    this.videoPreview.src = `${this.baseUrl}/api/direct?url=${encodeURIComponent(previewUrl)}&type=mp4`;
                };
                this.videoPreview.src = previewUrl;
            }
        }

        this.configureDownloadLinks(data, isImg);
        this.showStatus(t("✅ Ready!"), "#4ade80");
    }

    configureDownloadLinks(data, isImg) {
        const setLink = (id, url, type, quality = '', label = 'Media') => {
            const el = document.getElementById(id);
            if (el && url) {
                const uniqueId = Math.floor(Date.now() / 1000);
                const prefix = type === 'mp3' ? 'DownSocial_Audio' : (isImg ? 'DownSocial_Image' : 'DownSocial_Video');
                const fileName = `${prefix}_${uniqueId}.${type}`;
                const qParam = quality ? `&q=${quality}` : '';
                el.href = `${this.baseUrl}/api/direct?url=${encodeURIComponent(url)}&type=${type}&t=${uniqueId}${qParam}`;
                el.setAttribute('download', fileName);

                // Bind interactive animated progress line and floating PIP download popup
                this.bindDownloadAnimation(el, label, type, fileName);
            }
        };

        const btnAudHigh = document.getElementById('btnAudHigh');
        const btnAudNorm = document.getElementById('btnAudNorm');
        const btnVidNorm = document.getElementById('btnVidNorm');
        const btnVidHigh = document.getElementById('btnVidHigh');

        if (isImg) {
            [btnAudHigh, btnAudNorm, btnVidNorm].forEach(b => { if (b) b.style.display = "none"; });
            if (btnVidHigh) {
                btnVidHigh.innerHTML = '<i class="fas fa-image"></i> ' + t('Download Image');
                setLink('btnVidHigh', data.video_high, 'jpg', '', t('Photo'));
            }
        } else {
            [btnAudHigh, btnAudNorm, btnVidNorm].forEach(b => { if (b) b.style.display = "flex"; });
            if (btnVidHigh) {
                btnVidHigh.innerHTML = `<i class="fas fa-video"></i> <span data-key="dlVidHigh">${t('Video (HD)')}</span>`;
            }

            setLink('btnVidHigh', data.video_high, 'mp4', 'hd', t('Video (HD)'));
            setLink('btnVidNorm', data.video_normal, 'mp4', 'sd', t('Video (Normal)'));
            setLink('btnAudHigh', data.audio_high, 'mp3', 'hq', t('Audio (HQ MP3)'));
            setLink('btnAudNorm', data.audio_normal, 'mp3', 'normal', t('Audio (Normal MP3)'));
        }
    }

    bindDownloadAnimation(btn, label, type, fileName) {
        if (!btn || btn._hasDownloadHandler) return;
        btn._hasDownloadHandler = true;

        btn.addEventListener('click', (e) => {
            // 1. Ensure capsule progress line is inside the button (matches @codewith_muhilan reel)
            let progressLine = btn.querySelector('.btn-progress-line');
            if (!progressLine) {
                progressLine = document.createElement('div');
                progressLine.className = 'btn-progress-line';
                btn.appendChild(progressLine);
            }

            // Save original button contents
            const originalHTML = btn.innerHTML;
            btn.classList.add('is-downloading');

            // 2. Launch floating PIP progress toast
            this.showDownloadPipModal(label, type, fileName);

            // 3. Smooth animated progress (0% -> 95%)
            let progress = 10;
            if (progressLine) progressLine.style.width = '10%';
            this.updateDownloadPipProgress(10, false);

            const progressTimer = setInterval(() => {
                progress += Math.floor(Math.random() * 15) + 12;
                if (progress > 95) progress = 95;
                if (progressLine) progressLine.style.width = `${progress}%`;
                this.updateDownloadPipProgress(progress, false);
            }, 140);

            // 4. Complete state when browser receives direct stream
            setTimeout(() => {
                clearInterval(progressTimer);
                if (progressLine) progressLine.style.width = '100%';
                this.updateDownloadPipProgress(100, true);

                btn.classList.remove('is-downloading');
                btn.classList.add('is-downloaded');
                btn.innerHTML = `<i class="fas fa-check-circle" style="color:#ffffff;"></i> <span>${t('Downloaded!')} ✓</span>`;

                // 5. Restore original button after 3.5 seconds
                setTimeout(() => {
                    btn.classList.remove('is-downloaded');
                    if (progressLine) progressLine.style.width = '0%';
                    btn.innerHTML = originalHTML;
                }, 3500);
            }, 1800);
        });
    }

    showDownloadPipModal(label, type, fileName) {
        let toast = document.getElementById('downloadPipToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'downloadPipToast';
            toast.className = 'download-pip-toast';
            document.body.appendChild(toast);
        }

        const iconClass = type === 'mp3' ? 'fa-headphones' : 'fa-video';
        const typeBadge = type === 'mp3' ? 'Audio MP3' : (type === 'jpg' ? 'Image HD' : 'Video MP4');

        toast.className = 'download-pip-toast show';
        toast.innerHTML = `
            <div class="pip-header">
                <div class="pip-badge">
                    <span class="pip-spinner"></span>
                    <span id="pipStatusTitle">${t('Downloading')} ${typeBadge}</span>
                </div>
                <button class="pip-close-btn" id="pipCloseBtn" aria-label="Close">&times;</button>
            </div>
            <div class="pip-body">
                <div class="pip-content-meta">
                    <span class="pip-filename"><i class="fas ${iconClass}"></i> ${label || 'Media File'}</span>
                    <span class="pip-percent-text" id="pipPercentText">15%</span>
                </div>
                <div class="pip-track">
                    <div class="pip-fill" id="pipFillBar" style="width: 15%;"></div>
                </div>
                <div class="pip-status-hint" id="pipStatusHint">
                    <i class="fas fa-bolt"></i> Preparing direct high-speed download...
                </div>
            </div>
        `;

        const closeBtn = toast.querySelector('#pipCloseBtn');
        if (closeBtn) {
            closeBtn.onclick = () => {
                toast.classList.remove('show');
            };
        }

        if (this._pipDismissTimer) clearTimeout(this._pipDismissTimer);
    }

    updateDownloadPipProgress(percent, isComplete = false) {
        const toast = document.getElementById('downloadPipToast');
        if (!toast || !toast.classList.contains('show')) return;

        const fill = toast.querySelector('#pipFillBar');
        const text = toast.querySelector('#pipPercentText');
        const title = toast.querySelector('#pipStatusTitle');
        const hint = toast.querySelector('#pipStatusHint');

        if (fill) fill.style.width = `${percent}%`;
        if (text) text.textContent = `${percent}%`;

        if (isComplete) {
            toast.classList.add('is-success');
            if (title) title.innerHTML = `<i class="fas fa-check-circle" style="color:#ffffff;"></i> ${t('Download started!')}`;
            if (hint) hint.innerHTML = `<i class="fas fa-folder-open" style="color:#ffffff;"></i> ${t('Look in your Downloads folder.')}`;

            this._pipDismissTimer = setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => {
                    toast.classList.remove('is-success');
                }, 400);
            }, 4000);
        } else if (percent > 65) {
            if (hint) hint.innerHTML = `<i class="fas fa-cloud-arrow-down" style="color:#ffffff;"></i> ${t('Almost done...')}`;
        }
    }

    onError(msg) {
        this.showStatus(`❌ ${msg}`, "#ff4757");
    }

    showStatus(msg, color) {
        if (this.status) {
            this.status.style.display = "block";
            this.status.style.color = color;
            this.status.innerHTML = msg;
        }
    }
}

// ---------------------------------------------------------
// Theme Manager (Handles 3-Mode Sliding Segmented Themes)
// ---------------------------------------------------------
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('siteTheme') || 'dark';
    }

    init() {
        this.applyTheme(this.currentTheme, false);
        this.bindEvents();

        window.addEventListener('resize', () => this.updatePillPositions());
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => this.updatePillPositions());
        }
        setTimeout(() => this.updatePillPositions(), 30);
        setTimeout(() => this.updatePillPositions(), 150);
        setTimeout(() => this.updatePillPositions(), 500);
    }

    applyTheme(theme, animate = true) {
        if (!['premium', 'dark', 'light'].includes(theme)) {
            theme = 'dark';
        }
        this.currentTheme = theme;
        localStorage.setItem('siteTheme', theme);
        document.documentElement.setAttribute('data-theme', theme);
        document.body.setAttribute('data-theme', theme);

        this.updatePillPositions();
    }

    updatePillPositions() {
        document.querySelectorAll('[data-theme-switcher]').forEach(switcher => {
            const pill = switcher.querySelector('.theme-pill');
            const btns = switcher.querySelectorAll('.theme-btn');
            let activeBtn = null;

            btns.forEach((btn) => {
                const btnTheme = btn.getAttribute('data-theme-val');
                if (btnTheme === this.currentTheme) {
                    btn.classList.add('active');
                    activeBtn = btn;
                } else {
                    btn.classList.remove('active');
                }
            });

            if (pill && activeBtn) {
                const left = activeBtn.offsetLeft;
                const top = activeBtn.offsetTop;
                const width = activeBtn.offsetWidth;
                const height = activeBtn.offsetHeight;

                pill.style.width = `${width}px`;
                pill.style.height = `${height}px`;
                pill.style.transform = `translate(${left}px, ${top}px)`;
                pill.style.opacity = '1';
            }
        });
    }

    bindEvents() {
        document.querySelectorAll('[data-theme-switcher] .theme-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const targetTheme = btn.getAttribute('data-theme-val');
                this.applyTheme(targetTheme, true);
            });
        });
    }
}

// ---------------------------------------------------------
// 4. Initialization & Global Expose
// ---------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new ThemeManager();
    window.uiManager = new UIManager();
    window.downloadManager = new DownloadManager();

    window.themeManager.init();
    window.uiManager.init();
    window.downloadManager.init();

    window.changeTheme = (theme) => {
        window.themeManager.applyTheme(theme, true);
    };
});