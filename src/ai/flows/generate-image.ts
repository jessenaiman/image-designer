
'use server';

/**
 * @fileOverview A Genkit flow for generating images from a text prompt using different engines.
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

    if (input.engine === 'pollinations') {
        const encodedPrompt = encodeURIComponent(input.prompt);
        // Using Pollinations.ai API - returns a direct URL
        const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=42&nologo=true`;
        return { url: imageUrl };
    } else { // 'genkit' engine
        const { media } = await ai.generate({
            model: 'googleai/gemini-2.0-flash-preview-image-generation',
            prompt: input.prompt,
            config: {
                responseModalities: ['TEXT', 'IMAGE'],
                width,
                height,
            },
        });
        
        const generatedImage = media[0];
        if (!generatedImage || !generatedImage.url) {
            throw new Error('Genkit did not return an image.');
        }
        
        // Genkit returns a data URI
        return { url: generatedImage.url };
    }
  }
);
