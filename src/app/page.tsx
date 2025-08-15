
'use client';

import { useState, useEffect } from 'react';
import type { GeneratedImage } from '@/lib/types';
import { PromptForm } from '@/components/app/prompt-form';
import { ImageTable } from '@/components/app/image-table';
import { CreativeLoader } from '@/components/app/creative-loader';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Images } from 'lucide-react';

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
  
  // Persist images to localStorage whenever they change
  useEffect(() => {
    if (isMounted) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem('generatedImages', JSON.stringify(images));
        }
      } catch (error) {
        console.error('Failed to save images to localStorage', error);
      }
    }
  }, [images, isMounted]);

  const handleImageGenerated = (image: GeneratedImage) => {
    setImages(prevImages => [image, ...prevImages]);
    setIsGenerating(false);
  };

  const handleClearGallery = () => {
    setImages([]);
  };

  const handleDeleteImage = (id: string) => {
    setImages(prevImages => prevImages.filter(image => image.id !== id));
  }

  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center px-4 py-8 md:py-12">
      <header className="flex w-full flex-col items-center text-center mb-8 md:mb-12 relative">
        <Icons.logo className="h-16 w-16 mb-4 text-primary" />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          AI Visionary Studio
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Transform your ideas into stunning visuals with the power of AI.
        </p>
        <div className="absolute top-0 right-0">
          <Button asChild variant="outline">
            <Link href="/gallery">
              <Images className="mr-2 h-4 w-4" /> View Gallery
            </Link>
          </Button>
        </div>
      </header>

      <div className="w-full max-w-2xl mb-8 md:mb-12">
        <PromptForm onImageGenerated={handleImageGenerated} setGenerating={setIsGenerating} />
      </div>

      <div className="w-full flex-grow">
        {isGenerating ? (
          <CreativeLoader />
        ) : isMounted && images.length > 0 ? (
          <ImageTable images={images} onClearGallery={handleClearGallery} onDeleteImage={handleDeleteImage} />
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
