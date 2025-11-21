import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import AppraisalWizard from '@/components/AppraisalWizard/AppraisalWizard';

export default async function AppraisalPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AppraisalWizard userId={userId} />
    </div>
  );
}
