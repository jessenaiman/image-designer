'use client';

import { Button } from '@/components/ui/button';
import { GalleryItem } from '@/components/app/gallery-item';
import type { GeneratedImage } from '@/lib/types';
import { Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type ImageGalleryProps = {
  images: GeneratedImage[];
  onClearGallery: () => void;
};

export function ImageGallery({ images, onClearGallery }: ImageGalleryProps) {
  return (
    <Card className="w-full shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Your Creations</CardTitle>
        <Button variant="destructive" size="sm" onClick={onClearGallery}>
          <Trash2 className="mr-2 h-4 w-4" />
          Clear Gallery
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Preview</TableHead>
              <TableHead>Prompt</TableHead>
              <TableHead className="hidden md:table-cell w-[150px]">Size</TableHead>
              <TableHead className="text-right w-[140px]">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {images.length > 0 ? (
              images.map(image => (
                <GalleryItem key={image.id} image={image} />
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
  );
}
