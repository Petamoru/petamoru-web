# petamoru-web

Petamoru’s static site (landing page, legal center and email confirmation page) is served by GitHub Pages at `petamoru.com`. It uses plain HTML and shared CSS. Inter and Nunito Sans are self-hosted under the SIL Open Font License. The logo, favicon and touch icon in `img/` are cut from the app's launcher icon. The app screens in `img/screens/` (English, used by `/`) and `img/screens/es/` (Spanish, used by `/es/`) are the Mugshot preview references of the app repo (`client/feature/*/impl/src/androidHostTest/snapshots/images`), in light and dark; the Spanish ones are frozen copies recorded before the app became English-first; replace them once the app repo records Spanish Mugshot references (follow-up of ADR-0033). The landing (`landing.css`, `landing.js`) draws the Pixel and iPhone frames in CSS; its animations run only without a reduced-motion preference, and sections reveal once when they enter the viewport. Every page follows the system theme and has a light/dark toggle (`theme.js`): the override is stored in `localStorage` and applied to `<meta name="color-scheme">` by an inline script in each `<head>`; images that change with the theme use the `only-light` and `only-dark` classes. Below 48rem, `nav.js` moves the navigation, language switch and theme toggle into a side drawer opened from the header.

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

The privacy and terms paths are the URLs the app links to (CA-1.2.2 of the app spec), so they must not change. `/email-confirmed` is where the sign-up confirmation email of Supabase Auth redirects: it must stay in the Auth redirect allow-list of each Supabase project. It switches to Spanish when the browser prefers it (unless `?lang=en`), shows the expired-link message when the URL carries `error` or `error_code`, and removes the query and fragment from the address bar. GitHub Pages serves the documents at extensionless URLs. Language selection links to the equivalent page. Keep both versions, their section IDs, dates, and language alternates in sync. The light and dark palettes follow the device preference.

`/reset-password?token_hash=…&type=recovery` is where the reset email of Supabase Auth links (app spec CA-1.2.3, ADR-0040). The app will open it as an App Link (Petamoru/petamoru#2134); the page is for computers and phones without the app. The token works once and email scanners open links, so nothing is sent on load: `reset-password.js` calls the Auth REST API (`/verify`, `/user`, `/logout`) only when the user saves the password. The staging and production emails share the same link, so it asks production first and staging only if production does not know the token. Both URLs and publishable keys are at the top of the script and must be updated if a project or key changes. It switches to Spanish like `/email-confirmed`, keeping the token.

`/join/<CODE>` is the invite link the app shares (app spec CA-1.3.3, CA-1.3.12). GitHub Pages serves `404.html` for any path without a file, so `join.js` reads the code from the path: it accepts 8 characters (A–Z without I and O, 2–9), with or without the hyphen and in any case. On Android it redirects to `https://play.google.com/store/apps/details?id=com.petamoru&referrer=join%3DXXXX-XXXX`; anywhere else it shows the code and “Disponible en Google Play”; an invalid code shows an error. Any other missing path shows “Página no encontrada”. The page is Spanish only and has no analytics, cookies nor third-party scripts. The app opens `/join` as an App Link, so the page is only seen without the app. The contract lives in the app repo (`docs/release/join-page.md`).

## Preview

From the repository root, run `python -m http.server 8000`. Use the source filenames for direct local access because Python’s default server does not resolve extensionless URLs. To exercise navigation, use a static preview server that resolves an extensionless request to the corresponding `.html` file, as GitHub Pages does.

Check the fourteen paths, reciprocal language links and section links. At narrow widths, expand the “On this page” menu and test keyboard scrolling in each table. At desktop widths, check the sticky index. Test focus visibility and both system themes.

## Validation before publication

- Confirm that `privacy@petamoru.com` receives mail and how ownership of an account is verified for deletion requests sent by email.
- Retention periods match the backend's scheduled jobs (`backend/supabase/migrations` in the app repo: guests 30 days, notification tokens 60 days, invitation codes and failed attempts 24 hours, join requests 7 days). Update both languages whenever those jobs change.
- Check in the Firebase console that Crashlytics keeps reports for 90 days.
