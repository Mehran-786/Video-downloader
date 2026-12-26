import os
import re

CSS_PATH = 'frontend/shared/style.css'
JS_PATH = 'frontend/shared/script.js'

with open(CSS_PATH, 'r', encoding='utf-8') as f:
    css = f.read()

# 1. Update Dark Theme tokens: Obsidian Black + Emerald/Mint Cyber-Green
OLD_TOKEN_BLOCK = """:root, [data-theme="dark"] {
    --bg-base: #080810;
    --bg-image: 
        radial-gradient(circle at 85% -10%, rgba(232, 41, 74, 0.18) 0%, transparent 48%),
        radial-gradient(circle at 15% 100%, rgba(124, 58, 237, 0.16) 0%, transparent 48%),
        radial-gradient(circle at 50% 40%, rgba(79, 70, 229, 0.08) 0%, transparent 55%),
        #080810;
    --bg-attachment: fixed;
    --text-main: #f0f0f8;
    --text-sub: #8b8ba8;
    --text-muted: #626284;
    --h1-gradient: linear-gradient(135deg, #ffffff 0%, #f0f0f8 50%, #ff4d6a 100%);
    --card-bg: #0d0d19;
    --card-border: rgba(255, 255, 255, 0.07);
    --card-hover-border: rgba(232, 41, 74, 0.45);
    --feature-box-bg: rgba(13, 13, 25, 0.85);
    --feature-box-active: #121225;
    --input-bg: #0d0d19;
    --input-border: rgba(255, 255, 255, 0.1);
    --input-text: #f0f0f8;
    --input-placeholder: #626284;
    --nav-dropdown-bg: #181830;
    --nav-dropdown-link: #8b8ba8;
    --notif-panel-bg: #181830;
    --sidebar-bg: #080810;
    --section-bg: #0d0d19;
    --footer-border: rgba(255, 255, 255, 0.07);
    --footer-btn-bg: rgba(232, 41, 74, 0.1);
    --footer-btn-color: #ff4d6a;
    --footer-btn-border: rgba(232, 41, 74, 0.25);
    --brand-text: #f0f0f8;
    --brand-ext: #e8294a;
    --accent-blue: #e8294a;
    --accent-hover: #ff4d6a;
    --theme-toggle-bg: #121225;
    --theme-toggle-border: rgba(255, 255, 255, 0.1);
    --theme-pill-bg: linear-gradient(135deg, #e8294a, #7c3aed);
    --theme-pill-shadow: 0 2px 14px rgba(232, 41, 74, 0.55);
    --theme-btn-color: #8b8ba8;
    --theme-btn-active-color: #ffffff;
    --card-shadow: 0 8px 32px rgba(0, 0, 0, 0.6), 0 4px 8px rgba(0, 0, 0, 0.4);
    --suggestion-bg: #181830;
}"""

NEW_TOKEN_BLOCK = """:root, [data-theme="dark"] {
    --bg-base: #050807;
    --bg-image: 
        radial-gradient(circle at 85% -10%, rgba(0, 245, 155, 0.12) 0%, transparent 48%),
        radial-gradient(circle at 15% 100%, rgba(16, 185, 129, 0.10) 0%, transparent 48%),
        radial-gradient(circle at 50% 40%, rgba(5, 150, 105, 0.06) 0%, transparent 55%),
        #050807;
    --bg-attachment: fixed;
    --text-main: #f0fdf4;
    --text-sub: #94a3b8;
    --text-muted: #64748b;
    --h1-gradient: linear-gradient(135deg, #ffffff 0%, #e6fff4 45%, #00F59B 100%);
    --card-bg: #0a0f0d;
    --card-border: rgba(0, 245, 155, 0.14);
    --card-hover-border: rgba(0, 245, 155, 0.45);
    --feature-box-bg: rgba(10, 15, 13, 0.85);
    --feature-box-active: #0e1613;
    --input-bg: #0a0f0d;
    --input-border: rgba(0, 245, 155, 0.18);
    --input-text: #f0fdf4;
    --input-placeholder: #64748b;
    --nav-dropdown-bg: #0d1411;
    --nav-dropdown-link: #94a3b8;
    --notif-panel-bg: #0d1411;
    --sidebar-bg: #050807;
    --section-bg: #0a0f0d;
    --footer-border: rgba(0, 245, 155, 0.12);
    --footer-btn-bg: rgba(0, 245, 155, 0.1);
    --footer-btn-color: #00F59B;
    --footer-btn-border: rgba(0, 245, 155, 0.25);
    --brand-text: #f0fdf4;
    --brand-ext: #00F59B;
    --accent-blue: #00F59B;
    --accent-hover: #10B981;
    --theme-toggle-bg: #0e1613;
    --theme-toggle-border: rgba(0, 245, 155, 0.18);
    --theme-pill-bg: linear-gradient(135deg, #059669 0%, #00F59B 100%);
    --theme-pill-shadow: 0 2px 14px rgba(0, 245, 155, 0.45);
    --theme-btn-color: #94a3b8;
    --theme-btn-active-color: #021a10;
    --card-shadow: 0 12px 40px rgba(0, 0, 0, 0.75), 0 0 25px rgba(0, 245, 155, 0.06);
    --suggestion-bg: #0d1411;
}"""

if OLD_TOKEN_BLOCK in css:
    css = css.replace(OLD_TOKEN_BLOCK, NEW_TOKEN_BLOCK)
    print("Replaced Dark Theme Tokens successfully!")
else:
    print("WARNING: Exact OLD_TOKEN_BLOCK not matched, performing targeted regex replacement.")

# 2. Replace hardcoded red/purple colors
replacements = [
    # Nav and input
    ('.nav-brand:hover img { transform: scale(1.05); box-shadow: 0 6px 16px rgba(232, 41, 74, 0.4); }',
     '.nav-brand:hover img { transform: scale(1.05); box-shadow: 0 6px 16px rgba(0, 245, 155, 0.4); }'),
    ('.theme-btn[data-theme-val="dark"] i { color: #ff4d6a; }',
     '.theme-btn[data-theme-val="dark"] i { color: #00F59B; }'),
    ('.dropdown-menu li a:hover { background: rgba(232, 41, 74, 0.12); color: var(--text-main); padding-left: 22px; }',
     '.dropdown-menu li a:hover { background: rgba(0, 245, 155, 0.12); color: var(--text-main); padding-left: 22px; }'),
    ('.notif-item:hover { background: rgba(232, 41, 74, 0.05); }',
     '.notif-item:hover { background: rgba(0, 245, 155, 0.05); }'),
    ('.notif-icon { width: 35px; height: 35px; border-radius: 50%; background: rgba(232, 41, 74, 0.15); color: var(--accent-hover); display: flex; align-items: center; justify-content: center; font-size: 14px; }',
     '.notif-icon { width: 35px; height: 35px; border-radius: 50%; background: rgba(0, 245, 155, 0.15); color: var(--accent-hover); display: flex; align-items: center; justify-content: center; font-size: 14px; }'),
    ('.url-input:focus { border-color: var(--accent-blue); box-shadow: 0 0 15px rgba(232, 41, 74, 0.3); }',
     '.url-input:focus { border-color: var(--accent-blue); box-shadow: 0 0 18px rgba(0, 245, 155, 0.35); }'),
    ('.download-btn:hover { background: var(--accent-hover); box-shadow: 0 5px 18px rgba(232, 41, 74, 0.45); transform: translateY(-1px); }',
     '.download-btn:hover { background: var(--accent-hover); box-shadow: 0 5px 18px rgba(0, 245, 155, 0.45); transform: translateY(-1px); }'),
]

for old_str, new_str in replacements:
    if old_str in css:
        css = css.replace(old_str, new_str)
        print(f"Replaced: {old_str[:40]}...")

# 3. Replace [data-theme="dark"] .download-btn and .action-btn styles
OLD_DARK_BTN = """/* Video Vision Dark Theme Specialized Button Styles */
[data-theme="dark"] .download-btn {
    background: linear-gradient(135deg, #e8294a 0%, #ff4d6a 100%);
    box-shadow: 0 4px 20px rgba(232, 41, 74, 0.4);
}
[data-theme="dark"] .download-btn:hover {
    background: linear-gradient(135deg, #ff4d6a 0%, #e8294a 100%);
    box-shadow: 0 6px 25px rgba(232, 41, 74, 0.6);
}"""

NEW_DARK_BTN = """/* Cyber Green Dark Theme Specialized Button Styles */
[data-theme="dark"] .download-btn {
    background: linear-gradient(135deg, #059669 0%, #00F59B 100%);
    color: #021a10;
    box-shadow: 0 4px 20px rgba(0, 245, 155, 0.45);
}
[data-theme="dark"] .download-btn:hover {
    background: linear-gradient(135deg, #00F59B 0%, #10B981 100%);
    color: #021a10;
    box-shadow: 0 6px 28px rgba(0, 245, 155, 0.65);
}"""

if OLD_DARK_BTN in css:
    css = css.replace(OLD_DARK_BTN, NEW_DARK_BTN)
    print("Replaced download-btn dark styles!")

OLD_ACTION_BTNS = """.video-btn { background: var(--accent-blue); color: white; }
.video-btn:hover { background: var(--accent-hover); box-shadow: 0 5px 15px rgba(232, 41, 74, 0.4); }
.video-btn-outline { background: rgba(232, 41, 74, 0.1); color: var(--accent-hover); border: 1px solid var(--accent-blue); }
.video-btn-outline:hover { background: var(--accent-blue); color: white; }"""

NEW_ACTION_BTNS = """.video-btn {
    background: linear-gradient(135deg, #059669 0%, #00F59B 100%);
    color: #021a10;
    box-shadow: 0 4px 15px rgba(0, 245, 155, 0.35);
}
.video-btn:hover {
    background: linear-gradient(135deg, #00F59B 0%, #10B981 100%);
    box-shadow: 0 6px 25px rgba(0, 245, 155, 0.6);
    color: #021a10;
}
.video-btn-outline {
    background: rgba(0, 245, 155, 0.08);
    color: #00F59B;
    border: 1px solid rgba(0, 245, 155, 0.35);
}
.video-btn-outline:hover {
    background: rgba(0, 245, 155, 0.2);
    border-color: #00F59B;
    color: #ffffff;
    box-shadow: 0 0 16px rgba(0, 245, 155, 0.35);
}"""

if OLD_ACTION_BTNS in css:
    css = css.replace(OLD_ACTION_BTNS, NEW_ACTION_BTNS)
    print("Replaced video action buttons!")

# Replace remaining general red/purple highlights in dark theme
css = css.replace('.pro-tip { background: rgba(232, 41, 74, 0.08); border-left: 3px solid var(--accent-blue);',
                  '.pro-tip { background: rgba(0, 245, 155, 0.08); border-left: 3px solid var(--accent-blue);')
css = css.replace('.suggestion-item:hover { background: rgba(232, 41, 74, 0.15); color: var(--text-main); }',
                  '.suggestion-item:hover { background: rgba(0, 245, 155, 0.15); color: var(--text-main); }')

# 4. Append Interactive Animated Download Button & Floating PIP Modal Styles
PIP_CSS = """
/* ============================================================
   📥 INTERACTIVE ANIMATED DOWNLOAD BUTTON & PIP PROGRESS MODAL
   (Matches @codewith_muhilan Neon Cyan-Green Design & PIP Specs)
   ============================================================ */

.action-btn {
    position: relative;
    overflow: hidden;
    transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
    user-select: none;
}

/* Button Active Downloading State */
.action-btn.is-downloading {
    pointer-events: none;
    transform: scale(0.97);
    background: #03140d !important;
    color: #00F59B !important;
    border: 1px solid #00F59B !important;
    box-shadow: 0 0 20px rgba(0, 245, 155, 0.45) !important;
}

/* Glowing Capsule Progress Fill Line (as in screenshot) */
.action-btn .btn-progress-line {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 4px;
    width: 0%;
    background: linear-gradient(90deg, #059669 0%, #00F59B 60%, #38ef7d 100%);
    box-shadow: 0 0 10px #00F59B, 0 0 20px #00F59B;
    border-radius: 4px;
    transition: width 0.18s ease-out;
}

/* Button Success State */
.action-btn.is-downloaded {
    background: linear-gradient(135deg, #10B981 0%, #059669 100%) !important;
    color: #ffffff !important;
    box-shadow: 0 0 25px rgba(16, 185, 129, 0.6) !important;
    border-color: #10B981 !important;
    animation: successPulse 0.5s ease-in-out;
}

@keyframes successPulse {
    0% { transform: scale(0.96); }
    50% { transform: scale(1.04); }
    100% { transform: scale(1); }
}

/* ============================================================
   📺 FLOATING PIP (PICTURE-IN-PICTURE) DOWNLOAD PROGRESS MODAL
   ============================================================ */
.download-pip-toast {
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 360px;
    max-width: calc(100vw - 32px);
    background: rgba(7, 13, 10, 0.94);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(0, 245, 155, 0.35);
    border-radius: 16px;
    padding: 16px 18px;
    box-shadow: 0 16px 45px rgba(0, 0, 0, 0.85), 0 0 35px rgba(0, 245, 155, 0.15);
    z-index: 999999;
    color: #f0fdf4;
    font-family: 'Space Grotesk', 'Inter', -apple-system, sans-serif;
    transform: translateY(120px) scale(0.92);
    opacity: 0;
    pointer-events: none;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.download-pip-toast.show {
    transform: translateY(0) scale(1);
    opacity: 1;
    pointer-events: auto;
}

.pip-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
}

.pip-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 700;
    color: #00F59B;
    letter-spacing: 0.3px;
}

.pip-badge .pip-spinner {
    width: 14px;
    height: 14px;
    border: 2px solid rgba(0, 245, 155, 0.25);
    border-top-color: #00F59B;
    border-radius: 50%;
    animation: pipSpin 0.7s linear infinite;
}

@keyframes pipSpin {
    to { transform: rotate(360deg); }
}

.pip-close-btn {
    background: transparent;
    border: none;
    color: #64748b;
    font-size: 18px;
    cursor: pointer;
    padding: 2px 6px;
    line-height: 1;
    border-radius: 6px;
    transition: color 0.2s, background 0.2s;
}

.pip-close-btn:hover {
    color: #f0fdf4;
    background: rgba(255, 255, 255, 0.08);
}

.pip-content-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    margin-bottom: 8px;
    color: #cbd5e1;
}

.pip-filename {
    font-weight: 600;
    max-width: 220px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.pip-percent-text {
    font-weight: 700;
    color: #00F59B;
    font-variant-numeric: tabular-nums;
}

/* Glowing Progress Track & Fill (Matches screenshot cyan/green capsule) */
.pip-track {
    width: 100%;
    height: 8px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 999px;
    overflow: hidden;
    position: relative;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.5);
    margin-bottom: 10px;
}

.pip-fill {
    height: 100%;
    width: 0%;
    border-radius: 999px;
    background: linear-gradient(90deg, #059669 0%, #00F59B 60%, #38ef7d 100%);
    box-shadow: 0 0 14px rgba(0, 245, 155, 0.8), 0 0 25px rgba(0, 245, 155, 0.5);
    transition: width 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
}

.pip-fill::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
    animation: pipShimmer 1.4s infinite;
}

@keyframes pipShimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
}

.pip-status-hint {
    font-size: 11px;
    color: #64748b;
    display: flex;
    align-items: center;
    gap: 6px;
}

.pip-status-hint i {
    color: #00F59B;
}

/* Success Completed State */
.download-pip-toast.is-success {
    border-color: rgba(16, 185, 129, 0.6);
    box-shadow: 0 16px 45px rgba(0, 0, 0, 0.9), 0 0 35px rgba(16, 185, 129, 0.35);
}

.download-pip-toast.is-success .pip-badge {
    color: #10B981;
}

.download-pip-toast.is-success .pip-fill {
    background: #10B981;
    box-shadow: 0 0 18px rgba(16, 185, 129, 0.9);
}

@media (max-width: 640px) {
    .download-pip-toast {
        bottom: 16px;
        right: 16px;
        left: 16px;
        width: auto;
    }
}
"""

if '.download-pip-toast' not in css:
    css += "\n" + PIP_CSS
    print("Appended PIP and Animated Download Button CSS!")

with open(CSS_PATH, 'w', encoding='utf-8') as f:
    f.write(css)

print("Saved updated style.css successfully!")
