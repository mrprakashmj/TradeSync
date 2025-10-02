import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  FileText,
  GitCompareArrows,
  Users,
  FileSignature,
  ChevronRight,
} from 'lucide-react';

const workflowStages = [
  {
    title: 'RFQ Generation',
    icon: FileText,
    description: 'Create and send Request for Quotations to multiple suppliers.',
  },
  {
    title: 'Comparison',
    icon: GitCompareArrows,
    description: 'Compare quotes, terms, and supplier ratings side-by-side.',
  },
  {
    title: 'Multi-Level Approval',
    icon: Users,
    description: 'Route requests through customized approval chains.',
  },
  {
    title: 'Contract Management',
    icon: FileSignature,
    description: 'Finalize contracts with built-in document signing.',
  },
];

export default function WorkflowsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Procurement Workflows"
        description="Automate your procurement pipeline from requisition to contract."
      />
      <Card>
        <CardHeader>
          <CardTitle>Standard Procurement Flow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
            {workflowStages.map((stage, index) => (
              <React.Fragment key={stage.title}>
                <div className="flex flex-col items-center text-center max-w-xs">
                  <div className="flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-4">
                    <stage.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold mb-2">{stage.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {stage.description}
                  </p>
                </div>
                {index < workflowStages.length - 1 && (
                  <ChevronRight className="w-8 h-8 text-muted-foreground mx-4 hidden md:block" />
                )}
              </React.Fragment>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
import React from 'react';
