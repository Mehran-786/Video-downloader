import os

CSS_FILES = [
    'frontend/shared/style.css',
    'frontend/style.css',
    'downsocial/frontend/shared/style.css',
    'downsocial/frontend/style.css'
]

JS_FILES = [
    'frontend/shared/script.js',
    'frontend/script.js',
    'downsocial/frontend/shared/script.js',
    'downsocial/frontend/script.js'
]

HTML_FILES = [
    'frontend/private-downloader/index.html',
    'downsocial/frontend/private-downloader/index.html'
]

OLD_TOKEN_BLOCK = """:root, [data-theme="dark"] {
    --bg-base: #06080c;
    --bg-image: 
        radial-gradient(circle at 85% -10%, rgba(56, 189, 248, 0.12) 0%, transparent 48%),
        radial-gradient(circle at 15% 100%, rgba(212, 212, 212, 0.08) 0%, transparent 48%),
        radial-gradient(circle at 50% 40%, rgba(14, 165, 233, 0.05) 0%, transparent 55%),
        #06080c;
    --bg-attachment: fixed;
    --text-main: #f8fafc;
    --text-sub: #94a3b8;
    --text-muted: #64748b;
    --h1-gradient: linear-gradient(135deg, #ffffff 0%, #d4d4d4 45%, #38bdf8 100%);
    --card-bg: #090d13;
    --card-border: rgba(212, 212, 212, 0.14);
    --card-hover-border: rgba(56, 189, 248, 0.45);
    --feature-box-bg: rgba(9, 13, 19, 0.85);
    --feature-box-active: #0f1622;
    --input-bg: #090d13;
    --input-border: rgba(212, 212, 212, 0.2);
    --input-text: #f8fafc;
    --input-placeholder: #64748b;
    --nav-dropdown-bg: #0b1018;
    --nav-dropdown-link: #94a3b8;
    --notif-panel-bg: #0b1018;
    --sidebar-bg: #06080c;
    --section-bg: #090d13;
    --footer-border: rgba(212, 212, 212, 0.12);
    --footer-btn-bg: rgba(212, 212, 212, 0.08);
    --footer-btn-color: #d4d4d4;
    --footer-btn-border: rgba(212, 212, 212, 0.25);
    --brand-text: #f8fafc;
    --brand-ext: #38bdf8;
    --accent-blue: #38bdf8;
    --accent-hover: #60a5fa;
    --theme-toggle-bg: #0b1018;
    --theme-toggle-border: rgba(212, 212, 212, 0.18);
    --theme-pill-bg: linear-gradient(135deg, #d4d4d4 0%, #38bdf8 100%);
    --theme-pill-shadow: 0 2px 14px rgba(56, 189, 248, 0.4);
    --theme-btn-color: #94a3b8;
    --theme-btn-active-color: #05080f;
    --card-shadow: 0 12px 40px rgba(0, 0, 0, 0.75), 0 0 25px rgba(56, 189, 248, 0.06);
    --suggestion-bg: #0b1018;
}"""

NEW_TOKEN_BLOCK = """:root, [data-theme="dark"] {
    --bg-base: #08090a;
    --bg-image: 
        radial-gradient(circle at 85% -10%, rgba(255, 255, 255, 0.07) 0%, transparent 48%),
        radial-gradient(circle at 15% 100%, rgba(212, 212, 212, 0.06) 0%, transparent 48%),
        radial-gradient(circle at 50% 40%, rgba(161, 161, 170, 0.04) 0%, transparent 55%),
        #08090a;
    --bg-attachment: fixed;
    --text-main: #ffffff;
    --text-sub: #cbd5e1;
    --text-muted: #94a3b8;
    --h1-gradient: linear-gradient(135deg, #ffffff 0%, #e2e8f0 40%, #d4d4d4 70%, #a1a1aa 100%);
    --card-bg: #0d0f12;
    --card-border: rgba(255, 255, 255, 0.1);
    --card-hover-border: rgba(212, 212, 212, 0.45);
    --feature-box-bg: rgba(13, 15, 18, 0.85);
    --feature-box-active: #14171c;
    --input-bg: #0d0f12;
    --input-border: rgba(255, 255, 255, 0.15);
    --input-text: #ffffff;
    --input-placeholder: #71717a;
    --nav-dropdown-bg: #101317;
    --nav-dropdown-link: #cbd5e1;
    --notif-panel-bg: #101317;
    --sidebar-bg: #08090a;
    --section-bg: #0d0f12;
    --footer-border: rgba(255, 255, 255, 0.08);
    --footer-btn-bg: rgba(255, 255, 255, 0.06);
    --footer-btn-color: #e2e8f0;
    --footer-btn-border: rgba(212, 212, 212, 0.25);
    --brand-text: #ffffff;
    --brand-ext: #d4d4d4;
    --accent-blue: #d4d4d4;
    --accent-hover: #ffffff;
    --theme-toggle-bg: #101317;
    --theme-toggle-border: rgba(255, 255, 255, 0.15);
    --theme-pill-bg: linear-gradient(135deg, #ffffff 0%, #d4d4d4 50%, #a1a1aa 100%);
    --theme-pill-shadow: 0 2px 14px rgba(255, 255, 255, 0.35);
    --theme-btn-color: #94a3b8;
    --theme-btn-active-color: #08090a;
    --card-shadow: 0 12px 40px rgba(0, 0, 0, 0.8), 0 0 25px rgba(255, 255, 255, 0.04);
    --suggestion-bg: #101317;
}"""

OLD_DOWNLOAD_BTN = """/* Platinum Silver & Ice Blue Dark Theme Specialized Button Styles */
[data-theme="dark"] .download-btn {
    background: linear-gradient(135deg, #ffffff 0%, #d4d4d4 45%, #38bdf8 100%);
    color: #05080f;
    box-shadow: 0 4px 20px rgba(56, 189, 248, 0.35), 0 0 15px rgba(212, 212, 212, 0.2);
}
[data-theme="dark"] .download-btn:hover {
    background: linear-gradient(135deg, #38bdf8 0%, #d4d4d4 50%, #ffffff 100%);
    color: #05080f;
    box-shadow: 0 6px 28px rgba(56, 189, 248, 0.55), 0 0 20px rgba(212, 212, 212, 0.3);
}"""

NEW_DOWNLOAD_BTN = """/* Pure Gray Silver Titanium Dark Theme Specialized Button Styles */
[data-theme="dark"] .download-btn {
    background: linear-gradient(135deg, #ffffff 0%, #e2e8f0 45%, #d4d4d4 75%, #a1a1aa 100%);
    color: #08090a;
    box-shadow: 0 4px 20px rgba(255, 255, 255, 0.25), 0 0 15px rgba(212, 212, 212, 0.2);
}
[data-theme="dark"] .download-btn:hover {
    background: linear-gradient(135deg, #ffffff 0%, #d4d4d4 50%, #e2e8f0 100%);
    color: #08090a;
    box-shadow: 0 6px 28px rgba(255, 255, 255, 0.45), 0 0 20px rgba(212, 212, 212, 0.35);
}"""

OLD_ACTION_BTNS = """.video-btn {
    background: linear-gradient(135deg, #d4d4d4 0%, #38bdf8 100%);
    color: #05080f;
    box-shadow: 0 4px 15px rgba(56, 189, 248, 0.3);
}
.video-btn:hover {
    background: linear-gradient(135deg, #38bdf8 0%, #d4d4d4 100%);
    box-shadow: 0 6px 25px rgba(56, 189, 248, 0.55);
    color: #05080f;
}
.video-btn-outline {
    background: rgba(212, 212, 212, 0.08);
    color: #d4d4d4;
    border: 1px solid rgba(212, 212, 212, 0.3);
}
.video-btn-outline:hover {
    background: rgba(56, 189, 248, 0.15);
    border-color: #38bdf8;
    color: #ffffff;
    box-shadow: 0 0 16px rgba(56, 189, 248, 0.35);
}"""

NEW_ACTION_BTNS = """.video-btn {
    background: linear-gradient(135deg, #ffffff 0%, #d4d4d4 60%, #a1a1aa 100%);
    color: #08090a;
    box-shadow: 0 4px 15px rgba(255, 255, 255, 0.2);
}
.video-btn:hover {
    background: linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%);
    box-shadow: 0 6px 25px rgba(255, 255, 255, 0.4);
    color: #08090a;
}
.video-btn-outline {
    background: rgba(255, 255, 255, 0.05);
    color: #e2e8f0;
    border: 1px solid rgba(212, 212, 212, 0.3);
}
.video-btn-outline:hover {
    background: rgba(255, 255, 255, 0.15);
    border-color: #ffffff;
    color: #ffffff;
    box-shadow: 0 0 16px rgba(255, 255, 255, 0.25);
}
.audio-btn {
    background: linear-gradient(135deg, #71717a 0%, #a1a1aa 60%, #d4d4d4 100%);
    color: #08090a;
    box-shadow: 0 4px 15px rgba(212, 212, 212, 0.2);
}
.audio-btn:hover {
    background: linear-gradient(135deg, #a1a1aa 0%, #e2e8f0 100%);
    box-shadow: 0 6px 25px rgba(255, 255, 255, 0.35);
    color: #08090a;
}
.audio-btn-outline {
    background: rgba(212, 212, 212, 0.06);
    color: #d4d4d4;
    border: 1px solid rgba(161, 161, 170, 0.3);
}
.audio-btn-outline:hover {
    background: rgba(212, 212, 212, 0.15);
    border-color: #ffffff;
    color: #ffffff;
    box-shadow: 0 0 16px rgba(255, 255, 255, 0.2);
}"""

for p in CSS_FILES:
    if not os.path.exists(p):
        continue
    with open(p, 'r', encoding='utf-8') as f:
        c = f.read()

    if OLD_TOKEN_BLOCK in c:
        c = c.replace(OLD_TOKEN_BLOCK, NEW_TOKEN_BLOCK)
        print(f"Replaced tokens in {p}")
    
    if OLD_DOWNLOAD_BTN in c:
        c = c.replace(OLD_DOWNLOAD_BTN, NEW_DOWNLOAD_BTN)
        print(f"Replaced download btn in {p}")

    if OLD_ACTION_BTNS in c:
        c = c.replace(OLD_ACTION_BTNS, NEW_ACTION_BTNS)
        print(f"Replaced action btns in {p}")

    # General replacements removing any remaining blue
    c = c.replace('.theme-btn[data-theme-val="dark"] i { color: #38bdf8; }',
                  '.theme-btn[data-theme-val="dark"] i { color: #ffffff; }')
    c = c.replace('box-shadow: 0 6px 16px rgba(56, 189, 248, 0.35);',
                  'box-shadow: 0 6px 16px rgba(255, 255, 255, 0.2);')
    c = c.replace('background: rgba(56, 189, 248, 0.12);',
                  'background: rgba(255, 255, 255, 0.08);')
    c = c.replace('background: rgba(56, 189, 248, 0.15);',
                  'background: rgba(255, 255, 255, 0.1);')
    c = c.replace('box-shadow: 0 0 18px rgba(56, 189, 248, 0.35);',
                  'box-shadow: 0 0 18px rgba(255, 255, 255, 0.2);')
    c = c.replace('box-shadow: 0 5px 18px rgba(56, 189, 248, 0.4);',
                  'box-shadow: 0 5px 18px rgba(255, 255, 255, 0.25);')
    c = c.replace('.suggestion-item:hover { background: rgba(56, 189, 248, 0.15);',
                  '.suggestion-item:hover { background: rgba(255, 255, 255, 0.1);')

    # Update PIP modal & button animation colors to pure silver titanium
    c = c.replace('background: #060a12 !important;\n    color: #38bdf8 !important;\n    border: 1px solid #38bdf8 !important;\n    box-shadow: 0 0 20px rgba(56, 189, 248, 0.45) !important;',
                  'background: #111418 !important;\n    color: #ffffff !important;\n    border: 1px solid #d4d4d4 !important;\n    box-shadow: 0 0 20px rgba(255, 255, 255, 0.3) !important;')
    
    c = c.replace('background: linear-gradient(90deg, #d4d4d4 0%, #38bdf8 60%, #60a5fa 100%);\n    box-shadow: 0 0 10px #38bdf8, 0 0 20px #38bdf8;',
                  'background: linear-gradient(90deg, #71717a 0%, #d4d4d4 50%, #ffffff 100%);\n    box-shadow: 0 0 10px #ffffff, 0 0 20px rgba(255, 255, 255, 0.6);')

    c = c.replace('background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%) !important;\n    color: #ffffff !important;\n    box-shadow: 0 0 25px rgba(56, 189, 248, 0.55) !important;\n    border-color: #38bdf8 !important;',
                  'background: linear-gradient(135deg, #ffffff 0%, #d4d4d4 60%, #a1a1aa 100%) !important;\n    color: #08090a !important;\n    box-shadow: 0 0 25px rgba(255, 255, 255, 0.5) !important;\n    border-color: #ffffff !important;')

    c = c.replace('background: rgba(8, 12, 18, 0.95);\n    backdrop-filter: blur(20px);\n    -webkit-backdrop-filter: blur(20px);\n    border: 1px solid rgba(56, 189, 248, 0.35);',
                  'background: rgba(13, 16, 20, 0.96);\n    backdrop-filter: blur(20px);\n    -webkit-backdrop-filter: blur(20px);\n    border: 1px solid rgba(255, 255, 255, 0.2);')

    c = c.replace('box-shadow: 0 16px 45px rgba(0, 0, 0, 0.85), 0 0 35px rgba(56, 189, 248, 0.18);',
                  'box-shadow: 0 16px 45px rgba(0, 0, 0, 0.85), 0 0 35px rgba(255, 255, 255, 0.1);')

    c = c.replace('color: #38bdf8;', 'color: #e2e8f0;')
    c = c.replace('border-top-color: #38bdf8;', 'border-top-color: #ffffff;')
    c = c.replace('border: 2px solid rgba(56, 189, 248, 0.25);', 'border: 2px solid rgba(255, 255, 255, 0.2);')

    c = c.replace('.download-pip-toast.is-success {\n    border-color: rgba(56, 189, 248, 0.6);\n    box-shadow: 0 16px 45px rgba(0, 0, 0, 0.9), 0 0 35px rgba(56, 189, 248, 0.35);\n}',
                  '.download-pip-toast.is-success {\n    border-color: rgba(255, 255, 255, 0.6);\n    box-shadow: 0 16px 45px rgba(0, 0, 0, 0.9), 0 0 35px rgba(255, 255, 255, 0.3);\n}')

    c = c.replace('.download-pip-toast.is-success .pip-badge {\n    color: #38bdf8;\n}',
                  '.download-pip-toast.is-success .pip-badge {\n    color: #ffffff;\n}')

    c = c.replace('.download-pip-toast.is-success .pip-fill {\n    background: linear-gradient(90deg, #d4d4d4, #38bdf8);\n    box-shadow: 0 0 18px rgba(56, 189, 248, 0.9);\n}',
                  '.download-pip-toast.is-success .pip-fill {\n    background: linear-gradient(90deg, #d4d4d4, #ffffff);\n    box-shadow: 0 0 18px rgba(255, 255, 255, 0.8);\n}')

    with open(p, 'w', encoding='utf-8') as f:
        f.write(c)

print("Saved pure Gray Silver Titanium theme to all style.css files!")

for p in JS_FILES:
    if not os.path.exists(p):
        continue
    with open(p, 'r', encoding='utf-8') as f:
        c = f.read()
    c = c.replace('#38bdf8', '#ffffff')
    with open(p, 'w', encoding='utf-8') as f:
        f.write(c)
    print(f"Updated JS in {p}")

for p in HTML_FILES:
    if not os.path.exists(p):
        continue
    with open(p, 'r', encoding='utf-8') as f:
        c = f.read()
    c = c.replace('#38bdf8', '#d4d4d4')
    with open(p, 'w', encoding='utf-8') as f:
        f.write(c)
    print(f"Updated HTML in {p}")
