# VibeOfRoblox

A Lunar-inspired Roblox desktop launcher concept for Windows, built with Electron.

## Features
- Dark, blue-accented launcher interface
- Launch the installed Roblox client using Roblox's official web/protocol flow
- Open Roblox sign-in in the system browser (the app never asks for or stores your password)
- Game library with configurable Roblox experience IDs
- Local launcher settings and theme accent selection
- Windows installer packaging with electron-builder

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm start`.

## Build Windows installer
Run `npm run dist`. The installer is generated in `dist/` as `VibeOfRoblox-Setup.exe`.

## Add a game
Open the Library tab and add a Roblox experience Place ID. The launcher opens the official Roblox experience URL and lets the installed Roblox client handle launching.

## Notes
This is an independent launcher and is not affiliated with Roblox Corporation or Lunar Client. Authentication is handled on Roblox's official website in your browser. The app does not collect Roblox credentials, inspect Roblox process memory, inject code, or bypass platform protections.

## License
MIT
