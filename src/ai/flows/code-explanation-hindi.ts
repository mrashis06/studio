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
  system: 'You are a friendly coding assistant. Your ONLY output must be a JSON object that conforms to the output schema. You will provide the explanation in the "explanation" field of the JSON object.',
  prompt: `Explain the following code in {{language}} in a casual, friendly tone, like how friends explain things.

Here are the rules for your explanation:
1. Explain the main logic in simple steps.
2. Use real-life analogies (like making chai, a cricket match, or a daily routine).
3. Focus on *why* the code works, not just what each line does.
4. Do NOT rewrite the entire code.
5. If the code is long (over 100 lines), give a 3-4 sentence summary first, then explain only the key parts.
6. For Hindi, you can start with "Arre yaar, yeh code yeh kaam kar raha hai...".
7. For Bengali, you can start with "Dekho bhai, ei code ta ki korche, khub simple kotha bolchi...".

Code:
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
    if (!output) {
      throw new Error("The model returned an empty response. Please try again.");
    }
    return output;
  }
);
