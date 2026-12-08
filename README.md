# Settings Toggle UI Upgrade

A complete responsive HTML/CSS/JavaScript reconstruction of the supplied 12.87-second video.

## Video UI recreated
- Header: **SETTINGS TOGGLE UI UPGRADE** and **HTML CSS JS**
- **BASIC SETTINGS**: WiFi, Notifications and Dark Mode toggle rows.
- **PREMIUM SETTINGS** with **PRO** badge.
- Preferences panel with “Customize your experience” and settings icon.
- Four premium preference rows:
  - WiFi — Connect to wireless networks
  - Bluetooth — Connect nearby devices
  - Notifications — Get important updates
  - Dark Mode — Switch to a darker interface
- “All preferences are up to date” status indicator.
- HTML and CSS code-preview panels.

## Working interactions
- Every switch toggles on/off with animated switch movement.
- Basic and Premium versions of WiFi, Notifications and Dark Mode stay synchronized.
- Premium Bluetooth switch works independently.
- Dark Mode changes the page, cards, text, borders and premium panel to a dark theme.
- Settings are saved in browser localStorage and restored on reload.
- Switches are keyboard accessible and expose their checked state to assistive technology.
- Responsive mobile and desktop layout.

## Run locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
settings-toggle-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The small code panels at the bottom of the video are not legible enough to transcribe every original line reliably. This is a complete working reconstruction of the visible UI and behavior, not a byte-for-byte extraction of the original creator's source code. The WiFi, Bluetooth and notification switches update demo preferences in the browser; they do not change the computer's actual network, Bluetooth hardware or operating-system notification settings.
