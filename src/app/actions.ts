'use server';

import { improvePrompt } from '@/ai/flows/improve-prompt';
import { generateImage } from '@/ai/flows/generate-image';
import { z } from 'zod';
import { GenerateImageInputSchema, type GenerateImageInput } from '@/lib/types';

export async function getImprovedPrompt(prompt: string) {
  if (!prompt) {
    return { success: false, error: 'Prompt cannot be empty.' };
  }
  
  try {
    const result = await improvePrompt({ prompt });
    return { success: true, improvedPrompt: result.improvedPrompt };
  } catch (error) {
    console.error('Error improving prompt:', error);
    return { success: false, error: 'Failed to get a suggestion from the AI co-pilot. Please try again.' };
  }
}

export async function generateImageAction(input: GenerateImageInput) {
    try {
        const parsedInput = GenerateImageInputSchema.parse(input);
        const result = await generateImage(parsedInput);
        return { success: true, url: result.url };
    } catch (error) {
        if (error instanceof z.ZodError) {
            console.error('Zod Error:', error.flatten());
            return { success: false, error: 'Invalid input for image generation.' };
        }
        console.error('Error generating image:', error);
        // Check for specific error messages if any
        const errorMessage = (error instanceof Error) ? error.message : 'An unexpected error occurred.';
        return { success: false, error: `Failed to generate image. ${errorMessage}` };
    }
}
