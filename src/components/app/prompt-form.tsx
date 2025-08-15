
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Wand2, Sparkles, Loader2, Info, BrainCircuit, ChevronDown } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { getImprovedPrompt, generateImageAction } from '@/app/actions';
import type { GeneratedImage, ImageSize, GenerationEngine } from '@/lib/types';
import { imageDimensions, generationEngines, examplePrompts } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const formSchema = z.object({
  prompt: z.string().min(10, 'Please enter a more descriptive prompt (at least 10 characters).'),
  size: z.custom<ImageSize>(val => Object.keys(imageDimensions).includes(val as string), {
    message: 'Please select a valid image size.',
  }),
  engine: z.custom<GenerationEngine>(val => Object.keys(generationEngines).includes(val as string), {
    message: 'Please select a valid generation engine.',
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
      engine: 'pollinations',
    },
  });

  useEffect(() => {
    // Set a random prompt as the initial value of the form field
    const randomPrompt = examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
    form.setValue('prompt', randomPrompt);
  }, [form]);


  const handleCopilot = async () => {
    const prompt = form.getValues('prompt');
    if (!prompt) {
      toast({
        title: 'Prompt is empty',
        description: 'Please enter a prompt before using the AI Co-pilot to get a suggestion.',
        variant: 'destructive',
      });
      return;
    }

    setIsCopilotLoading(true);
    const result = await getImprovedPrompt({ prompt });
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
            engine: values.engine,
        };
        onImageGenerated(newImage);
        form.reset({ ...form.getValues(), prompt: '' });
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
  const isGenerating = form.formState.isSubmitting;
  
  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="prompt"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold text-lg">Enter Your Prompt</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="A cinematic shot of a raccoon in a library..."
                    className="min-h-[100px] resize-none text-base p-4 shadow-lg"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <FormField
                control={form.control}
                name="size"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Aspect Ratio</FormLabel>
                    <Select onValueChange={handleSizeChange} defaultValue={field.value} disabled={isGenerating}>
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
            <FormField
              control={form.control}
              name="engine"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Generation Engine</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isGenerating}>
                    <FormControl>
                      <SelectTrigger className="h-12 shadow-md">
                        <SelectValue placeholder="Select an engine" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.entries(generationEngines).map(([key, { name }]) => (
                          <SelectItem key={key} value={key}>
                            <div className="flex items-center gap-2">
                                <BrainCircuit className="h-4 w-4" />
                                <span>{name}</span>
                            </div>
                         </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
          </div>
          
          {selectedDimension && (
             <div className="flex flex-col gap-4 items-start">
                <div className="w-full">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>
                           <div className="flex items-center text-sm">
                               <Info className="h-4 w-4 mr-2" />
                               <span>{selectedDimension.name} - Use Cases</span>
                           </div>
                        </AccordionTrigger>
                        <AccordionContent className="text-sm text-muted-foreground pr-2">
                          {selectedDimension.description}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                </div>
                <div className="w-full flex items-center justify-center h-48 bg-muted/50 rounded-lg border border-dashed p-4">
                  <div 
                      className="relative w-full h-full"
                  >
                      <div 
                        className="relative mx-auto h-full overflow-hidden rounded-md border-2 border-dashed"
                        style={{ aspectRatio: `${selectedDimension.width}/${selectedDimension.height}`}}
                      >
                           <Image 
                              src={`https://image.pollinations.ai/prompt/${encodeURIComponent(selectedDimension.examplePrompt)}?width=400&seed=42&nologo=true`} 
                              alt={`Example for ${selectedDimension.name}`}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              data-ai-hint="illustration"
                              className="object-cover"
                          />
                      </div>
                  </div>
                </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <Button 
                  type="button" 
                  variant="secondary" 
                  className="w-full h-12 shadow-md flex-1 group" 
                  onClick={handleCopilot}
                  disabled={isCopilotLoading || isGenerating}
              >
                  {isCopilotLoading ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                      <Sparkles className="mr-2 h-5 w-5 text-yellow-400 group-hover:scale-110 transition-transform" />
                  )}
                  <span>Improve Prompt <span className="hidden sm:inline-block">(AI Co-pilot)</span></span>
              </Button>
              <Button type="submit" className="w-full h-12 shadow-md flex-1 group" disabled={isGenerating}>
                {isGenerating ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                )}
                Create Image
              </Button>
          </div>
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
