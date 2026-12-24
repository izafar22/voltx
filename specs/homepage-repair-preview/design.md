# Design

## Charger fault indicator

Align a 2.4-second SVG glow with the square poster before WebGL loads. After Back, use a separate low-frequency LCD clock without advancing the repair timeline. Suspend idle updates offscreen and under reduced motion.

Bake the amber halo into the FAULT texture and vary LCD brightness on a 2.4-second cycle using journey time. No extra frames or texture uploads are needed while paused.

The theme-aware glass layout keeps one semantic heading over the
existing sharp illustrative workshop asset. The gradient behind the copy preserves contrast for the
text. On phones the charger sits above the copy. The glass treatment updates
the older no-overlay convention specifically for this homepage hero.

Use a lightweight first frame and load the 3D renderer on interaction or four seconds after load. Skip automatic entry when the page is hidden, the hero is out of view, reduced motion or data saving is enabled, or the visitor interacts. Recheck after loading the renderer and avoid focus or scroll changes during automatic entry. React
owns accessible controls and the original introduction. A transient example
about a worn relay illustrates one possible assessment. The canonical lifecycle
and the original closing summary stay independent of that example. No demo
action grants consent, authorises work or sends a message. Keep the contact
row independent of the demo and the original booking route available throughout.

Reuse the local TechnicalIllustration set for equipment recognition and keep
the service page's larger scenes exclusive to it. Single linked cards use a
real symptom for orientation. Give the existing model-specific link its own
compact row and a clear route for people unsure which service fits.

Review scope for visual exceptions: 3D scene coordinates, material colours,
lighting, display textures, projected pin coordinates, grayscale decorative
reflection artwork and motion timing belong to the illustration. Interface
colours, spacing, type, focus and controls use the shared design system.
The background depicts an illustrative workshop. The model is an original
unbranded visualisation based on the owner's approved preview.

## Artwork and delivery

- Reuse the existing workshop variants from the storytelling registry. The
  reflection SVG is a separate decorative layer. Reuse the AC, DC, PCB and
  power images in the [illustration manifest](../../docs/illustrations/asset-manifest.json)
  as decorative thumbnails beside the service headings.
- The closed charger poster is a frame of the procedural model in
  `frontend/src/pages/public/storytelling/charger/`. Render `createRenderer`
  with `draw({ time: 0 })` on a 500 CSS pixel square canvas at 2x with
  Manrope loaded. Export the transparent canvas in the same frame with
  `toDataURL("image/webp", 0.94)`. The reviewed 1000 × 1000 asset at
  `frontend/public/assets/illustrations/rushx-charger-closed.webp` is
  67,802 bytes, SHA-256
  `f5bd5ce13504a555e6d08a325124495ad55cac85a46ad8bb610c3204cd384281`.
  GPU and font rasterisation can differ. Compare the pose with the first
  interactive frame if the model changes.
- Keep the poster available without WebGL. Avoid preloading Three.js. On
  small screens retain the contact number even when the text label collapses.
  Respect native browser zoom and support entering and exiting the demo
  from the keyboard. Reduced motion starts with manual stage selection.
