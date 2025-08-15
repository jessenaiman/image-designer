
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { GalleryItem } from '@/components/app/gallery-item';
import type { GeneratedImage } from '@/lib/types';
import { Trash2, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableHead, TableHeader, TableRow, TableCell } from '@/components/ui/table';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type ImageTableProps = {
  images: GeneratedImage[];
  onClearGallery: () => void;
  onDeleteImage: (id: string) => void;
};

export function ImageTable({ images, onClearGallery, onDeleteImage }: ImageTableProps) {
  const [imageToView, setImageToView] = useState<GeneratedImage | null>(null);

  return (
    <>
      <Card className="w-full shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Your Creations</CardTitle>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm">
                <Trash2 className="mr-2 h-4 w-4" />
                Clear Gallery
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete all your generated images from this session.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={onClearGallery}>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Preview</TableHead>
                <TableHead>Prompt</TableHead>
                <TableHead className="hidden md:table-cell w-[150px]">Size</TableHead>
                <TableHead className="text-right w-[220px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {images.length > 0 ? (
                images.map(image => (
                  <GalleryItem 
                    key={image.id} 
                    image={image} 
                    onViewImage={() => setImageToView(image)}
                    onDeleteImage={onDeleteImage}
                  />
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No images generated yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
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
