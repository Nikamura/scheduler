export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { PlatformAnalytics } from '@gitroom/frontend/components/platform-analytics/platform.analytics';
export const metadata: Metadata = {
  title: `Karolis dev Scheduler Analytics`,
  description: '',
};
export default async function Index() {
  return <PlatformAnalytics />;
}
