# Travel Itinerary Template (Reconstructed Source)

This project reconstructs a clean, editable React + TypeScript + Tailwind codebase from a static build export.

## Requirements
- Node.js 18+

## Setup
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Images
Images are stored in `public/images/` and referenced via `/images/...`.

## Notes
- This is a reconstruction, not a perfect byte-for-byte recreation of the original bundle.
- The original build included inline `code-path="src/App.tsx:..."` markers in the HTML export; this repo provides a maintainable component structure instead.
