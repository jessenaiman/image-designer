
import { z } from 'zod';

export type ImageSize = '1024x1024' | '1024x1792' | '1792x1024';

export const imageDimensions: { 
  [key in ImageSize]: { 
    width: number; 
    height: number; 
    name: string;
    description: string;
    examplePrompt: string;
  } 
} = {
  '1024x1024': { 
    width: 1024, 
    height: 1024, 
    name: 'Square (1:1)',
    description: 'The square format is versatile and well-balanced. It\'s ideal for profile pictures, social media posts (like Instagram), and logos. It ensures your subject is the center of attention without any cropping issues on most platforms.',
    examplePrompt: 'A majestic lion face, detailed, portrait'
  },
  '1024x1792': { 
    width: 1024, 
    height: 1792, 
    name: 'Portrait (9:16)',
    description: 'The portrait orientation is perfect for full-body shots, character designs, and mobile-first content like stories or pins. It provides ample vertical space to showcase details from top to bottom, drawing the viewer\'s eye upward.',
    examplePrompt: 'A futuristic cityscape at night, neon lights, flying cars'
  },
  '1792x1024': { 
    width: 1792, 
    height: 1024, 
    name: 'Banner (16:9)',
    description: 'The banner or landscape format is the standard for widescreen displays, hero images on websites, and video thumbnails. It creates a cinematic feel and is excellent for capturing wide scenes, landscapes, and group shots.',
    examplePrompt: 'An epic fantasy battle with dragons and knights'
  },
};

export const examplePrompts = [
    "A cinematic shot of a raccoon in a library, wearing a monocle, style of Wes Anderson...",
    "A synthwave-style illustration of a sports car driving into a sunset.",
    "A photorealistic image of a cat wearing a tiny wizard hat, studying a glowing crystal ball.",
    "An oil painting of a bouquet of impossible flowers in a vase.",
    "A vibrant, detailed illustration of a bustling cyberpunk market street at night.",
    "A logo for a coffee shop named 'The Alchemist's Brew', featuring a crescent moon and a coffee cup.",
    "A beautiful watercolor painting of a serene Japanese garden with a koi pond.",
];

export type GenerationEngine = 'pollinations' | 'genkit';

export const generationEngines: {
  [key in GenerationEngine]: {
    name: string;
    description: string;
  }
} = {
  'pollinations': {
    name: 'Pollinations.ai',
    description: 'A fast and free-to-use image generation service.'
  },
  'genkit': {
    name: 'Genkit (Gemini)',
    description: 'Powered by Google\'s Gemini model for advanced results.'
  }
};

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  size: ImageSize;
  engine: GenerationEngine;
}

// Schemas for generate-image flow
export const GenerateImageInputSchema = z.object({
  prompt: z.string().describe('The text prompt to generate an image from.'),
  size: z.enum(Object.keys(imageDimensions) as [keyof typeof imageDimensions, ...(keyof typeof imageDimensions)[]]),
  engine: z.enum(Object.keys(generationEngines) as [keyof typeof generationEngines, ...(keyof typeof generationEngines)[]]),
});
export type GenerateImageInput = z.infer<typeof GenerateImageInputSchema>;

export const GenerateImageOutputSchema = z.object({
  url: z.string().describe("The data URI or a public URL of the generated image."),
});
export type GenerateImageOutput = z.infer<typeof GenerateImageOutputSchema>;


// Schemas for improve-prompt flow
export const ImprovePromptInputSchema = z.object({
  prompt: z.string().describe('The original text prompt provided by the user.'),
});
export type ImprovePromptInput = z.infer<typeof ImprovePromptInputSchema>;

export const ImprovePromptOutputSchema = z.object({
  improvedPrompt: z.string().describe('The AI-improved version of the user prompt.'),
});
export type ImprovePromptOutput = z.infer<typeof ImprovePromptOutputSchema>;
