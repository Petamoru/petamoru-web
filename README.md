# petamoru-web

Petamoru’s static site (landing page, legal center and email confirmation page) is served by GitHub Pages at `petamoru.com`. It uses plain HTML, CSS and JavaScript, with no build step and no third-party requests. Outfit is self-hosted under the SIL Open Font License.

- `site.css` and `site.js` are shared by every page (header, menu, footer, legal and status pages). `landing.css` and `landing.js` are only for the landing. The header and footer are repeated in each page: change them in all of them.
- `line.js` animates the one-line animals: the line bends into an animal and, where the group has `data-cycle`, keeps turning into the next one. The HTML already contains a finished drawing, which is what people see without JavaScript or with reduced motion.
- `legal.js` switches between the legal pages by replacing only their text, so the header and the line do not reload; without it the tabs are ordinary links. It also marks the section being read in the index, which on narrow screens is a bar fixed under the header.
- The site has a single light appearance; there is no dark theme.
- The symbol is the one approved for the app (Petamoru/petamoru#1952): the full drawing in the header, footer and `apple-touch-icon.png`, and the simplified one (E-Small) in `icon.svg` and `favicon.png`.
- The landing says next to both store buttons that the app is not on iPhone yet. The line is in the HTML and hidden on Android by the inline script in the head.
- `/`, `/es/` and `404.html` carry Open Graph tags for link previews, with the 1200 × 630 images `img/og/en.jpg`, `img/og/es.jpg` and `img/og/join.jpg`. The invitation preview is the same for every code: neither its text nor its image may name a household, a person or a pet, so it has no app capture. Its page answers with HTTP 404, as GitHub Pages serves `404.html`, and every other missing path shares its preview.
- `/` shows “Ver en español” when the browser’s first language is Spanish; it never redirects. `/es/` is not affected.
- `sitemap.xml` lists the pages that search engines may index, in both languages: add new ones there. `robots.txt` points to it.
- `img/app/en/` and `img/app/es/` are captures of the real app on a phone with a test account.
- `img/email/` holds the header of each Supabase Auth email (`backend/supabase/templates` in the app repo), and the emails also load `fonts/Outfit-Variable.woff2`: do not remove or rename them. `img/logo.png`, `img/logo-dark.png`, `img/email-icon.png` and `img/email-icon-dark.png` belong to the previous emails, which people may still open.

| Page | English (default) | Spanish | Source files |
| --- | --- | --- | --- |
| Landing | `/` | `/es/` | `index.html`, `es/index.html` |
| Legal center | `/legal` | `/es/legal` | `legal.html`, `es/legal.html` |
| Privacy | `/privacy` | `/es/privacy` | `privacy.html`, `es/privacy.html` |
| Terms | `/terms` | `/es/terms` | `terms.html`, `es/terms.html` |
| Account deletion | `/delete-account` | `/es/delete-account` | `delete-account.html`, `es/delete-account.html` |
| Email confirmed | `/email-confirmed` | `/es/email-confirmed` | `email-confirmed.html`, `es/email-confirmed.html`, `email-confirmed.js` |
| Password reset | `/reset-password` | `/es/reset-password` | `reset-password.html`, `es/reset-password.html`, `reset-password.js` |
| Invite link | `/join/<CODE>` | (Spanish only) | `404.html`, `join.js` |

The privacy and terms paths are the URLs the app links to (CA-1.2.2 of the app spec), so they must not change. `/email-confirmed` is where the sign-up confirmation email of Supabase Auth redirects: it must stay in the Auth redirect allow-list of each Supabase project. It switches to Spanish when the browser prefers it (unless `?lang=en`), shows the expired-link message when the URL carries `error` or `error_code`, and removes the query and fragment from the address bar. GitHub Pages serves the documents at extensionless URLs. Language selection links to the equivalent page. Keep both versions, their section IDs, dates, and language alternates in sync.

`/reset-password?token_hash=…&type=recovery` is where the reset email of Supabase Auth links (app spec CA-1.2.3, ADR-0040). The app will open it as an App Link (Petamoru/petamoru#2134); the page is for computers and phones without the app. The token works once and email scanners open links, so nothing is sent on load: `reset-password.js` calls the Auth REST API (`/verify`, `/user`, `/logout`) only when the user saves the password. The staging and production emails share the same link, so it asks production first and staging only if production does not know the token. Both URLs and publishable keys are at the top of the script and must be updated if a project or key changes. It switches to Spanish like `/email-confirmed`, keeping the token.

`/join/<CODE>` is the invite link the app shares (app spec CA-1.3.3, CA-1.3.12). GitHub Pages serves `404.html` for any path without a file, so `join.js` reads the code from the path: it accepts 8 characters (A–Z without I and O, 2–9), with or without the hyphen and in any case. On Android it redirects to `https://play.google.com/store/apps/details?id=com.petamoru&referrer=join%3DXXXX-XXXX`; anywhere else it shows the code, “Petamoru todavía no está en iPhone. Necesitas un Android para unirte.” and “Disponible en Google Play”; an invalid code shows an error. Any other missing path shows “Página no encontrada”. The page is Spanish only and has no analytics, cookies nor third-party scripts. The app opens `/join` as an App Link, so the page is only seen without the app. The contract lives in the app repo (`docs/release/join-page.md`).

## App links

The apps open some paths of this site instead of the browser, so these two files must be served over HTTPS with no redirect. `.nojekyll` makes GitHub Pages publish `.well-known`.

- `.well-known/assetlinks.json` (Android).
- `.well-known/apple-app-site-association` (iPhone, no extension): `/join`, `/join/*`, `/reset-password` (with or without a trailing slash) and `/email-confirmed` for `com.petamoru` and `com.petamoru.debug`. Apple reads it through its own CDN, which can take up to a day to see a change.

The invite page stops saying that Petamoru is not on iPhone when `APP_STORE_URL` in `join.js` is set.

## Preview

From the repository root, run `python -m http.server 8000`. Use the source filenames for direct local access because Python’s default server does not resolve extensionless URLs. To exercise navigation, use a static preview server that resolves an extensionless request to the corresponding `.html` file, as GitHub Pages does.

Check the fourteen paths, reciprocal language links and section links. At narrow widths, open the index bar under the header and test keyboard scrolling in each table. At desktop widths, check the sticky index. Switch between the legal tabs and use the back button. Test focus visibility, reduced motion and the pages without JavaScript.

## Validation before publication

- Confirm that `privacy@petamoru.com` receives mail and how ownership of an account is verified for deletion requests sent by email.
- Retention periods match the backend's scheduled jobs (`backend/supabase/migrations` in the app repo: guests 13 months, notification tokens 60 days, invitation codes and invitation code attempts within two days, join requests 7 days) and its weekly backup (`.github/workflows/backend-backup.yml`: 35 days). Update both languages whenever those jobs change.
- Check in the Firebase console that Crashlytics keeps reports for 90 days.
