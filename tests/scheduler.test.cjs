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

test('TikTok pulls server media for Direct Post and inbox, including legacy URLs', async (t) => {
  const provider = new TiktokProvider();
  process.env.FRONTEND_URL = domain;
  process.env.UPLOAD_DIRECTORY = '/uploads';
  const probe = t.mock.method(provider, 'checkDuration', async () => {});
  t.mock.method(provider, 'creatorSettings', async () => ({
    privacy: ['SELF_ONLY'], maxDurationSeconds: 30,
  }));
  const requests = [];
  t.mock.method(provider, 'fetch', async (url, opts) => {
    requests.push({ url, ...JSON.parse(opts.body) });
    return Response.json({ data: { publish_id: 'accepted' }, error: { code: 'ok' } });
  });
  const publish = (path, method = 'DIRECT_POST') => provider.postPending('fixture', 'fixture', [{
    id: 'test', message: 'Test',
    settings: { content_posting_method: method, privacy_level: 'SELF_ONLY' },
    media: [{ path }],
  }], {});
  const [result] = await publish('https://postiz.cn.lt/uploads/2026/12/test.mp4');
  assert.equal(result.pendingData.publishId, 'accepted');
  assert.deepEqual(probe.mock.calls[0].arguments, ['/uploads/2026/12/test.mp4', 30]);
  assert.equal(requests[0].post_info.privacy_level, 'SELF_ONLY');
  assert.deepEqual(requests[0].source_info, { source: 'PULL_FROM_URL', video_url: domain + '/uploads/2026/12/test.mp4' });
  await publish('/uploads/new.mp4', 'UPLOAD');
  assert.match(requests[1].url, /inbox\/video\/init/);
  assert.deepEqual(requests[1].source_info, { source: 'PULL_FROM_URL', video_url: domain + '/uploads/new.mp4' });
  await publish(domain + '/uploads/image.jpg');
  assert.deepEqual(requests[2].source_info.photo_images, [domain + '/uploads/image.jpg']);
  await assert.rejects(publish('https://other.invalid/uploads/test.mp4'), /media library/);
  probe.mock.mockImplementation(async () => { throw new Error('duration limit'); });
  await assert.rejects(publish('/uploads/long.mp4'), /duration limit/);
  assert.equal(requests.length, 3);
});
