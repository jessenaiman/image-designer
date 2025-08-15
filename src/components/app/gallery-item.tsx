'use client';

import Image from 'next/image';
import { DownloadCloud } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { GeneratedImage } from '@/lib/types';
import { imageDimensions } from '@/lib/types';
import { cn } from '@/lib/utils';

type GalleryItemProps = {
  image: GeneratedImage;
};

export function GalleryItem({ image }: GalleryItemProps) {
  const { toast } = useToast();

  const handleDownload = async () => {
    try {
      const isDataUrl = image.url.startsWith('data:');
      
      let imageUrl = image.url;

      if (!isDataUrl) {
        // If it's a regular URL, fetch as blob
        const response = await fetch(image.url);
        if (!response.ok) throw new Error('Network response was not ok.');
        const blob = await response.blob();
        imageUrl = window.URL.createObjectURL(blob);
      }
      
      const a = document.createElement('a');
      a.href = imageUrl;
      a.download = `ai-visionary-${image.id}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      if (!isDataUrl) {
         window.URL.revokeObjectURL(imageUrl);
      }

      toast({
        title: 'Download Started',
        description: 'Your image is being downloaded.',
      });
    } catch (error) {
      console.error('Download failed', error);
      toast({
        title: 'Download Failed',
        description: 'Could not download the image. Please try again.',
        variant: 'destructive',
      });
    }
  };
  
  const { width, height } = imageDimensions[image.size];

  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
      <CardContent className={cn('p-0 relative', `aspect-[${width}/${height}]`)}>
        <Image
          src={image.url}
          alt={image.prompt}
          fill
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
          data-ai-hint="abstract art"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </CardContent>
      <CardFooter className="p-4 flex-col items-start bg-card/80 backdrop-blur-sm">
        <p className="text-sm text-muted-foreground line-clamp-2">{image.prompt}</p>
        <Button variant="ghost" size="sm" className="mt-2 -ml-2" onClick={handleDownload}>
          <DownloadCloud className="mr-2 h-4 w-4" />
          Download
        </Button>
      </CardFooter>
    </Card>
  );
}
