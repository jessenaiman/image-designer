
'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { GeneratedImage } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { imageDimensions } from '@/lib/types';

type ImageGalleryProps = {
  images: GeneratedImage[];
};

export function ImageGallery({ images }: ImageGalleryProps) {
  const [imageToView, setImageToView] = useState<GeneratedImage | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map(image => {
          const dims = imageDimensions[image.size];
          return (
            <Card 
              key={image.id} 
              className="overflow-hidden cursor-pointer group"
              onClick={() => setImageToView(image)}
            >
              <CardContent className="p-0">
                <div 
                    className="relative w-full" 
                    style={{ aspectRatio: `${dims.width}/${dims.height}`}}
                >
                  <Image
                    src={image.url}
                    alt={image.prompt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                   <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                   <p className="absolute bottom-2 left-2 right-2 text-white text-xs p-2 bg-black/50 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 truncate">
                      {image.prompt}
                   </p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Dialog open={!!imageToView} onOpenChange={() => setImageToView(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Image Preview</DialogTitle>
          </DialogHeader>
          {imageToView && (
             <div className="relative mt-4" style={{aspectRatio: `${imageToView.size.split('x')[0]} / ${imageToView.size.split('x')[1]}`}}>
                <Image
                    src={imageToView.url}
                    alt={imageToView.prompt}
                    fill
                    sizes="90vw"
                    className="object-contain rounded-md"
                />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
