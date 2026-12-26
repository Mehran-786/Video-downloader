import os

TARGET_FILES = [
    r"frontend\shared\style.css",
    r"frontend\style.css",
    r"downsocial\frontend\shared\style.css",
    r"downsocial\frontend\style.css"
]

OLD_CENTER = """.orbit-center-logo {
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

NEW_CENTER = """.orbit-center-logo {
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
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 255, 255, 0.25);
    transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease, border-color 0.3s ease;
}"""

OLD_PULSE = """.orbit-pulse-ring {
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

NEW_PULSE = """.orbit-pulse-ring {
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 2px solid var(--accent-blue);
    box-shadow: 0 0 16px rgba(255, 255, 255, 0.45);
    opacity: 0.6;
    animation: orbit-pulse 2.2s infinite ease-out;
    pointer-events: none;
}

@keyframes orbit-pulse {
    0% {
        transform: scale(0.95);
        opacity: 0.85;
        box-shadow: 0 0 16px rgba(255, 255, 255, 0.55), inset 0 0 10px rgba(255, 255, 255, 0.25);
    }
    50% {
        transform: scale(1.24);
        opacity: 0.05;
        box-shadow: 0 0 25px rgba(255, 255, 255, 0);
    }
    100% {
        transform: scale(0.95);
        opacity: 0.85;
        box-shadow: 0 0 16px rgba(255, 255, 255, 0.55), inset 0 0 10px rgba(255, 255, 255, 0.25);
    }
}

.brand-orbit-wrapper:hover .orbit-center-logo,
.brand-orbit-wrapper.active .orbit-center-logo {
    transform: scale(1.1);
    box-shadow: 0 6px 30px rgba(0, 0, 0, 0.6), 0 0 30px rgba(255, 255, 255, 0.4);
    border-color: var(--accent-hover);
}"""

OLD_BADGE = """.orbit-more-badge {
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

NEW_BADGE = """.orbit-more-badge {
    position: absolute;
    bottom: -22px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(18, 22, 28, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #ffffff !important;
    font-size: 11px;
    font-weight: 600;
    padding: 4px 12px;
    border-radius: 14px;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 6px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.5);
    cursor: pointer;
    transition: all 0.25s ease;
    z-index: 12;
}
.orbit-more-badge i { font-size: 10px; color: #ffffff !important; }
.brand-orbit-wrapper:hover .orbit-more-badge,
.brand-orbit-wrapper.active .orbit-more-badge {
    background: #1c2128 !important;
    border-color: rgba(255, 255, 255, 0.4) !important;
    color: #ffffff !important;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6) !important;
}
.brand-orbit-wrapper:hover .orbit-more-badge i,
.brand-orbit-wrapper.active .orbit-more-badge i {
    color: #ffffff !important;
}"""

for target in TARGET_FILES:
    if not os.path.exists(target):
        print(f"Skipping {target}: does not exist")
        continue
    with open(target, "r", encoding="utf-8") as f:
        content = f.read()

    changed = False
    if OLD_CENTER in content:
        content = content.replace(OLD_CENTER, NEW_CENTER)
        changed = True
        print(f"Replaced OLD_CENTER in {target}")
    else:
        print(f"OLD_CENTER not found in {target}")

    if OLD_PULSE in content:
        content = content.replace(OLD_PULSE, NEW_PULSE)
        changed = True
        print(f"Replaced OLD_PULSE in {target}")
    else:
        print(f"OLD_PULSE not found in {target}")

    if OLD_BADGE in content:
        content = content.replace(OLD_BADGE, NEW_BADGE)
        changed = True
        print(f"Replaced OLD_BADGE in {target}")
    else:
        print(f"OLD_BADGE not found in {target}")

    if changed:
        with open(target, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Saved {target}")
