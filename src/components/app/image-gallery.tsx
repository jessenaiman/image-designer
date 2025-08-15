'use client';

import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { GalleryItem } from '@/components/app/gallery-item';
import type { GeneratedImage } from '@/lib/types';
import { Trash2 } from 'lucide-react';

type ImageGalleryProps = {
  images: GeneratedImage[];
  onClearGallery: () => void;
};

export function ImageGallery({ images, onClearGallery }: ImageGalleryProps) {
  const isMobile = useIsMobile();

  return (
    <section className="w-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Your Creations</h2>
        <Button variant="destructive" size="sm" onClick={onClearGallery}>
          <Trash2 className="mr-2 h-4 w-4" />
          Clear Gallery
        </Button>
      </div>

      {isMobile ? (
        <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
          <CarouselContent>
            {images.map(image => (
              <CarouselItem key={image.id} className="basis-4/5">
                <div className="p-1">
                  <GalleryItem image={image} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {images.map(image => (
            <GalleryItem key={image.id} image={image} />
          ))}
        </div>
      )}
    </section>
  );
}
