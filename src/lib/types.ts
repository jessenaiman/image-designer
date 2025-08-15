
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

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  size: ImageSize;
}

// Schemas for generate-image flow
export const GenerateImageInputSchema = z.object({
  prompt: z.string().describe('The text prompt to generate an image from.'),
  size: z.enum(Object.keys(imageDimensions) as [keyof typeof imageDimensions, ...(keyof typeof imageDimensions)[]]),
});
export type GenerateImageInput = z.infer<typeof GenerateImageInputSchema>;

export const GenerateImageOutputSchema = z.object({
  url: z.string().describe("The data URI of the generated image. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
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
