# Photon Surface

An interactive WebGPU study of translucent jade and rough mineral inclusions. The browser ray marches a procedural signed-distance field and evaluates a lightweight, stylized single-scatter model. No textures, API keys, or external 3D models are required.

![Stock Photon Surface jade rendered through its browser viewer](docs/evidence/stock-photon-jade.png)

[Watch an archived browser walkthrough (MP4)](docs/evidence/photon-surface-walkthrough.mp4)
The recording shows an earlier UI iteration; the still above is from the stock viewer.

## Run locally

Use a current Node.js LTS and a WebGPU-enabled browser. Serve the app on localhost or HTTPS.

```sh
npm install
npm run dev
npm test
npm run build
```

The app bundles React locally. The original Tailwind styling and Inter font still load from their CDNs. Move the pointer to orbit and scroll to zoom. The viewer includes the shaded result, the fractional-dimension field, cross sections and ray-march diagnostics.

## Scope and validation

- The built-in browser backlight uses an artistic visibility estimate and no physical source falloff. The project is a realtime material study, not a converged renderer.
- The density ramp now uses ordered WGSL edges. The CPU test checks equivalent endpoint, midpoint, and sampled profile values. It does not certify a browser/GPU run.
- [Native Aether boundary control](docs/evidence/aether-point-boundary-control.png): with the same native geometry, volume and camera, a smooth source exit substantially reduced column-aligned residual in the right-hand region. Native Aether is a separate reference experiment, not this web app's renderer. The original control changed both the exit normal and stencil rejection; the effects have not yet been individually rendered.
