'use server';

import { improvePrompt } from '@/ai/flows/improve-prompt';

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
