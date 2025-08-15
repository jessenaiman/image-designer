
'use server';

/**
 * @fileOverview This file defines a Genkit flow that improves a user-provided prompt using AI.
 *
 * @exports improvePrompt - An async function that takes a user prompt and returns an improved prompt.
 */

import {ai} from '@/ai/genkit';
import type { ImprovePromptInput, ImprovePromptOutput } from '@/lib/types';
import { ImprovePromptInputSchema, ImprovePromptOutputSchema } from '@/lib/types';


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

  Improved Prompt:`,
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
