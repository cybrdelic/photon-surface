# Photon Surface

A realtime WebGPU material study of translucent jade. Orbit a backlit stone, then switch to the cross-section or structure view to see where smoother jade gives way to rough mineral inclusions.

<p align="center">
  <a href="https://github.com/cybrdelic/photon-surface/blob/2778ab66376ac99f66680861b06bbcd4bd432f5b/docs/evidence/photon-surface-walkthrough.mp4"><img src="https://raw.githubusercontent.com/cybrdelic/photon-surface/2778ab66376ac99f66680861b06bbcd4bd432f5b/docs/evidence/readme-hero.gif" alt="Interactive Photon Surface jade under a moving camera" width="100%" /></a><br />
  <sub><b>Jade material viewer</b> &middot; Archived browser capture &middot; <a href="https://github.com/cybrdelic/photon-surface/blob/2778ab66376ac99f66680861b06bbcd4bd432f5b/docs/evidence/photon-surface-walkthrough.mp4">Watch full clip (MP4)</a></sub>
</p>

## Gallery
<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://github.com/cybrdelic/photon-surface/blob/2778ab66376ac99f66680861b06bbcd4bd432f5b/docs/evidence/stock-photon-jade.png"><img src="https://raw.githubusercontent.com/cybrdelic/photon-surface/2778ab66376ac99f66680861b06bbcd4bd432f5b/docs/evidence/stock-photon-jade.png" alt="Jade under light" width="300" /></a><br />
      <b>Jade under light</b><br />
      <sub>Stock browser preset, rendered in the viewer.</sub>
    </td>
    <td align="center" width="33%">
      <a href="https://github.com/cybrdelic/photon-surface/blob/2778ab66376ac99f66680861b06bbcd4bd432f5b/docs/evidence/readme-detail-b.jpg"><img src="https://raw.githubusercontent.com/cybrdelic/photon-surface/2778ab66376ac99f66680861b06bbcd4bd432f5b/docs/evidence/readme-detail-b.jpg" alt="Inspect the sample" width="300" /></a><br />
      <b>Inspect the sample</b><br />
      <sub>A frame from the archived interactive walkthrough.</sub>
    </td>
    <td align="center" width="33%">
      <a href="https://github.com/cybrdelic/photon-surface/blob/2778ab66376ac99f66680861b06bbcd4bd432f5b/docs/evidence/aether-point-boundary-control.png"><img src="https://raw.githubusercontent.com/cybrdelic/photon-surface/2778ab66376ac99f66680861b06bbcd4bd432f5b/docs/evidence/aether-point-boundary-control.png" alt="Aether boundary test" width="300" /></a><br />
      <b>Aether boundary test</b><br />
      <sub>A separate native control, not the browser renderer.</sub>
    </td>
  </tr>
</table>

**Runnable demo:** [Photon Surface review branch](https://github.com/cybrdelic/photon-surface/tree/fix/photon-entry-and-jade-proof). The Quick Start below uses the verified branch, not the older default code.

## Highlights

- **Procedural interior.** A signed-distance field defines the stone; its material field assigns smooth jade and rougher regions in depth.
- **Inspect what’s inside.** Switch between beauty, slices, material structure, normals, and ray-march diagnostics.
- **Run without a key or external model.** React is bundled. The original Tailwind styling and Inter font still use their CDNs.

## Quick start

Use a current Node.js LTS and a WebGPU-enabled browser. Serve the viewer on localhost or HTTPS.

```sh
git clone --branch fix/photon-entry-and-jade-proof https://github.com/cybrdelic/photon-surface.git
cd photon-surface
npm install
npm run dev
```

## Project layout

- [`shaders.ts`](https://github.com/cybrdelic/photon-surface/blob/2778ab66376ac99f66680861b06bbcd4bd432f5b/shaders.ts) — procedural volume, silhouette and diagnostic modes.
- [`components/WebGPUCanvas.tsx`](https://github.com/cybrdelic/photon-surface/blob/2778ab66376ac99f66680861b06bbcd4bd432f5b/components/WebGPUCanvas.tsx) — WebGPU canvas and frame loop.
- [`tests/`](https://github.com/cybrdelic/photon-surface/tree/2778ab66376ac99f66680861b06bbcd4bd432f5b/tests/) — numerical checks for the density transition.

## Verify

Run `npm test` and `npm run build`. The browser light is stylized. The linked Aether control probes column bands under a different renderer and does not establish hardware parity.