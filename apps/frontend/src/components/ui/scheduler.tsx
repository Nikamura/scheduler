export const sourceUrl = process.env.NEXT_PUBLIC_SCHEDULER_REVISION
  ? 'https://github.com/Nikamura/scheduler/tree/' +
    process.env.NEXT_PUBLIC_SCHEDULER_REVISION
  : 'https://github.com/Nikamura/scheduler/tree/scheduler';

export function SchedulerLinks() {
  return (
    <nav aria-label="Service information" className="scheduler-links">
      <a href="/guide">Creator guide</a>
      <a href="/privacy">Privacy Policy</a>
      <a href="/terms">Terms of Service</a>
      <a href={sourceUrl}>Source code</a>
    </nav>
  );
}
