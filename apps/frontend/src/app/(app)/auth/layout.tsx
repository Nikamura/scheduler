import { ReactNode } from 'react';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { SchedulerLinks } from '@gitroom/frontend/components/ui/scheduler';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
import ReturnUrlComponent from './return.url.component';
import './scheduler.css';

export const dynamic = 'force-dynamic';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <MantineWrapper>
      <Toaster />
      <ReturnUrlComponent />
      <AttributionComponent />
      <main className="scheduler-auth">
        <section>
          <a href="/">
            <LogoTextComponent />
          </a>
          <div className="flex">{children}</div>
          <SchedulerLinks />
        </section>
      </main>
    </MantineWrapper>
  );
}
