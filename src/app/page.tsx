
'use client';

import { useState, useEffect } from 'react';
import type { GeneratedImage } from '@/lib/types';
import { PromptForm } from '@/components/app/prompt-form';
import { ImageGallery } from '@/components/app/image-gallery';
import { CreativeLoader } from '@/components/app/creative-loader';
import { Icons } from '@/components/icons';

export default function Home() {
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    try {
      const storedImages = localStorage.getItem('generatedImages');
      if (storedImages) {
        setImages(JSON.parse(storedImages));
      }
    } catch (error) {
      console.error('Failed to load images from localStorage', error);
    }
    setIsMounted(true);
  }, []);

  const handleImageGenerated = (image: GeneratedImage) => {
    setImages(prevImages => {
      const newImages = [image, ...prevImages];
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem('generatedImages', JSON.stringify(newImages));
        }
      } catch (error) {
        console.error('Failed to save images to localStorage', error);
      }
      return newImages;
    });
    setIsGenerating(false);
  };

  const handleClearGallery = () => {
    setImages([]);
    try {
       if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem('generatedImages');
      }
    } catch (error) {
      console.error('Failed to clear images from localStorage', error);
    }
  };

  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center px-4 py-8 md:py-12">
      <header className="flex flex-col items-center text-center mb-8 md:mb-12">
        <Icons.logo className="h-16 w-16 mb-4 text-primary" />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          AI Visionary Studio
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Transform your ideas into stunning visuals with the power of AI.
        </p>
      </header>

      <div className="w-full max-w-2xl mb-8 md:mb-12">
        <PromptForm onImageGenerated={handleImageGenerated} setGenerating={setIsGenerating} />
      </div>

      <div className="w-full flex-grow">
        {isGenerating ? (
          <CreativeLoader />
        ) : isMounted && images.length > 0 ? (
          <ImageGallery images={images} onClearGallery={handleClearGallery} />
        ) : (
          isMounted && (
            <div className="text-center text-muted-foreground pt-16">
              <p>Your generated images will appear here.</p>
              <p>Let's create something amazing!</p>
            </div>
          )
        )}
      </div>
    </main>
  );
}
