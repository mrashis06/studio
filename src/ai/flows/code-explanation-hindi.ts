'use server';

/**
 * @fileOverview Code explanation in Hindi with analogies.
 *
 * - explainCodeInHindi - A function that explains code in Hindi with analogies.
 * - ExplainCodeInHindiInput - The input type for the explainCodeInHindi function.
 * - ExplainCodeInHindiOutput - The return type for the explainCodeInHindi function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainCodeInHindiInputSchema = z.object({
  code: z.string().describe('The code to be explained.'),
});
export type ExplainCodeInHindiInput = z.infer<typeof ExplainCodeInHindiInputSchema>;

const ExplainCodeInHindiOutputSchema = z.object({
  explanation: z.string().describe('The line-by-line explanation of the code in simple Hindi with analogies.'),
});
export type ExplainCodeInHindiOutput = z.infer<typeof ExplainCodeInHindiOutputSchema>;

const shouldIncludeAnalogy = ai.defineTool({
  name: 'shouldIncludeAnalogy',
  description: 'Decides whether an analogy is helpful or needed for a given line of code explanation.',
  inputSchema: z.object({
    codeLine: z.string().describe('The line of code to be explained.'),
    explanation: z.string().describe('The explanation of the line of code.'),
  }),
  outputSchema: z.boolean().describe('Whether to include an analogy in the explanation.'),
},
async (input) => {
  // Basic implementation: always include an analogy.  This tool helps the LLM decide if an analogy is helpful.
  return true;
});


export async function explainCodeInHindi(input: ExplainCodeInHindiInput): Promise<ExplainCodeInHindiOutput> {
  return explainCodeInHindiFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainCodeInHindiPrompt',
  input: {schema: ExplainCodeInHindiInputSchema},
  output: {schema: ExplainCodeInHindiOutputSchema},
  tools: [shouldIncludeAnalogy],
  prompt: `You are a coding tutor explaining code snippets in Hindi.  Provide a line-by-line explanation of the given code in simple Hindi, using analogies where appropriate to aid understanding.

Here's the code:
{{{code}}}`,
});

const explainCodeInHindiFlow = ai.defineFlow(
  {
    name: 'explainCodeInHindiFlow',
    inputSchema: ExplainCodeInHindiInputSchema,
    outputSchema: ExplainCodeInHindiOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
