
'use client';

import { useState, useEffect } from 'react';
import type { GeneratedImage } from '@/lib/types';
import { ImageGallery } from '@/components/app/image-gallery';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Home } from 'lucide-react';

export default function GalleryPage() {
  const [images, setImages] = useState<GeneratedImage[]>([]);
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

  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center px-4 py-8 md:py-12">
      <header className="flex w-full flex-col items-center text-center mb-8 md:mb-12 relative">
        <Icons.logo className="h-16 w-16 mb-4 text-primary" />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Creations Gallery
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          A collection of your generated masterpieces.
        </p>
         <div className="absolute top-0 right-0">
          <Button asChild variant="outline">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" /> Back to Studio
            </Link>
          </Button>
        </div>
      </header>

      <div className="w-full flex-grow">
        {isMounted && images.length > 0 ? (
          <ImageGallery images={images} />
        ) : (
          isMounted && (
            <div className="text-center text-muted-foreground pt-16">
              <p>Your gallery is empty.</p>
              <p>Go back to the <Link href="/" className="text-primary underline">Studio</Link> to create some images!</p>
            </div>
          )
        )}
      </div>
    </main>
  );
}
