export const metadata = { title: 'Creator guide' };
export default function Guide() {
  return (
    <main className="policy-page">
      <p className="eyebrow">Creator guide</p>
      <h1>Schedule your first post</h1>
      <h2>1. Choose a workspace</h2>
      <p>
        <a href="/auth/login">Sign in</a> and check the workspace name above
        your calendar. Use a separate workspace for each team that needs its own
        channels and media.
      </p>
      <h2>2. Connect a channel</h2>
      <p>
        Choose <strong>Add Channel</strong> in the calendar. Approve access on
        the platform, then select the page or profile you want to manage. If a
        page is missing, check your role and which pages you allowed during
        authorisation.
      </p>
      <h2>3. Create and preview</h2>
      <p>
        Choose <strong>Create Post</strong>, select the account and attach your
        original photo or video. Write your caption and check the preview for
        each selected channel. Save a draft if you need more time.
      </p>
      <h2>4. Confirm the audience and time</h2>
      <p>
        Review the channel settings and time zone, then add the post to the
        calendar. Open the calendar entry to make changes before it publishes.
        Check the destination profile after the scheduled time as processing can
        take a few minutes.
      </p>
      <h2>Account access</h2>
      <p>
        Facebook and Instagram currently require an app role. TikTok Direct Post
        currently requires a private account and the Self only audience.
        You can also send a draft to TikTok to finish editing there. For help with
        invitations, access or deletion, email{' '}
        <a href="mailto:karolis@karolis.dev">karolis@karolis.dev</a>.
      </p>
    </main>
  );
}
