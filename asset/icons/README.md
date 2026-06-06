# NAS Icon Asset Package

Icons in this folder are collected from the current React implementation.

- `lucide/`: exported from `lucide-react` as standalone SVG files. These are open-source line icons styled with `currentColor`, so their color can be controlled by CSS or a design tool.
- `quick-actions/`: quick-entry icons named by UI action, including `create-share.svg` and `enable-backup.svg`.
- `file-actions/`: file-page controls named by UI action, including `file-filter.svg`.
- `privacy/`: privacy controls named by UI action, including `privacy-mask.svg`.
- `transfer/`: transfer status/action icons named by UI action, including `transfer.svg`.
- `custom/`: hand-authored SVG icons copied from the inline SVG components in `src/main.jsx`. Bottom navigation tabs include paired `*-active.svg` and `*-inactive.svg` states.
- `image/`: image-based icon assets already used by the UI.
- `manifest.json`: source and usage notes for each icon.

The app still renders icons through the existing React code; this package is for asset handoff and reuse.
