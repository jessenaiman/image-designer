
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

    const { media } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: input.prompt,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
        // Using fixed dimensions as aspectRatio is not fully supported
        // and can lead to unexpected image sizes.
        // aspectRatio: `${width}:${height}`
      },
    });

    if (!media.url) {
        throw new Error('Image generation failed to return a data URL.');
    }

    return {
      url: media.url,
    };
  }
);
