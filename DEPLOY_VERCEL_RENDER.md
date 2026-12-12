# Production deployment (Vercel + Render)

This is a split deployment. Do **not** deploy the repository root as one Vercel project: the Express API, SQLite database, uploads, and continuously running scheduler need a persistent Node service.

## 1. Deploy the API on Render
1. Push this project to a GitHub repository (Private recommended).
2. In Render choose **New → Blueprint**, select the repository, and point the blueprint file to `server/render.yaml` (or create a Web Service manually with Root Directory `server`, Build `npm install && npm run build`, Start `npm start`, Health Check `/api/health`).
3. Attach a persistent disk mounted at `/var/data`. The provided blueprint requests one.
4. Set `ADMIN_PASSWORD` to a strong private password. Set `CLIENT_URL` and `APP_URL` to `https://dee-post-pe-2-7zrx.vercel.app` initially.
5. After the service is created, copy its URL, e.g. `https://kevin-social-scheduler-api.onrender.com`.

## 2. Point Vercel to the API
1. In Vercel create a **separate project** from the same GitHub repository.
2. Set **Root Directory** to `client` (important: this avoids installing the native SQLite backend on Vercel). Framework: Vite; Build: `npm run build`; Output: `dist`.
3. Edit `client/vercel.json`: replace both occurrences of `https://YOUR-RENDER-SERVICE.onrender.com` with your actual Render service URL. Commit and redeploy.
4. Keep the frontend and API behind the Vercel rewrites so browser requests stay same-origin and session cookies work.

## 3. Configure Meta OAuth
Set these Render environment variables using your real Meta app values:
- `META_APP_ID`
- `META_APP_SECRET`
- `META_REDIRECT_URI=https://YOUR-RENDER-SERVICE.onrender.com/api/auth/facebook/callback`
- `CLIENT_URL=https://dee-post-pe-2-7zrx.vercel.app`
- `APP_URL=https://dee-post-pe-2-7zrx.vercel.app`

Add that exact callback URL to Meta's Valid OAuth Redirect URIs. Add the deployed domain to App Domains. Request/obtain the Page permissions and review/Advanced Access required by Meta. Page publishing uses the official Page Feed endpoint and needs a Page access token, `pages_manage_posts`, `pages_read_engagement`, `pages_show_list`, and the Page's `CREATE_CONTENT` task. Meta's review/eligibility requirements still apply.

## 4. Verify
- Open `https://YOUR-RENDER-SERVICE.onrender.com/api/health` and expect JSON with `ok: true`.
- Open the Vercel URL, sign in, connect Facebook, choose a Page, and publish a test post.
- Keep the Render service and its persistent disk active. Scheduled jobs run in the API process; they stop if the service is stopped.

## Important production limits
- Render persistent disks are not available on the free web-service plan. Use a paid plan with a persistent disk or migrate SQLite/uploads to managed persistent services.
- Do not commit `.env`, Meta secrets, access tokens, SQLite databases, or uploaded media.
- Instagram, TikTok, YouTube, LinkedIn, X, direct messages, and advanced analytics are not implemented in this build. They remain visibly unavailable; no fake success is shown.
- Test with a Page you own/manage before real audience publishing.
