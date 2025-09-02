'use server';

/**
 * @fileOverview Code explanation in various languages with analogies.
 *
 * - explainCode - A function that explains code in a specified language with analogies.
 * - ExplainCodeInput - The input type for the explainCode function.
 * - ExplainCodeOutput - The return type for the explainCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainCodeInputSchema = z.object({
  code: z.string().describe('The code to be explained.'),
  language: z.string().describe('The language for the explanation (e.g., English, Hindi, Bengali).'),
});
export type ExplainCodeInput = z.infer<typeof ExplainCodeInputSchema>;

const ExplainCodeOutputSchema = z.object({
  explanation: z.string().describe('The line-by-line explanation of the code in the specified language with analogies.'),
});
export type ExplainCodeOutput = z.infer<typeof ExplainCodeOutputSchema>;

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


export async function explainCode(input: ExplainCodeInput): Promise<ExplainCodeOutput> {
  return explainCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainCodePrompt',
  input: {schema: ExplainCodeInputSchema},
  output: {schema: ExplainCodeOutputSchema},
  tools: [shouldIncludeAnalogy],
  prompt: `You are a friendly coding tutor. Explain the following code in {{language}} in a very casual, daily-life tone, like friends talking, not formal. Provide a line-by-line explanation, using analogies where appropriate to aid understanding.

For Hindi, you can start with "Arre yaar, yeh code yeh kaam kar raha hai...".
For Bengali, you can start with "Dekho bhai, ei code ta ki korche, khub simple kotha bolchi...".

Here's the code:
\`\`\`
{{{code}}}
\`\`\``,
});

const explainCodeFlow = ai.defineFlow(
  {
    name: 'explainCodeFlow',
    inputSchema: ExplainCodeInputSchema,
    outputSchema: ExplainCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
