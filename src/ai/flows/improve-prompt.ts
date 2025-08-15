// This file holds the Genkit flow for improving a user's text prompt with AI assistance.

'use server';

/**
 * @fileOverview This file defines a Genkit flow that improves a user-provided prompt using AI.
 *
 * @exports improvePrompt - An async function that takes a user prompt and returns an improved prompt.
 * @exports ImprovePromptInput - The input type for the improvePrompt function.
 * @exports ImprovePromptOutput - The output type for the ImprovePrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImprovePromptInputSchema = z.object({
  prompt: z.string().describe('The original text prompt provided by the user.'),
});
export type ImprovePromptInput = z.infer<typeof ImprovePromptInputSchema>;

const ImprovePromptOutputSchema = z.object({
  improvedPrompt: z.string().describe('The AI-improved version of the user prompt.'),
});
export type ImprovePromptOutput = z.infer<typeof ImprovePromptOutputSchema>;

export async function improvePrompt(input: ImprovePromptInput): Promise<ImprovePromptOutput> {
  return improvePromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improvePromptPrompt',
  input: {schema: ImprovePromptInputSchema},
  output: {schema: ImprovePromptOutputSchema},
  prompt: `You are an AI assistant designed to improve user-provided text prompts for image generation.

  Your goal is to refine the prompt to be more descriptive, specific, and creative, ultimately leading to higher-quality and more visually interesting generated images.

  Take the following user prompt and generate an improved version:

  Original Prompt: {{{prompt}}}

  Improved Prompt:`, //Crucially, the LLM decides _when and if_ to use a tool based on the context of the prompt. Tools are _not_ simply pre-fetching data; they are part of the LLM's reasoning process. The LLM receives the _result_ of the tool call and can use that result to continue its response. This allows for dynamic, agentic behavior. Attempting to call functions in Handlebars helpers (e.g. `{{{await ...}}}`) is invalid. Use tools instead.
});

const improvePromptFlow = ai.defineFlow(
  {
    name: 'improvePromptFlow',
    inputSchema: ImprovePromptInputSchema,
    outputSchema: ImprovePromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
