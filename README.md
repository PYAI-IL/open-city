# OPEN CITY

A browser-based third-person open-city prototype built with Three.js and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Controls

- WASD: move
- Shift: sprint
- Mouse: orbit/follow camera
- Space: jump
- Esc: release pointer lock

## Character asset slot

The prototype looks for `public/models/player.glb`. If that file is absent, it displays a simple built-in placeholder character. Add a GLB/GLTF model only after downloading it through the creator-authorized Sketchfab flow and verifying its license. Keep the required creator attribution in `ASSETS.md`.

## Sketchfab candidate

The Gangster Rigged model by PropShop is listed as CC Attribution and described as a game-ready rigged character: https://sketchfab.com/3d-models/gangster-rigged-50c36a68a24f49b9bf5b85a4b4015fbf

Sketchfab's Download API requires the user to authenticate and request a temporary download URL; it cannot be bypassed by embedding the viewer. See https://sketchfab.com/developers/download-api/guidelines.
