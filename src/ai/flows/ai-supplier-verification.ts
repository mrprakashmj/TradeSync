'use server';

/**
 * @fileOverview This file defines a Genkit flow for AI-powered supplier verification.
 *
 * The flow analyzes uploaded documents (licenses, certifications) using AI to identify potential issues or inconsistencies.
 * It exports:
 * - `verifySupplier`:  The main function to trigger the verification process.
 * - `AISupplierVerificationInput`: The input type for the `verifySupplier` function.
 * - `AISupplierVerificationOutput`: The output type for the `verifySupplier` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISupplierVerificationInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A document (license, certification, etc.) to analyze, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AISupplierVerificationInput = z.infer<typeof AISupplierVerificationInputSchema>;

const AISupplierVerificationOutputSchema = z.object({
  summary: z
    .string()
    .describe("A summary of the document analysis, highlighting any potential issues or inconsistencies."),
  flags: z.array(
    z.string().describe('A list of potential issues or inconsistencies found in the document.')
  ),
});
export type AISupplierVerificationOutput = z.infer<typeof AISupplierVerificationOutputSchema>;

export async function verifySupplier(
  input: AISupplierVerificationInput
): Promise<AISupplierVerificationOutput> {
  return aiSupplierVerificationFlow(input);
}

const aiSupplierVerificationPrompt = ai.definePrompt({
  name: 'aiSupplierVerificationPrompt',
  input: {schema: AISupplierVerificationInputSchema},
  output: {schema: AISupplierVerificationOutputSchema},
  prompt: `You are an AI assistant specializing in supplier verification.

  Analyze the provided document and identify any potential issues or inconsistencies.

  Document: {{media url=documentDataUri}}

  Provide a summary of your analysis and a list of any flags that need to be reviewed by a human.
  Consider the following potential issues:
  - Expiration dates
  - Authenticity of the document
  - Consistency of information across different sections of the document
  - Red flags indicating potential fraud
`,
});

const aiSupplierVerificationFlow = ai.defineFlow(
  {
    name: 'aiSupplierVerificationFlow',
    inputSchema: AISupplierVerificationInputSchema,
    outputSchema: AISupplierVerificationOutputSchema,
  },
  async input => {
    const {output} = await aiSupplierVerificationPrompt(input);
    return output!;
  }
);
