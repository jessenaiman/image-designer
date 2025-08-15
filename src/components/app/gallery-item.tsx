
'use client';

import Image from 'next/image';
import { DownloadCloud, Eye, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { GeneratedImage } from '@/lib/types';
import { TableCell, TableRow } from '@/components/ui/table';
import { imageDimensions } from '@/lib/types';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type GalleryItemProps = {
  image: GeneratedImage;
  onViewImage: () => void;
  onDeleteImage: (id: string) => void;
};

export function GalleryItem({ image, onViewImage, onDeleteImage }: GalleryItemProps) {
  const { toast } = useToast();

  const handleDownload = async () => {
    try {
      const isDataUrl = image.url.startsWith('data:');
      let imageUrlToDownload = image.url;

      if (!isDataUrl) {
        // Use a backend proxy for downloads if CORS is an issue.
        // For simplicity here, we fetch directly, which works for pollinations.ai
        const response = await fetch(image.url);
        if (!response.ok) throw new Error('Network response was not ok.');
        const blob = await response.blob();
        imageUrlToDownload = window.URL.createObjectURL(blob);
      }
      
      const a = document.createElement('a');
      a.href = imageUrlToDownload;
      a.download = `ai-visionary-${image.id}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      if (!isDataUrl) {
         window.URL.revokeObjectURL(imageUrlToDownload);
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
        <div className="relative h-16 w-16 overflow-hidden rounded-md border cursor-pointer" onClick={onViewImage}>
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
      <TableCell className="font-medium max-w-xs truncate">{image.prompt}</TableCell>
      <TableCell className="hidden md:table-cell">{sizeDetails ? sizeDetails.name : image.size}</TableCell>
      <TableCell className="text-right space-x-2">
        <Button variant="outline" size="sm" onClick={onViewImage}>
          <Eye className="mr-2 h-4 w-4" />
          View
        </Button>
        <Button variant="outline" size="sm" onClick={handleDownload}>
          <DownloadCloud className="mr-2 h-4 w-4" />
          <span className="hidden sm:inline">Download</span>
        </Button>
         <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700 hover:bg-red-100">
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Image</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this image? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => onDeleteImage(image.id)}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </TableCell>
    </TableRow>
  );
}
