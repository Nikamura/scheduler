import { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Karolis dev Scheduler · Agent',
  description: '',
};

export default async function Page() {
  return redirect('/agents/new');
}
