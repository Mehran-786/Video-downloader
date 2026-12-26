import os

CSS_FILES = [
    'frontend/shared/style.css',
    'frontend/style.css',
    'downsocial/frontend/shared/style.css',
    'downsocial/frontend/style.css'
]

# 1. Update theme tokens for theme toggle (tone down the bright white pill in dark mode)
OLD_THEME_TOKENS = """    --theme-toggle-bg: #101317;
    --theme-toggle-border: rgba(255, 255, 255, 0.15);
    --theme-pill-bg: linear-gradient(135deg, #ffffff 0%, #d4d4d4 50%, #a1a1aa 100%);
    --theme-pill-shadow: 0 2px 14px rgba(255, 255, 255, 0.35);
    --theme-btn-color: #94a3b8;
    --theme-btn-active-color: #08090a;"""

NEW_THEME_TOKENS = """    --theme-toggle-bg: #0d0f12;
    --theme-toggle-border: rgba(255, 255, 255, 0.08);
    --theme-pill-bg: #1e222a;
    --theme-pill-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
    --theme-btn-color: #8892b0;
    --theme-btn-active-color: #ffffff;"""

# 2. Update Orbit center logo and pulse ring to tone down excessive shine
OLD_ORBIT_RING = """.orbit-center-logo {
    position: relative;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--card-bg);
    border: 2px solid var(--accent-blue);
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    z-index: 10;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4), 0 0 20px var(--accent-glow);
    transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease, border-color 0.3s ease;
}"""

NEW_ORBIT_RING = """.orbit-center-logo {
    position: relative;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--card-bg);
    border: 1.5px solid rgba(255, 255, 255, 0.12);
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    z-index: 10;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, border-color 0.3s ease;
}"""

OLD_PULSE_AND_ACTIVE = """.orbit-pulse-ring {
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 2px solid var(--accent-blue);
    opacity: 0.4;
    animation: orbit-pulse 2.5s infinite ease-out;
    pointer-events: none;
}

@keyframes orbit-pulse {
    0% { transform: scale(0.95); opacity: 0.7; }
    50% { transform: scale(1.18); opacity: 0.05; }
    100% { transform: scale(0.95); opacity: 0.7; }
}

.brand-orbit-wrapper:hover .orbit-center-logo,
.brand-orbit-wrapper.active .orbit-center-logo {
    transform: scale(1.1);
    box-shadow: 0 6px 30px rgba(0, 0, 0, 0.6), 0 0 35px var(--accent-glow);
    border-color: var(--accent-hover);
}"""

NEW_PULSE_AND_ACTIVE = """.orbit-pulse-ring {
    position: absolute;
    inset: -5px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.1);
    opacity: 0.3;
    animation: orbit-pulse 3s infinite ease-out;
    pointer-events: none;
}

@keyframes orbit-pulse {
    0% { transform: scale(0.96); opacity: 0.4; }
    50% { transform: scale(1.12); opacity: 0.02; }
    100% { transform: scale(0.96); opacity: 0.4; }
}

.brand-orbit-wrapper:hover .orbit-center-logo,
.brand-orbit-wrapper.active .orbit-center-logo {
    transform: scale(1.05);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.6);
    border-color: rgba(255, 255, 255, 0.25);
}"""

# 3. Update Download button to make it clean, simple, and not overly shiny
OLD_DOWNLOAD_BTN = """/* Pure Gray Silver Titanium Dark Theme Specialized Button Styles */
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

NEW_DOWNLOAD_BTN = """/* Pure Gray Silver Titanium Dark Theme Specialized Button Styles */
[data-theme="dark"] .download-btn {
    background: #e2e8f0;
    color: #09090b;
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}
[data-theme="dark"] .download-btn:hover {
    background: #ffffff;
    color: #09090b;
    border-color: #ffffff;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    transform: translateY(-1px);
}
[data-theme="dark"] .download-btn:active {
    transform: translateY(0);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
}"""

# 4. Update .orbit-more-badge ("More Tools" badge): high-contrast readable text and subtle styling
OLD_MORE_BADGE = """/* Orbit "For More Tools Click Here" Badge */
.orbit-more-badge {
    position: absolute;
    bottom: -22px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(15, 23, 42, 0.85);
    border: 1px solid var(--accent-blue);
    color: #fff;
    font-size: 11px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 12px;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 5px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.3);
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 12;
}
.orbit-more-badge i { font-size: 10px; color: var(--accent-blue); }
.brand-orbit-wrapper:hover .orbit-more-badge,
.brand-orbit-wrapper.active .orbit-more-badge {
    background: var(--accent-blue);
    border-color: #fff;
}
.brand-orbit-wrapper:hover .orbit-more-badge i,
.brand-orbit-wrapper.active .orbit-more-badge i {
    color: #fff;
}"""

NEW_MORE_BADGE = """/* Orbit "For More Tools Click Here" Badge */
.orbit-more-badge {
    position: absolute;
    bottom: -22px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(18, 22, 28, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.15);
    color: #f1f5f9;
    font-size: 11px;
    font-weight: 600;
    padding: 4px 12px;
    border-radius: 14px;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 6px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.4);
    cursor: pointer;
    transition: all 0.25s ease;
    z-index: 12;
}
.orbit-more-badge i { font-size: 10px; color: #cbd5e1; }
.brand-orbit-wrapper:hover .orbit-more-badge,
.brand-orbit-wrapper.active .orbit-more-badge {
    background: #1c2128;
    border-color: rgba(255, 255, 255, 0.3);
    color: #ffffff;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
}
.brand-orbit-wrapper:hover .orbit-more-badge i,
.brand-orbit-wrapper.active .orbit-more-badge i {
    color: #ffffff;
}"""

for p in CSS_FILES:
    if not os.path.exists(p):
        continue
    with open(p, 'r', encoding='utf-8') as f:
        content = f.read()

    modified = False
    if OLD_THEME_TOKENS in content:
        content = content.replace(OLD_THEME_TOKENS, NEW_THEME_TOKENS)
        modified = True
        print(f"Replaced theme tokens in {p}")
    else:
        print(f"Warning: OLD_THEME_TOKENS not found in {p}")

    if OLD_ORBIT_RING in content:
        content = content.replace(OLD_ORBIT_RING, NEW_ORBIT_RING)
        modified = True
        print(f"Replaced orbit ring in {p}")
    else:
        print(f"Warning: OLD_ORBIT_RING not found in {p}")

    if OLD_PULSE_AND_ACTIVE in content:
        content = content.replace(OLD_PULSE_AND_ACTIVE, NEW_PULSE_AND_ACTIVE)
        modified = True
        print(f"Replaced pulse and active in {p}")
    else:
        print(f"Warning: OLD_PULSE_AND_ACTIVE not found in {p}")

    if OLD_DOWNLOAD_BTN in content:
        content = content.replace(OLD_DOWNLOAD_BTN, NEW_DOWNLOAD_BTN)
        modified = True
        print(f"Replaced download btn in {p}")
    else:
        print(f"Warning: OLD_DOWNLOAD_BTN not found in {p}")

    if OLD_MORE_BADGE in content:
        content = content.replace(OLD_MORE_BADGE, NEW_MORE_BADGE)
        modified = True
        print(f"Replaced more badge in {p}")
    else:
        print(f"Warning: OLD_MORE_BADGE not found in {p}")

    if modified:
        with open(p, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Saved changes to {p}")

print("All updates applied successfully!")
