# Karolis dev Scheduler

A self-hosted social publishing calendar operated by Karolis dev MB. Creators can sign in to a workspace, connect a channel, preview posts and plan publishing times. The application uses its own local accounts and operator-configured social apps.

This is a modified version of [Postiz v2.26.4](https://github.com/gitroomhq/postiz-app/tree/v2.26.4). The `scheduler` branch contains this fork. The upstream project and its hosted service are independent of Karolis dev MB. See [NOTICE](NOTICE.md), [the AGPL license](LICENSE), and [the upstream sync runbook](docs/upstream-sync.md).

## Running the fork

Use Node 22 and pnpm 10.6.1. Install with `pnpm install --frozen-lockfile`, then build with `pnpm run build`. Run the provider and login-domain tests with `node --test tests/scheduler.test.cjs` after the backend build. These checks use fixtures and never send a social post.

For a separate local stack, the example Compose file builds this checkout using `Dockerfile.dev`. Supply a unique, persistent `JWT_SECRET` outside Git and set `SCHEDULER_REVISION` to the full Git SHA of the clean checkout. Use `docker compose up --build` and open [the local app](http://localhost:4007/auth) for initial registration. The first workspace can be created on an empty database. Subsequent public registration is disabled by default. Keep the installation private until the owner account exists. The example database settings and bundled development tools are for local use only.

## Deployment settings

- Set `MAIN_URL` and `FRONTEND_URL` to the HTTPS origin without a trailing slash. Set `NEXT_PUBLIC_BACKEND_URL` to that origin with `/api` appended. The example Compose file derives all three from `SCHEDULER_URL`.
- Build the image from an exact commit with `--build-arg NEXT_PUBLIC_SCHEDULER_REVISION="$(git rev-parse HEAD)"` so users can obtain the running source. Keep that revision publicly available. Other operators must update the source link and replace the operator-specific branding, contact information and policies.
- To use the public site's optional GoatCounter integration, set the build argument `NEXT_PUBLIC_SCHEDULER_ANALYTICS=true` (`SCHEDULER_ANALYTICS=true` for Compose). Route the shared loader and collector at `/stats/tracker.js`, `/stats/count.js` and `/stats/count` on the same origin. Avoid a second injected tracker. Keep analytics administration private.
- Set `EMAIL_FROM_NAME` to the service name and configure a sender before relying on password reset or invitation emails. Keep all provider credentials, signing keys and encryption material outside the repository and image.
- The web app, worker, database, Redis, Temporal and upload storage form one installation. Back up persistent data before replacing an existing installation. Never run two independent publishers for the same scheduled jobs.

## Social integrations

Register the matching HTTPS callbacks in each provider console before switching the frontend origin.

| Connection | Callback path |
| --- | --- |
| Facebook Page | `/integrations/social/facebook` |
| Instagram via Facebook | `/integrations/social/instagram` |
| TikTok | `/integrations/social/tiktok` |

A domain change does not grant platform approval. TikTok production access is pending, and Meta access for outside creators requires the appropriate permissions. Test each connection independently before retiring an old domain. Keep old media URLs available while providers and saved posts still refer to them.
