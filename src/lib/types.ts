export type ImageSize = '1024x1024' | '1024x1792' | '1792x1024';

export const imageDimensions: { [key in ImageSize]: { width: number; height: number; name: string } } = {
  '1024x1024': { width: 1024, height: 1024, name: 'Square' },
  '1024x1792': { width: 1024, height: 1792, name: 'Portrait' },
  '1792x1024': { width: 1792, height: 1024, name: 'Banner' },
};

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  size: ImageSize;
}
