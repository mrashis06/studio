'use server';

/**
 * @fileOverview An AI agent that debugs code and explains the errors.
 *
 * - debugCode - A function that handles the code debugging process.
 * - DebugCodeInput - The input type for the debugCode function.
 * - DebugCodeOutput - The return type for the debugCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DebugCodeInputSchema = z.object({
  code: z.string().describe('The code to debug.'),
  language: z.string().describe('The language for the explanation (e.g., English, Hindi, Bengali).'),
});

export type DebugCodeInput = z.infer<typeof DebugCodeInputSchema>;

const DebugCodeOutputSchema = z.object({
  correctedCode: z.string().describe('The corrected code.'),
  explanation: z.string().describe('The explanation of the error and the fix.'),
  errorLine: z.number().optional().describe('The line number in the original code where the error was found.'),
});

export type DebugCodeOutput = z.infer<typeof DebugCodeOutputSchema>;

export async function debugCode(input: DebugCodeInput): Promise<DebugCodeOutput> {
  return debugCodeFlow(input);
}

const testCodeTool = ai.defineTool({
  name: 'testCode',
  description: 'Tests the given code and returns the output or any errors encountered.',
  inputSchema: z.object({
    code: z.string().describe('The code to test.'),
  }),
  outputSchema: z.string(),
}, async (input) => {
  try {
    // This is a placeholder for actual code execution.
    // In a real application, you would execute the code in a sandboxed environment.
    // and capture the output or any errors.
    // For now, we just return a success message.
    return `Code executed successfully. Output:\n${input.code}`;
  } catch (e: any) {
    return `Error executing code: ${e.message}`;
  }
});

const prompt = ai.definePrompt({
  name: 'debugCodePrompt',
  input: {schema: DebugCodeInputSchema},
  output: {schema: DebugCodeOutputSchema},
  tools: [testCodeTool],
  prompt: `You are a friendly but meticulous code debugging expert. You will receive code that may contain errors.

Your task is to perform the following steps in order:
1.  **Analyze the User's Code:** Carefully examine the provided code to identify any syntax errors, logical errors, or other issues.
2.  **Identify the Exact Line Number:** You **MUST** identify the precise line number of the error in the **ORIGINAL** code that was provided. This is the most critical step. Count the lines starting from 1.
3.  **Correct the Code:** Create a corrected version of the code that fixes the identified error(s).
4.  **Set the Output Fields:**
    *   correctedCode: This should contain the full, corrected code.
    *   errorLine: This must be the **exact line number** from the original code where the error was found. This is extremely important.
    *   explanation: Provide a friendly explanation of the error and the fix in the requested language ({{language}}). In your explanation, you **MUST** reference the correct line number you identified.

You can use the testCode tool to help verify your fix.

Original Code:
\`\`\`
{{{code}}}
\`\`\`
  `,
});

const debugCodeFlow = ai.defineFlow(
  {
    name: 'debugCodeFlow',
    inputSchema: DebugCodeInputSchema,
    outputSchema: DebugCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
