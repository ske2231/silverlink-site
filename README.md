# SilverLink

Marketing site for SilverLink LLC — IT support, business websites, AI chatbots,
realtor walkthrough videos, and AI coaching in Oklahoma City. Flat prices,
posted, plain English.

- **Framework:** Astro 4 (static output)
- **Hosting:** Deploys automatically from `main` (Vercel; security headers in `vercel.json`)
- **Canonical:** https://silverlinkok.com

## Pages

- `/` — one-page home: hero, nine-service rate sheet, how it works, recent
  work, about, two guides, and the contact form
- `/walkthroughs/` — listing-photo walkthroughs for realtors: sample video,
  pricing ($129 per video / $349 for a 3-pack), and FAQ
- `/it-support/` — the five IT services with prices, plus what to have ready
  before calling
- `/book/` — request form; opens the visitor's email app via `mailto:` (no
  backend)
- `/local-ai/` — the local AI training product ($19)
- `/thanks/` — manual thank-you page (noindex); the mailto form does not
  redirect to it
- `/pp/`, `/tc/` — privacy and terms
- `/sms/` — SMS/opt-in documentation for A2P 10DLC compliance

## Booking

The form builds a `mailto:` link to `silverlinkok@gmail.com` with the service
and details pre-filled. Nothing is stored or submitted until the visitor presses
send in their email app. Service links on the homepage pre-select the offer on
`/book/` via `?service=`.

## Develop

```bash
npm install
npm run dev      # local preview
npm run build    # production build -> dist/
```

## Notes

- No fake review schema, no Google Fonts, no stock "trust card" grid. The design
  is typographic: paper/ink/oxide, system sans + Georgia, hairline rules.
- Schema is `LocalBusiness` with a real service catalog; there is no
  `aggregateRating` (no verified review count on file).
- The booking form intentionally uses `mailto:` so there is no backend or
  third-party form provider to maintain. If a real inbox or form backend is
  added later, replace the submit handler in
  `src/components/RequestForm.astro`.
- Legal pages (`/pp/`, `/tc/`) and the SMS compliance page (`/sms/`) are static
  HTML under `public/`.
