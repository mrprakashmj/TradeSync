import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { VerificationForm } from './verification-form';
import { ShieldCheck } from 'lucide-react';

export default function VerificationPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Supplier Verification"
        description="Use AI to analyze supplier documents for authenticity and compliance."
      />
      <Card>
        <CardHeader>
          <div className='flex items-center gap-2'>
            <ShieldCheck className="h-6 w-6 text-accent" />
            <CardTitle>AI Document Analysis</CardTitle>
          </div>
          <CardDescription>
            Upload a supplier's legal document (e.g., business license, certification) to automatically check for potential issues.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VerificationForm />
        </CardContent>
      </Card>
    </div>
  );
}
