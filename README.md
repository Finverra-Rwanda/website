# FINVERRA Rwanda website

Next.js (App Router), TypeScript, Tailwind CSS 4, shadcn folder structure (`src/components/ui`), Motion, `shaders`, lucide-react.

- **Design:** white background with a light mint wash, deep teal for the navbar and actions, FINVERRA yellow as the accent (Join button, highlights, small markers). Geist for text, Instrument Serif italic for emphasised words, a 1200px content width and set type sizes, all measured at the design window and scaled from it. Sections avoid card grids: rows, circles, arches, a drawn step path and tabs.
- **Same look on every computer:** on desktops the root font size follows the window (`globals.css`), with 1792 × 970 as 100%. Write sizes in `rem`, not `px` (1px and 2px lines are fine), or they will not scale. Below 1434px wide it stops shrinking so text stays readable. On large screens, browser zoom changes less at first; at 200% text is still twice the size.
- **Projects:** with the API off, the site shows the four projects from page text supplied on 2026-11-30 (`LISTED_PROJECTS` in `src/lib/content.ts`). Funding needed and expected ROI are deliberately left out. Real photos are still needed; a sector icon stands in.
- **Logo:** the navbar uses the original white logo (`public/logo-finverra.png`). The footer and hero graphic use copies with the white parts in teal (`logo-finverra-ink.png`, `logo-mark.png`) for light backgrounds.
- **Hero background** (`components/hero-shader.tsx`): the `shaders` package (MIT). Its telemetry to shaders.com is switched off with `disableTelemetry`; keep that prop. It adds about 700 KB, so it loads only on desktops with WebGPU. Everyone else gets the animated green CSS version (`.flutes`).
- **Third-party components:** the lanyard team (21st.dev, MIT) in `components/ui`; React Bits `CountUp` and `GradientBlinds` in `components/reactbits` (excluded from lint).
- **Photos:** loaded from Unsplash. Kigali skyline listed under Jean Claude Akarikumutima, aerial view under Omoniyi David, sunrise under maxime niyomwungeri, the three office photos under Vitaly Gariev. The people are stock models, not FINVERRA staff. The aerial view shows a RwandAir wing and logo; replace it if FINVERRA should not show another company's mark.

## Account screens (`/portal`): design preview only

A redesign of the current platform’s screens: choosing a role, sign-up, email code, sign-in, and three dashboards. Entrepreneur: home, project registration, application status, notifications, certificate, chat, appointments, profile, password. Investor (`/portal/investor`): verification with source of funds, interests with live project matching, access levels and free trial, XENTI-PAY payments and receipts, notifications, chat, appointments. Admin (`/portal/staff`): reviews and approvals, users and investors, payments, access and publication rules, notifications, reports. Admin records are made up and labelled “Sample”. **Nothing is connected.** No account is created, and what is typed is neither sent nor stored. The exception is the appointment form, which is the same one used on the public site.

- Every form must keep `method="dialog"` as its first attribute, so a native submit sends nothing. `npm test` checks this and that the screens make no requests and use no storage. When connecting a backend, replace that test deliberately.
- Password fields have `autoComplete="off"` for the preview. Change it to `current-password` / `new-password` when connected.
- Not seen on the current platform, so drafted from the requirements document: the entrepreneur profile, project registration, certificate and password screens, the whole investor and admin dashboards, the staff sign-in, and parts of the investor wording. Form fields, access defaults and sample records are drafts to be matched with FINVERRA.
- The admin screens have no access control of their own. A connected version must enforce staff sign-in and roles in the backend.

## Settings

| Variable | Default | Effect |
|---|---|---|
| `NEXT_PUBLIC_FINVERRA_API_URL` | empty | Empty: placeholder content, no API traffic, booking form opens the visitor's email app. Set: real team, About text, vision, mission, projects and testimonials; bookings are sent to the API. |
| `NEXT_PUBLIC_PORTAL_PREVIEW` | on | `off`: every sign-up and sign-in link goes to the current platform, and `/portal` redirects there. **Use `off` for launch until the account screens are connected.** |
| `NEXT_PUBLIC_PLATFORM_URL` | `https://finverra.co` | Where sign-up, sign-in, dashboards and the privacy PDF live. |

All are read at build time, so rebuild after changing them.

## Before switching the API on

The live connection has **never been run**. It was written from the current site's public JavaScript.

- The backend owner should confirm that `/admin/team`, `/admin/whoweare`, `/admin/what_drives`, `/admin/projects` and `/admin/testimonials` are meant to work without login. The current public pages call them that way.
- The current Invest In page shows funding needed and expected ROI from `/admin/projects`. This site drops both on the server, but that is not access control. For paid investor access, the API itself must stop returning restricted fields to the public.
- Test booking from the new domain: the API must allow it (CORS) for `/appointment-availability` and `/book-appointment`.

## Before pointing finverra.co at this site

- This site has no working accounts. Build with `NEXT_PUBLIC_PORTAL_PREVIEW=off`, move the current app first (for example to `app.finverra.co`) and set `NEXT_PUBLIC_PLATFORM_URL`, or people will not be able to sign up or sign in.
- Move the privacy policy PDF into `public/` and update the link in `src/components/site-footer.tsx`.
- The old Contact Us form and Events & Programs page are not in the new menu. Contacts are in the footer and booking section; CEO's Summit is under Our Products.

## Content still needed (shown on the site as dashed "pending" notes)

- INKINGI Facility and HAMWE Cooperation: what each offers and the seven official answers (`src/app/services/page.tsx`).
- Relationship with FINVERRA Holding Group, full company background, vision, mission.
- Board and executive names, titles and photos (placeholder badges until then).
- Testimonials, other products with images and links, project photos, and Excella Hospital’s full description.

## Please confirm

- Impact figures (120+, 500+, 85+, 60+): copied from the current homepage.
- Email: the current site uses both `info@finverra.rw` and `info@finverra.co`; this site uses `.rw`.
- The Kinyarwanda meanings shown for Inkingi ("pillar") and Hamwe ("together").
- The steps, FAQ and access circles come from the requirements document (24-hour registration document, notifications, matching, 3–6 day trial, XENTI-PAY). Publish them only once the platform really does these.
- The "How we work" text is copied from the Partnerships pages on the current site.

## Not part of this redesign

Sections 2 and 3 of the requirements document: verification, project review and publishing, investor matching, notifications, trial and paid access, XENTI-PAY, admin dashboard and reports. Some now have preview screens, but making them work needs the existing app's and backend's source code.
