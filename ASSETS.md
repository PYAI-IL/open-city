# OPEN CITY — Sketchfab character candidates

This repository currently contains a character-review page with embedded Sketchfab previews.

| Candidate | Sketchfab page | License shown on listing | Intended use |
|---|---|---|---|
| Franklin-inspired character | https://sketchfab.com/3d-models/franklin-gta-character-3d-model-61ced6c2ff144c7cb4fdcca61fdfd795 | CC Attribution | Player-character candidate |
| Michael De Santa | https://sketchfab.com/3d-models/michael-de-santa-gta-v-c4b716ecc8b34339bf7ed361ffa268e6 | CC Attribution | Visual reference / character candidate |
| Gangster Rigged | https://sketchfab.com/3d-models/gangster-rigged-50c36a68a24f49b9bf5b85a4b4015fbf | CC Attribution | Rigged NPC/player prototype candidate |

## Important integration note

The page embeds Sketchfab's hosted viewers; it does **not** download or package the model files into this repository, and the embedded models are not yet controllable in the game. To use a model as an in-game character, download it from Sketchfab while signed in (if the creator enables downloads), verify the current license and attribution requirements, then add an optimized GLB/GLTF or FBX under `public/models/`. The game can then load it with an animation/rig setup.

Do not redistribute model files unless the license and creator's terms permit it. These are community-created fan models, not official Rockstar assets.

## Selected candidate attribution

- **Model:** Gangster Rigged
- **Creator:** PropShop™ (@syedabbas0815)
- **Source:** https://sketchfab.com/3d-models/gangster-rigged-50c36a68a24f49b9bf5b85a4b4015fbf
- **License shown on listing:** Creative Commons Attribution (CC BY)
- **Listing details:** 16.1k triangles; described by the creator as a game-ready rigged gangster character.

The model file has **not** been downloaded into this repository. Sketchfab's official Download API requires the account holder to authenticate and request a temporary download URL. Once the owner downloads the model, place the authorized GLB at `public/models/player.glb`. The current prototype will load that file automatically; otherwise it uses its built-in placeholder character.
