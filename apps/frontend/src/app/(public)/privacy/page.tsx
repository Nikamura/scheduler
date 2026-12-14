export const metadata = { title: 'Privacy Policy' };
export default function Policy() {
  return (
    <main id="main" className="policy-page section wrap">
      <div className="project-intro">
        <p className="eyebrow">
          Karolis dev Scheduler · Updated 14 December 2026
        </p>
        <h1>Privacy Policy</h1>
        <p className="intro">
          How information is handled when you use Karolis dev Scheduler at
          scheduler.karolis.dev to plan and publish posts to your social media
          accounts, including TikTok.
        </p>
      </div>
      <div className="policy-copy">
        <section aria-labelledby="controller-title">
          <h2 id="controller-title">Who is responsible</h2>
          <p>
            Karolis dev Scheduler is a social media scheduling service run by
            Karolis dev MB, Lithuanian company code 306067642, Archyvo g. 50-25,
            LT-50156 Kaunas, Lithuania. Karolis dev MB is the controller for the
            personal data described here. For privacy questions or requests,
            email <a href="mailto:karolis@karolis.dev">karolis@karolis.dev</a>.
          </p>
          <p>
            The service is built on the open-source Postiz software and is
            operated by us on our own servers in Lithuania. Access is by
            invitation.
          </p>
        </section>
        <section aria-labelledby="collect-title">
          <h2 id="collect-title">What we collect</h2>
          <p>
            <strong>Your account:</strong> your name and email address, a hashed
            password if you set one, and your Google account email if you choose
            Google sign-in.
          </p>
          <p>
            <strong>Connected social media accounts:</strong> when you connect
            TikTok, Facebook, Instagram or another platform, we receive the
            access tokens that platform issues and basic profile information:
            your display name, username, profile picture and account identifier.
            From TikTok we request only the scopes <code>user.info.basic</code>,{' '}
            <code>user.info.profile</code>, <code>video.upload</code>,{' '}
            <code>video.publish</code>, <code>video.list</code> and{' '}
            <code>user.info.stats</code>.
          </p>
          <p>
            <strong>Your content:</strong> the text, images and videos you
            upload, your drafts and schedule, and the publishing status and post
            links returned by each platform.
          </p>
          <p>
            <strong>Statistics:</strong> where a platform provides them,
            follower, view and engagement figures for your accounts and posts,
            shown to you in the service.
          </p>
          <p>
            <strong>Technical data:</strong> IP addresses, timestamps and
            browser details in server logs, used to keep the service secure and
            working. We use self-hosted GoatCounter to measure visits to public
            pages.
          </p>
        </section>
        <section aria-labelledby="use-title">
          <h2 id="use-title">How we use it</h2>
          <p>
            We use this information only to provide the service you asked for:
            to sign you in, show your connected accounts, store your drafts, and
            upload or publish your content to the account you chose at the time
            you scheduled it. We publish nothing without your instruction, and
            on TikTok you choose the privacy setting for every post.
          </p>
          <p>
            We do not sell your data, use it for advertising, share it with data
            brokers, or use your content to train AI models. The legal basis is
            performance of our agreement with you (the service you signed up
            for) and our legitimate interest in keeping the service secure.
          </p>
        </section>
        <section aria-labelledby="share-title">
          <h2 id="share-title">Who receives it</h2>
          <p>
            Your content and the related account data go to the platforms you
            connect, when you schedule or publish: TikTok, Meta (Facebook and
            Instagram) and others you choose. Their own privacy policies then
            apply, for example the{' '}
            <a href="https://www.tiktok.com/legal/privacy-policy">
              TikTok privacy policy
            </a>
            .
          </p>
          <p>
            Google processes your sign-in when you use Google to log in.
            Cloudflare provides our DNS. Media you attach to a post is served
            from a public, unguessable address so that the platform can fetch it
            when publishing. We do not otherwise share your data with third
            parties, unless the law requires it.
          </p>
        </section>
        <section aria-labelledby="security-title">
          <h2 id="security-title">Storage and security</h2>
          <p>
            Data is stored on our servers in Lithuania. Access tokens for
            connected accounts are stored encrypted. The service uses HTTPS.
            Your workspace requires sign-in. Encrypted backups are kept on our
            own storage for up to about one month.
          </p>
        </section>
        <section aria-labelledby="retention-title">
          <h2 id="retention-title">Retention and deletion</h2>
          <p>
            We keep your data while your account is active. If you disconnect a
            social media account, the service stops using it; to cut access
            completely, also revoke it on the platform itself (on TikTok:
            Settings and privacy, Security, Apps and services).
          </p>
          <p>
            To delete your account and all its data, email{' '}
            <a href="mailto:karolis@karolis.dev">karolis@karolis.dev</a> from
            the address on your account. We delete it within 30 days, and it
            then disappears from backups within about one month. Posts already
            published on a platform stay there until you remove them on that
            platform.
          </p>
        </section>
        <section aria-labelledby="rights-title">
          <h2 id="rights-title">Your rights</h2>
          <p>
            Under the GDPR you may request access to your personal data,
            correction, deletion, restriction, portability, or object to
            processing. Send requests to{' '}
            <a href="mailto:karolis@karolis.dev">karolis@karolis.dev</a>. You
            may also complain to Lithuania's{' '}
            <a href="https://vdai.lrv.lt/en/">
              State Data Protection Inspectorate
            </a>{' '}
            or your local data protection authority. The service is not intended
            for anyone under 16.
          </p>
          <p>
            We will announce material changes to this policy in the service
            before they take effect. See also our{' '}
            <a href="/terms">Terms of Service</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
