# FINVERRA Rwanda website

Next.js (App Router), TypeScript, Tailwind CSS 4, shadcn folder structure (`src/components/ui`), Motion, three.js, lucide-react.

- **3D hero** (`src/components/hero/`): the Africa pieces are traced from the logo file by `node scripts/trace-logo.mjs`, which writes `src/lib/africa.json`. Falls back to a flat version without WebGL.
- **Third-party components:** the lanyard team (21st.dev, MIT) in `components/ui`, and React Bits `CountUp` in `components/reactbits` (excluded from lint).
- **Photos:** loaded from Unsplash. Kigali skyline listed under Jean Claude Akarikumutima, the aerial view under Omoniyi David, the sunrise and dusk views under maxime niyomwungeri. The aerial view shows a RwandAir wing and logo; replace it if FINVERRA should not show another company's mark.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # checks the API parsing, including that investor-only fields are dropped
npm run build && npm start
```

## Settings

| Variable | Default | Effect |
|---|---|---|
| `NEXT_PUBLIC_FINVERRA_API_URL` | empty | Empty: placeholder content, no API traffic, booking form opens the visitor's email app. Set: real team, About text, vision, mission, projects and testimonials; bookings are sent to the API. |
| `NEXT_PUBLIC_PLATFORM_URL` | `https://finverra.co` | Where sign-up, sign-in, dashboards and the privacy PDF live. |

Both are read at build time, so rebuild after changing them.

## Before switching the API on

The live connection has **never been run**. It was written from the current site's public JavaScript.

- The backend owner should confirm that `/admin/team`, `/admin/whoweare`, `/admin/what_drives`, `/admin/projects` and `/admin/testimonials` are meant to work without login. The current public pages call them that way.
- The current Invest In page shows funding needed and expected ROI from `/admin/projects`. This site drops both on the server, but that is not access control. For paid investor access, the API itself must stop returning restricted fields to the public.
- Test booking from the new domain: the API must allow it (CORS) for `/appointment-availability` and `/book-appointment`.

## Before pointing finverra.co at this site

- This site has no dashboards. Move the current app first (for example to `app.finverra.co`) and set `NEXT_PUBLIC_PLATFORM_URL`, or the Join Now buttons will break.
- Move the privacy policy PDF into `public/` and update the link in `src/components/site-footer.tsx`.
- The old Contact Us form and Events & Programs page are not in the new menu. Contacts are in the footer and booking section; CEO's Summit is under Our Products.

## Content still needed (shown on the site as dashed "pending" notes or sample cards)

- INKINGI Facility and HAMWE Cooperation: short description and the seven answers each (`src/app/services/page.tsx`).
- Relationship with FINVERRA Holding Group, full company background, vision, mission.
- Board and executive names, titles and photos (placeholder badges until then).
- Testimonials, other products with images and links, reviewed projects.

## Please confirm

- Impact figures (120+, 500+, 85+, 60+): copied from the current homepage.
- Email: the current site uses both `info@finverra.rw` and `info@finverra.co`; this site uses `.rw`.
- The Kinyarwanda meanings shown for Inkingi ("pillar") and Hamwe ("together").
- The Join Now and investor access text comes from the requirements document (24-hour registration document, 3–6 day trial, XENTI-PAY). Publish it only once the platform really does these.

## Not part of this redesign

Sections 2 and 3 of the requirements document: verification, project review and publishing, investor matching, notifications, trial and paid access, XENTI-PAY, admin dashboard and reports. These need the existing app's and backend's source code.
