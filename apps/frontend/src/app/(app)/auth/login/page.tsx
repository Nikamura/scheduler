export const dynamic = 'force-dynamic';
import { Login } from '@gitroom/frontend/components/auth/login';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: `Karolis dev Scheduler Login`,
  description: '',
};
export default async function Auth() {
  return (
    <Login
      google={Boolean(
        process.env.YOUTUBE_CLIENT_ID && process.env.YOUTUBE_CLIENT_SECRET
      )}
      inviteOnly={process.env.DISABLE_REGISTRATION === 'true'}
    />
  );
}
