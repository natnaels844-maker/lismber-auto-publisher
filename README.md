# Lismber Auto Publisher

Static website and legal-information pages for the Lismber Auto Publisher project.

## Files
- `index.html` — landing page
- `privacy.html` — draft privacy policy
- `terms.html` — draft terms of service
- `vercel.json` — clean routes for `/privacy` and `/terms`
- `public/tiktokdvPZTalSlfsiDNA41Z2shXuvhpzpYH93.txt` — TikTok URL-prefix verification file

## Deploy on Vercel
1. Import this GitHub repository into Vercel.
2. Select the repository root as the project root.
3. Use the Other framework preset; no build command or output directory is required for this static site.
4. Deploy.
5. Test the exact verification URL:
   `https://YOUR-DEPLOYED-DOMAIN/tiktokdvPZTalSlfsiDNA41Z2shXuvhpzpYH93.txt`
6. Confirm the response body is exactly:
   `tiktok-developers-site-verification=dvPZTalSlfsiDNA41Z2shXuvhpzpYH93`

## Before public launch
- Replace `REPLACE_WITH_PUBLIC_CONTACT_EMAIL` in the homepage and legal pages.
- Replace the publication/effective date placeholders.
- Review the legal pages against the actual implementation, including all connected providers, data transfers, retention, and deletion practices.
- Do not claim TikTok publishing is available until the relevant API permissions and review requirements are satisfied.
