# DEAD//DROP OS v2.4 — Browser Forensic Mystery Game

![CI](https://github.com/shrabontiii25/DeadDrop/actions/workflows/ci.yml/badge.svg)

**DeadDrop** is an interactive browser-based OS simulation and forensic puzzle game built with **React**, **TypeScript**, **HTML5 Canvas**, and the **Web Audio API**. Players investigate an airgapped workstation before a dead-man remote wipe timer reaches `00:00`, correlating acoustic waveforms, IR-enhanced surveillance stills, journal telemetry, and encrypted operator relays to unlock the override vault.

## Interactive OS Modules

- **Window Manager (`WindowFrame` & `DesktopIcon`):** Draggable, stackable windows with viewport clamping, focus `z-index` management, minimize/close controls, taskbar dock, and toggleable CRT scanlines.
- **Acoustic Analyzer (`beacon_capture.wav`):** HTML5 Canvas waveform visualizer synchronized with procedural Web Audio knock synthesis at `1.0x` and `0.5x` playback speeds.
- **IR Photo Enhancer (`server_rack.png`):** Canvas image processor with real-time brightness, contrast, and IR night-vision filter controls to uncover obscured hardware bay markings.
- **Journal Telemetry (`syslog.auth`):** Filterable system log viewer supporting severity pills (`ALL`, `INFO`, `WARN`, `ALERT`) and live keyword search.
- **Local Relay (`comms.msg`):** Passphrase-locked operator message thread (`ECHO-77`) linking the workstation clues together.
- **Dead-Man Override (`vault.lock`):** Tactile 4-digit PIN keypad with synthesized DTMF tones and attempt tracking.

## Local Development

```bash
npm install
npm run dev      # Start Vite dev server
npm test         # Run Vitest unit test suite
npm run build    # Type-check with tsc and build production bundle
```

## Deployment

Configured for zero-config static deployment on **Vercel** (`npm run build` → `dist/`).
