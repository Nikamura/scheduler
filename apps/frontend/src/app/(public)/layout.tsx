import type { ReactNode } from 'react';
import { jakartaSans } from '@gitroom/frontend/fonts/plus-jakarta-sans/plus.jakarta.sans.font';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { SchedulerLinks } from '@gitroom/frontend/components/ui/scheduler';
import './site.css';

export const metadata = {
  title: {
    default: 'Karolis dev Scheduler',
    template: '%s · Karolis dev Scheduler',
  },
  referrer: 'origin' as const,
  icons: { icon: '/favicon.png' },
};

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={jakartaSans.className}>
        <header>
          <a href="/" aria-label="Karolis dev Scheduler home">
            <LogoTextComponent />
          </a>
          <a className="button" href="/auth/login">
            Sign in
          </a>
        </header>
        {children}
        <footer>
          <SchedulerLinks />
          <a href="mailto:karolis@karolis.dev">Contact Karolis dev MB</a>
        </footer>
        {process.env.NEXT_PUBLIC_SCHEDULER_ANALYTICS === 'true' && (
          <script defer src="/stats/tracker.js" data-goatcounter="/stats/count" />
        )}
      </body>
    </html>
  );
}
