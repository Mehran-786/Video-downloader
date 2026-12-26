import os
import re

CSS_FILES = [
    'frontend/shared/style.css',
    'frontend/style.css',
    'downsocial/frontend/shared/style.css',
    'downsocial/frontend/style.css'
]

OLD_TOKEN_BLOCK = """:root, [data-theme="dark"] {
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

NEW_TOKEN_BLOCK = """:root, [data-theme="dark"] {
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

OLD_DOWNLOAD_BTN = """/* Cyber Green Dark Theme Specialized Button Styles */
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

NEW_DOWNLOAD_BTN = """/* Platinum Silver & Ice Blue Dark Theme Specialized Button Styles */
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

OLD_ACTION_BTNS = """.video-btn {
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

NEW_ACTION_BTNS = """.video-btn {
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

    # General replacements for button highlights and PIP modal
    c = c.replace('.theme-btn[data-theme-val="dark"] i { color: #00F59B; }',
                  '.theme-btn[data-theme-val="dark"] i { color: #38bdf8; }')
    c = c.replace('box-shadow: 0 6px 16px rgba(0, 245, 155, 0.4);',
                  'box-shadow: 0 6px 16px rgba(56, 189, 248, 0.35);')
    c = c.replace('background: rgba(0, 245, 155, 0.12);',
                  'background: rgba(56, 189, 248, 0.12);')
    c = c.replace('background: rgba(0, 245, 155, 0.05);',
                  'background: rgba(212, 212, 212, 0.05);')
    c = c.replace('background: rgba(0, 245, 155, 0.15);',
                  'background: rgba(56, 189, 248, 0.15);')
    c = c.replace('box-shadow: 0 0 18px rgba(0, 245, 155, 0.35);',
                  'box-shadow: 0 0 18px rgba(56, 189, 248, 0.35);')
    c = c.replace('box-shadow: 0 5px 18px rgba(0, 245, 155, 0.45);',
                  'box-shadow: 0 5px 18px rgba(56, 189, 248, 0.4);')
    c = c.replace('.pro-tip { background: rgba(0, 245, 155, 0.08);',
                  '.pro-tip { background: rgba(212, 212, 212, 0.08);')
    c = c.replace('.suggestion-item:hover { background: rgba(0, 245, 155, 0.15);',
                  '.suggestion-item:hover { background: rgba(56, 189, 248, 0.15);')

    # Update PIP modal & button animation colors
    c = c.replace('background: #03140d !important;\n    color: #00F59B !important;\n    border: 1px solid #00F59B !important;\n    box-shadow: 0 0 20px rgba(0, 245, 155, 0.45) !important;',
                  'background: #060a12 !important;\n    color: #38bdf8 !important;\n    border: 1px solid #38bdf8 !important;\n    box-shadow: 0 0 20px rgba(56, 189, 248, 0.45) !important;')
    
    c = c.replace('background: linear-gradient(90deg, #059669 0%, #00F59B 60%, #38ef7d 100%);\n    box-shadow: 0 0 10px #00F59B, 0 0 20px #00F59B;',
                  'background: linear-gradient(90deg, #d4d4d4 0%, #38bdf8 60%, #60a5fa 100%);\n    box-shadow: 0 0 10px #38bdf8, 0 0 20px #38bdf8;')

    c = c.replace('background: linear-gradient(135deg, #10B981 0%, #059669 100%) !important;\n    color: #ffffff !important;\n    box-shadow: 0 0 25px rgba(16, 185, 129, 0.6) !important;\n    border-color: #10B981 !important;',
                  'background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%) !important;\n    color: #ffffff !important;\n    box-shadow: 0 0 25px rgba(56, 189, 248, 0.55) !important;\n    border-color: #38bdf8 !important;')

    c = c.replace('background: rgba(7, 13, 10, 0.94);\n    backdrop-filter: blur(20px);\n    -webkit-backdrop-filter: blur(20px);\n    border: 1px solid rgba(0, 245, 155, 0.35);',
                  'background: rgba(8, 12, 18, 0.95);\n    backdrop-filter: blur(20px);\n    -webkit-backdrop-filter: blur(20px);\n    border: 1px solid rgba(56, 189, 248, 0.35);')

    c = c.replace('box-shadow: 0 16px 45px rgba(0, 0, 0, 0.85), 0 0 35px rgba(0, 245, 155, 0.15);',
                  'box-shadow: 0 16px 45px rgba(0, 0, 0, 0.85), 0 0 35px rgba(56, 189, 248, 0.18);')

    c = c.replace('color: #00F59B;', 'color: #38bdf8;')
    c = c.replace('border-top-color: #00F59B;', 'border-top-color: #38bdf8;')
    c = c.replace('border: 2px solid rgba(0, 245, 155, 0.25);', 'border: 2px solid rgba(56, 189, 248, 0.25);')

    c = c.replace('background: linear-gradient(90deg, #059669 0%, #00F59B 60%, #38ef7d 100%);\n    box-shadow: 0 0 14px rgba(0, 245, 155, 0.8), 0 0 25px rgba(0, 245, 155, 0.5);',
                  'background: linear-gradient(90deg, #d4d4d4 0%, #38bdf8 60%, #60a5fa 100%);\n    box-shadow: 0 0 14px rgba(56, 189, 248, 0.8), 0 0 25px rgba(56, 189, 248, 0.5);')

    c = c.replace('.download-pip-toast.is-success {\n    border-color: rgba(16, 185, 129, 0.6);\n    box-shadow: 0 16px 45px rgba(0, 0, 0, 0.9), 0 0 35px rgba(16, 185, 129, 0.35);\n}',
                  '.download-pip-toast.is-success {\n    border-color: rgba(56, 189, 248, 0.6);\n    box-shadow: 0 16px 45px rgba(0, 0, 0, 0.9), 0 0 35px rgba(56, 189, 248, 0.35);\n}')

    c = c.replace('.download-pip-toast.is-success .pip-badge {\n    color: #10B981;\n}',
                  '.download-pip-toast.is-success .pip-badge {\n    color: #38bdf8;\n}')

    c = c.replace('.download-pip-toast.is-success .pip-fill {\n    background: #10B981;\n    box-shadow: 0 0 18px rgba(16, 185, 129, 0.9);\n}',
                  '.download-pip-toast.is-success .pip-fill {\n    background: linear-gradient(90deg, #d4d4d4, #38bdf8);\n    box-shadow: 0 0 18px rgba(56, 189, 248, 0.9);\n}')

    with open(p, 'w', encoding='utf-8') as f:
        f.write(c)

print("Saved Platinum Silver & Ice Blue theme to all style.css files!")
