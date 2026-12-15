# Lismber Auto Publisher

A Vercel web app for TikTok Login Kit and Content Posting API integration.

## Included
- TikTok web OAuth login with state validation.
- Server-side token exchange; tokens are encrypted in a secure, HttpOnly cookie.
- Basic profile lookup (`user.info.basic`).
- Creator settings lookup for Direct Post.
- Direct Post initialization (`video.publish`).
- Draft upload initialization (`video.upload`).
- Video transfer to TikTok's returned upload URL and publishing-status lookup.

## Deploy
1. Import this repository into Vercel.
2. Framework preset: Other. Root directory: repository root. No build command is required.
3. Add the environment variables below under Vercel Project Settings → Environment Variables.
4. Redeploy after adding or changing environment variables.
5. In TikTok Developer Portal, configure Login Kit Web Redirect URI exactly as `https://YOUR-DEPLOYED-DOMAIN/api/tiktok/callback`.
6. Replace `YOUR-DEPLOYED-DOMAIN` with the actual Vercel production domain and use it consistently in all settings.

## Required Vercel environment variables
- `TIKTOK_CLIENT_KEY` — Client key from TikTok Developer Portal.
- `TIKTOK_CLIENT_SECRET` — Client secret from TikTok Developer Portal. Never expose it in browser code or commit it to GitHub.
- `SESSION_SECRET` — A long random secret of at least 32 characters, used to encrypt the login session cookie.
- `APP_BASE_URL` — Full production origin, e.g. `https://your-real-project.vercel.app`.
- `TIKTOK_REDIRECT_URI` — Exact callback URL, e.g. `https://your-real-project.vercel.app/api/tiktok/callback`.

Generate a session secret locally with `openssl rand -hex 32`. Do not send secrets in chat or commit them to this repository.

## TikTok Developer Portal configuration
- Platform: Web.
- Login Kit Web Redirect URI: `https://YOUR-DEPLOYED-DOMAIN/api/tiktok/callback`.
- Products: Login Kit and Content Posting API.
- Scopes: `user.info.basic`, `video.publish`, and `video.upload` only if both posting modes are genuinely used.
- For Direct Post, enable Direct Post in Content Posting API settings.
- Add your deployed domain as a URL property where TikTok requires it.
- Configure sandbox target users and sandbox scopes before first-review testing.

## Important testing and review notes
- This is an integration build, not proof of approval. It must be deployed and tested with the app's actual sandbox credentials before recording a demo or submitting for review.
- TikTok's sandbox does not support public-video Content Posting API behavior. Use the sandbox's supported test flow and explain its limitations.
- Until TikTok's Content Posting API audit is passed, direct posts are restricted to private visibility.
- The browser-to-TikTok upload transfer must be tested on the deployed domain; browser/network restrictions or sandbox limitations may require adjusting the upload transport.
- The browser sends the selected video to TikTok's temporary upload URL; Vercel functions do not receive the video file.
- OAuth tokens are encrypted in a secure, HttpOnly cookie for this initial single-user build. This is not a multi-user database-backed production architecture. The session cookie is limited to the access-token lifetime; refresh-token rotation and persistent account management should be added before broader public use.
- Never publish automatically without the user's explicit confirmation.
- Legal pages remain drafts until the contact address, effective dates, actual data providers, retention/deletion process, and data flows are reviewed and completed.
- Do not claim the integration is fully functional until login, creator-info retrieval, draft upload, direct-post test, and status retrieval have all been tested in the sandbox.

## Legal and verification files
- `/privacy` — Privacy policy draft.
- `/terms` — Terms of service draft.
- `/tiktokdvPZTalSlfsiDNA41Z2shXuvhpzpYH93.txt` — TikTok site-verification file. Confirm it is publicly accessible at the deployed root URL.
