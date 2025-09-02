'use server';

/**
 * @fileOverview Optimizes code for better time complexity and explains the changes.
 *
 * - optimizeCode - A function that handles the code optimization process.
 * - OptimizeCodeInput - The input type for the optimizeCode function.
 * - OptimizeCodeOutput - The return type for the optimizeCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeCodeInputSchema = z.object({
  code: z.string().describe('The code to be optimized.'),
  codeLanguage: z.string().describe('The programming language of the code.'),
  language: z.string().describe('The language for the explanation (e.g., English, Hindi, Bengali).'),
  originalComplexity: z.string().optional().describe("The original time complexity of the code, if known."),
});
export type OptimizeCodeInput = z.infer<typeof OptimizeCodeInputSchema>;

const OptimizeCodeOutputSchema = z.object({
  optimizedCode: z.string().describe('The optimized code.'),
  explanation: z.string().describe('The explanation of the changes made and why they improve time complexity.'),
  newComplexity: z.string().describe('The new time complexity of the optimized code.'),
});
export type OptimizeCodeOutput = z.infer<typeof OptimizeCodeOutputSchema>;

const CheckComplexityTool = ai.defineTool({
  name: 'checkComplexity',
  description: 'Checks the time complexity of a given code snippet.',
  inputSchema: z.object({
    code: z.string().describe('The code snippet to check.'),
    language: z.string().describe('The programming language of the code.'),
  }),
  outputSchema: z.string().describe('The time complexity of the code snippet in big O notation (e.g., O(n), O(log n), O(n^2)).'),
}, async (input) => {
  // In a real application, this would call a service or tool to analyze the code
  // and determine its time complexity.  For this example, we'll just return a placeholder.
  return `O(TBD) - needs implementation for code: ${input.code} in language ${input.language}`;
});

export async function optimizeCode(input: OptimizeCodeInput): Promise<OptimizeCodeOutput> {
  return optimizeCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeCodePrompt',
  input: {schema: OptimizeCodeInputSchema},
  output: {schema: OptimizeCodeOutputSchema},
  tools: [CheckComplexityTool],
  prompt: `You are an expert code optimizer. You will receive code, the programming language it is written in, and its original time complexity, if known. You will optimize the code for better time complexity.

Then, you will explain the changes you made and why they improve the time complexity in {{language}} in a very casual, daily-life tone, like friends talking, not formal. 

Finally, state the new time complexity. Use the checkComplexity tool to check the complexity of the new code.

Here is the code to optimize:
\`\`\`{{{codeLanguage}}}
{{{code}}}
\`\`\`

{% if originalComplexity %}The original time complexity was: {{{originalComplexity}}}.{% endif %}`,
});

const optimizeCodeFlow = ai.defineFlow(
  {
    name: 'optimizeCodeFlow',
    inputSchema: OptimizeCodeInputSchema,
    outputSchema: OptimizeCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
