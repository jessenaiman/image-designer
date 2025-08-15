
'use server';

/**
 * @fileOverview A Genkit flow for generating images from a text prompt.
 *
 * - generateImage - A function that handles the image generation process.
 */

import {ai} from '@/ai/genkit';
import type { GenerateImageInput, GenerateImageOutput } from '@/lib/types';
import { GenerateImageInputSchema, GenerateImageOutputSchema, imageDimensions } from '@/lib/types';

export async function generateImage(input: GenerateImageInput): Promise<GenerateImageOutput> {
  return generateImageFlow(input);
}

const generateImageFlow = ai.defineFlow(
  {
    name: 'generateImageFlow',
    inputSchema: GenerateImageInputSchema,
    outputSchema: GenerateImageOutputSchema,
  },
  async (input) => {
    const { width, height } = imageDimensions[input.size];
    const encodedPrompt = encodeURIComponent(input.prompt);
    
    // Using Pollinations.ai API
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=42&nologo=true`;

    try {
        const response = await fetch(imageUrl);
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Pollinations API Error: ${errorText}`);
        }
        
        const imageBuffer = await response.arrayBuffer();
        const base64Image = Buffer.from(imageBuffer).toString('base64');
        
        // Determine mime type from response headers if possible, otherwise default.
        const contentType = response.headers.get('content-type') || 'image/jpeg';
        
        const dataUrl = `data:${contentType};base64,${base64Image}`;

        return {
            url: dataUrl,
        };
    } catch (error) {
        console.error('Error fetching from Pollinations.ai:', error);
        throw new Error('Failed to generate image using Pollinations.ai.');
    }
  }
);
