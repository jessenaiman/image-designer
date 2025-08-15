'use client';

import Image from 'next/image';
import { DownloadCloud } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { GeneratedImage } from '@/lib/types';
import { TableCell, TableRow } from '@/components/ui/table';
import { imageDimensions } from '@/lib/types';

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
        // If it's a regular URL, we need to proxy the download to avoid CORS issues if the server doesn't allow direct downloads.
        // For this example, we assume we can fetch it, but in a real-world scenario, a backend endpoint might be needed.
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
  
  const sizeDetails = imageDimensions[image.size];

  return (
    <TableRow>
      <TableCell>
        <div className="relative h-16 w-16 overflow-hidden rounded-md border">
            <Image
                src={image.url}
                alt={image.prompt}
                fill
                sizes="10vw"
                className="object-cover"
                data-ai-hint="creative image"
            />
        </div>
      </TableCell>
      <TableCell className="font-medium">{image.prompt}</TableCell>
      <TableCell className="hidden md:table-cell">{sizeDetails ? sizeDetails.name : image.size}</TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="sm" onClick={handleDownload}>
          <DownloadCloud className="mr-2 h-4 w-4" />
          Download
        </Button>
      </TableCell>
    </TableRow>
  );
}
