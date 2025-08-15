
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Wand2, Sparkles, Loader2, Info } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { getImprovedPrompt, generateImageAction } from '@/app/actions';
import type { GeneratedImage, ImageSize } from '@/lib/types';
import { imageDimensions } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  prompt: z.string().min(10, 'Please enter a more descriptive prompt (at least 10 characters).'),
  size: z.custom<ImageSize>(val => Object.keys(imageDimensions).includes(val as string), {
    message: 'Please select a valid image size.',
  }),
});

type PromptFormProps = {
  setGenerating: (generating: boolean) => void;
  onImageGenerated: (image: GeneratedImage) => void;
};

export function PromptForm({ setGenerating, onImageGenerated }: PromptFormProps) {
  const [isCopilotLoading, setIsCopilotLoading] = useState(false);
  const [suggestion, setSuggestion] = useState('');
  const [selectedSize, setSelectedSize] = useState<ImageSize>('1024x1024');

  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: '',
      size: '1024x1024',
    },
  });

  const handleCopilot = async () => {
    const prompt = form.getValues('prompt');
    if (!prompt) {
      toast({
        title: 'Uh oh!',
        description: 'Please enter a prompt before using the AI Co-pilot.',
        variant: 'destructive',
      });
      return;
    }

    setIsCopilotLoading(true);
    const result = await getImprovedPrompt(prompt);
    setIsCopilotLoading(false);

    if (result.success && result.improvedPrompt) {
      setSuggestion(result.improvedPrompt);
    } else {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
    }
  };
  
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setGenerating(true);
    
    const result = await generateImageAction(values);

    if (result.success && result.url) {
        const newImage: GeneratedImage = {
            id: new Date().toISOString(),
            prompt: values.prompt,
            size: values.size,
            url: result.url,
        };
        onImageGenerated(newImage);
        form.reset({ ...values, prompt: '' });
    } else {
        toast({
            title: 'Image Generation Failed',
            description: result.error || 'An unexpected error occurred.',
            variant: 'destructive',
        });
        setGenerating(false);
    }
  };

  const handleSizeChange = (value: string) => {
    const newSize = value as ImageSize;
    setSelectedSize(newSize);
    form.setValue('size', newSize, { shouldValidate: true });
  }

  const selectedDimension = imageDimensions[selectedSize];
  
  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="prompt"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Prompt</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="A cinematic shot of a raccoon in a library, wearing a monocle, style of Wes Anderson..."
                    className="min-h-[100px] resize-none text-base p-4 shadow-lg"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <FormField
                control={form.control}
                name="size"
                render={({ field }) => (
                  <FormItem className="md:col-span-1">
                    <Select onValueChange={handleSizeChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-12 shadow-md">
                          <SelectValue placeholder="Select image dimensions" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(imageDimensions).map(([key, { name }]) => (
                           <SelectItem key={key} value={key}>{name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            <div className="flex gap-4 md:col-span-2">
                <Button 
                    type="button" 
                    variant="secondary" 
                    className="w-full h-12 shadow-md flex-1 group" 
                    onClick={handleCopilot}
                    disabled={isCopilotLoading}
                >
                    {isCopilotLoading ? (
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                        <Sparkles className="mr-2 h-5 w-5 text-yellow-400 group-hover:scale-110 transition-transform" />
                    )}
                    AI Co-pilot
                </Button>
                <Button type="submit" className="w-full h-12 shadow-md flex-1 group" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                  )}
                  Generate
                </Button>
            </div>
          </div>
          {selectedDimension && (
            <Alert className="mt-4 shadow-md">
              <Info className="h-5 w-5" />
              <AlertTitle>{selectedDimension.name} - Use Cases</AlertTitle>
              <AlertDescription>
                <div className="flex flex-col md:flex-row gap-4 mt-2">
                  <div className="md:w-2/3">
                    <p className="text-sm">{selectedDimension.description}</p>
                  </div>
                  <div className="md:w-1/3">
                    <div className={cn("relative w-full overflow-hidden rounded-md border", `aspect-[${selectedDimension.width}/${selectedDimension.height}]`)}>
                      <Image 
                        src={`https://image.pollinations.ai/prompt/${encodeURIComponent(selectedDimension.examplePrompt)}?width=400&seed=42&nologo=true`} 
                        alt={`Example for ${selectedDimension.name}`}
                        fill
                        sizes="33vw"
                        data-ai-hint="illustration"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          )}
        </form>
      </Form>

      <Dialog open={!!suggestion} onOpenChange={() => setSuggestion('')}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Sparkles className="mr-2 h-5 w-5 text-yellow-400" />
              AI Co-pilot Suggestion
            </DialogTitle>
          </DialogHeader>
          <div className="my-4 p-4 bg-muted/50 rounded-lg border text-sm">
            {suggestion}
          </div>
          <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
            </DialogClose>
            <Button
              type="button"
              onClick={() => {
                form.setValue('prompt', suggestion, { shouldValidate: true });
                setSuggestion('');
              }}
            >
              Use this suggestion
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
