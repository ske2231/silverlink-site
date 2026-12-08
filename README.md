# SilverLink

Marketing site for SilverLink LLC — IT support for small businesses, families, and seniors in Oklahoma City, plus video listing walkthroughs for realtors.

- **Framework:** Astro 4 (static output)
- **Hosting:** Deploys automatically from `main`

## Pages

- `/` — home: who it's for, full rate sheet, how it works, about, FAQ
- `/walkthroughs/` — video listing walkthroughs (sample video, pricing, FAQ)
- `/it-support/` — short overview of IT support services
- `/book/` — request form (opens the visitor's email app via `mailto:`, no backend)
- `/local-ai/` — the local AI training product

**Contact:** mk@silverlinkok.com · (405) 877-2223

## Develop

```bash
npm install
npm run dev      # local preview
npm run build    # production build -> dist/
```

The booking form opens a pre-addressed email (`mailto:`) — no backend.

## History

The previous IT-support version of this site is preserved on the
`it-support-archive` branch.
