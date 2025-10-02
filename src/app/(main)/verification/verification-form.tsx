'use client';

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { verifySupplier } from '@/ai/flows/ai-supplier-verification';
import type { AISupplierVerificationOutput } from '@/ai/flows/ai-supplier-verification';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, FileWarning, CheckCircle2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export function VerificationForm() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<AISupplierVerificationOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
      setResult(null); // Reset result when a new file is selected
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      toast({
        title: 'No file selected',
        description: 'Please select a document to verify.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    setProgress(0);
    setResult(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onprogress = (event) => {
        if (event.lengthComputable) {
          const percentage = (event.loaded / event.total) * 100;
          setProgress(percentage);
        }
      };

    reader.onload = async () => {
        setProgress(100);
      try {
        const documentDataUri = reader.result as string;
        const verificationResult = await verifySupplier({ documentDataUri });
        setResult(verificationResult);
      } catch (error) {
        console.error('Verification failed:', error);
        toast({
          title: 'Verification Failed',
          description: 'An error occurred while analyzing the document.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    reader.onerror = () => {
        console.error('File reading error');
        toast({
            title: 'File Error',
            description: 'Could not read the selected file.',
            variant: 'destructive',
          });
        setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4">
        <Input type="file" onChange={handleFileChange} className="flex-grow" accept="image/*,.pdf" />
        <Button type="submit" disabled={loading || !file} className="w-full sm:w-auto">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Verify Document'
          )}
        </Button>
      </form>

      {loading && <Progress value={progress} className="w-full" />}
      
      {result && (
        <Card className="bg-secondary/50">
          <CardHeader>
            <CardTitle>Analysis Report</CardTitle>
            <CardDescription>
              {result.flags.length > 0 
                ? `AI analysis has flagged ${result.flags.length} potential issue(s).` 
                : 'AI analysis did not find any immediate issues.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Summary</h3>
              <p className="text-sm text-muted-foreground">{result.summary}</p>
            </div>
            {result.flags.length > 0 ? (
              <div className="space-y-2">
                <h3 className="font-semibold">Flags for Review</h3>
                {result.flags.map((flag, index) => (
                  <Alert key={index} variant="destructive">
                    <FileWarning className="h-4 w-4" />
                    <AlertTitle>Flag {index + 1}</AlertTitle>
                    <AlertDescription>{flag}</AlertDescription>
                  </Alert>
                ))}
              </div>
            ) : (
                <Alert>
                    <CheckCircle2 className="h-4 w-4" />
                    <AlertTitle>No Issues Found</AlertTitle>
                    <AlertDescription>The document appears to be in order. Manual review is still recommended.</AlertDescription>
                </Alert>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
