export const dynamic = 'force-dynamic';
export const metadata = {
  description:
    'Plan original posts, preview captions and schedule publishing from a shared calendar.',
};

export default function Home() {
  const inviteOnly = process.env.DISABLE_REGISTRATION === 'true';
  return (
    <main>
      <section className="hero">
        <div>
          <p className="eyebrow">Social publishing calendar</p>
          <h1>
            Plan a week of posts <em>in one place.</em>
          </h1>
          <p className="intro">
            Draft a caption, check how it looks on each channel and choose when
            your post goes live.
          </p>
          <div className="actions">
            <a
              className="button primary"
              href={
                inviteOnly
                  ? 'mailto:karolis@karolis.dev?subject=Scheduler%20invitation'
                  : '/auth'
              }
            >
              {inviteOnly ? 'Request an invitation' : 'Create an account'}
            </a>
            <a href="/guide">Read the guide →</a>
          </div>
        </div>
        <figure aria-label="Illustrative publishing calendar">
          <figcaption>
            Studio journal <span>Example week</span>
          </figcaption>
          {[
            ['Mon', '09:30', 'Inside the workshop', 'Published'],
            ['Wed', '12:00', 'How I mix the glaze', 'Scheduled'],
            ['Fri', '17:00', 'The finished collection', 'Draft'],
          ].map(([day, time, title, state]) => (
            <div className="entry" key={day}>
              <span>
                {day}
                <small>{time}</small>
              </span>
              <i aria-hidden="true" />
              <strong>
                {title}
                <small>{state}</small>
              </strong>
            </div>
          ))}
        </figure>
      </section>
      <section className="details">
        <div>
          <h2>Bring your own channels</h2>
          <p>
            Connect an account you manage and grant access on the platform
            itself. Each workspace has its own calendar and media library.
          </p>
        </div>
        <div>
          <h2>Review before publishing</h2>
          <p>
            Save drafts until the video, cover and caption are ready. Check the
            scheduled time and confirm the result on your channel.
          </p>
        </div>
        <div>
          <h2>Channel availability</h2>
          <p>
            Facebook and Instagram access is limited to authorised app roles.
            TikTok Direct Post is currently limited to private posts on private accounts.
          </p>
        </div>
      </section>
    </main>
  );
}
