# Syncing with upstream Postiz

Karolis dev Scheduler is a public fork of [`gitroomhq/postiz-app`](https://github.com/gitroomhq/postiz-app) on the `scheduler` branch.

## Detection

[`.github/workflows/upstream-sync-check.yml`](../.github/workflows/upstream-sync-check.yml) runs daily (and on every push to `scheduler` or manual dispatch):

- Compares the newest `v*` upstream tag merged into `scheduler` against the latest release in `gitroomhq/postiz-app`.
- Opens or updates a single GitHub issue labeled `upstream-sync` (prefixed with `[SECURITY]` when any pending release mentions security or a CVE).
- Automatically closes that issue once the latest upstream tag is merged into `scheduler`.

## Rules

- **Merge, never rebase or force-push `scheduler`.** Deployed images embed `NEXT_PUBLIC_SCHEDULER_REVISION` and link users to that exact commit under AGPLv3 §13, and the host build script checks that the pinned SHA is an ancestor of `origin/scheduler`.
- **Sync to tagged releases** (`vX.Y.Z`), not arbitrary commits on upstream `main`, unless cherry-picking an urgent fix.

## Sync procedure

1. **Fetch upstream tags**

   ```sh
   git remote get-url upstream >/dev/null 2>&1 || \
     git remote add upstream https://github.com/gitroomhq/postiz-app.git
   git checkout scheduler
   git pull --ff-only origin scheduler
   git fetch upstream --tags
   ```

2. **Inspect what changed since the current base tag**

   ```sh
   BASE_TAG=$(git tag --merged HEAD --list 'v*' --sort=-v:refname | head -n 1)
   TARGET_TAG=vX.Y.Z

   git log --oneline "${BASE_TAG}..${TARGET_TAG}"
   git diff --stat "${BASE_TAG}..${TARGET_TAG}" -- \
     libraries/nestjs-libraries/src/database/prisma/ \
     libraries/nestjs-libraries/src/integrations/social/tiktok.provider.ts \
     libraries/nestjs-libraries/src/integrations/social/facebook.provider.ts \
     apps/frontend/src/components/new-launch/providers/tiktok/ \
     Dockerfile.dev
   ```

   Pay close attention to Prisma schema/migration changes, auth/OAuth changes, and social provider changes.

3. **Merge the upstream tag**

   ```sh
   git merge --no-ff "${TARGET_TAG}"
   ```

4. **Resolve conflicts and re-verify fork invariants**

   Common conflict hotspots and things the fork must keep:

   - **Public site & branding:** `apps/frontend/src/app/(public)/` (`/`, `/guide`, `/privacy`, `/terms`), `apps/frontend/public/scheduler.png`, logos, and locale strings (`libraries/react-shared-libraries/src/translation/locales/`).
   - **Local auth & closed registration:** `apps/frontend/src/components/auth/`, `apps/frontend/src/proxy.ts`.
   - **TikTok compliance controls:** `libraries/nestjs-libraries/src/integrations/social/tiktok.provider.ts`, `apps/frontend/src/components/new-launch/providers/tiktok/tiktok.provider.tsx`, `manage.modal.tsx`, `store.ts` (manual privacy selection from creator options, `PULL_FROM_URL`, `ffprobe` duration check, incomplete disclosure gating).
   - **Build & container args:** `Dockerfile.dev` (`NEXT_PUBLIC_SCHEDULER_REVISION`, `NEXT_PUBLIC_SCHEDULER_ANALYTICS`, `ffmpeg`/`ffprobe` installed, `tests/scheduler.test.cjs` preserved).
   - **AGPL notice:** Update `NOTICE.md` with the new upstream base commit and modification date.

5. **Build and test locally**

   ```sh
   pnpm install --frozen-lockfile
   pnpm run build
   node --test tests/scheduler.test.cjs
   ```

   Do not send live social posts during verification.

6. **Push and verify tracking**

   ```sh
   git push origin scheduler
   ```

   Pushing to `scheduler` does **not** auto-deploy production. It triggers `upstream-sync-check.yml`, which closes the `upstream-sync` issue if `scheduler` is now current.

7. **Deploy to production (explicit release)**

   Pin the new commit SHA in `Nikamura/homelab-maint` (`stacks/postiz/compose.yaml` and `stacks/postiz/scheduler.caddy`) and follow the host release procedure in `homelab-maint/stacks/postiz/README.md` (release lock, DB/config backup, `build-scheduler.sh`, schema check, single-publisher cutover, and post-cutover verification).
