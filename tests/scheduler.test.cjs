// Run with node --test tests/scheduler.test.cjs after building apps/backend.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validateSync } = require('class-validator');
const base = '../apps/backend/dist/libraries/nestjs-libraries/src/';
const social = base + 'integrations/social/';
const { FacebookProvider } = require(social + 'facebook.provider.js');
const { InstagramProvider } = require(social + 'instagram.provider.js');
const { TiktokProvider } = require(social + 'tiktok.provider.js');
const { TikTokDto } = require(base +
  'dtos/posts/providers-settings/tiktok.dto.js');
const {
  getCookieUrlFromDomain,
} = require('../apps/backend/dist/libraries/helpers/src/subdomain/subdomain.management.js');

const domain = 'https://scheduler.karolis.dev';
for (const [channel, Provider] of Object.entries({
  facebook: FacebookProvider,
  instagram: InstagramProvider,
  tiktok: TiktokProvider,
})) {
  test(channel + ' returns to the configured Scheduler origin', async () => {
    process.env.FRONTEND_URL = domain;
    const { url } = await new Provider().generateAuthUrl();
    assert.equal(
      new URL(url).searchParams.get('redirect_uri'),
      domain + '/integrations/social/' + channel
    );
  });
}

test('the Scheduler login stays on its own host', () => {
  assert.equal(getCookieUrlFromDomain(domain), 'scheduler.karolis.dev');
});

test('TikTok requires an audience for Direct Post, while inbox uploads allow an empty audience', () => {
  const post = Object.assign(new TikTokDto(), {
    duet: false,
    stitch: false,
    comment: false,
    autoAddMusic: 'no',
    brand_content_toggle: false,
    brand_organic_toggle: false,
    content_posting_method: 'DIRECT_POST',
    privacy_level: '',
  });
  assert.deepEqual(
    validateSync(post).map((e) => e.property),
    ['privacy_level']
  );
  post.content_posting_method = 'UPLOAD';
  assert.deepEqual(validateSync(post), []);
});

test('TikTok restricts available choices and rejects stale settings before upload', async (t) => {
  const provider = new TiktokProvider();
  const request = t.mock.method(global, 'fetch', async (url) => {
    assert.equal(
      url,
      'https://open.tiktokapis.com/v2/post/publish/creator_info/query/'
    );
    return Response.json({
      error: { code: 'ok' },
      data: {
        creator_nickname: 'Studio',
        privacy_level_options: ['SELF_ONLY'],
        max_video_post_duration_sec: 60,
        comment_disabled: true,
      },
    });
  });
  const creator = await provider.creatorSettings('fixture');
  assert.equal(creator.nickname, 'Studio');
  assert.deepEqual(creator.privacy, ['SELF_ONLY']);
  const publish = (settings) =>
    provider.postPending(
      'fixture',
      'fixture',
      [{ settings, media: [{ path: 'example.mp4' }] }],
      {}
    );
  await assert.rejects(
    publish({ privacy_level: 'PUBLIC_TO_EVERYONE' }),
    /audience/
  );
  await assert.rejects(
    publish({ privacy_level: 'SELF_ONLY', brand_content_toggle: true }),
    /audience/
  );
  await assert.rejects(
    publish({ privacy_level: 'SELF_ONLY', comment: true }),
    /interaction permissions/
  );
  assert.equal(request.mock.callCount(), 4);
});

test('a failed creator lookup never falls back to public visibility', async (t) => {
  t.mock.method(global, 'fetch', async () =>
    Response.json({ error: { code: 'unavailable' } })
  );
  await assert.rejects(
    new TiktokProvider().creatorSettings('fixture'),
    /unavailable/
  );
});
