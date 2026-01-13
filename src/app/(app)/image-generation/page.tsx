'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateImageFromPrompt } from '@/ai/flows/generate-image-from-prompt';
import { Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  prompt: z.string().min(10, { message: 'Please enter a prompt of at least 10 characters.' }),
});

export default function ImageGenerationPage() {
  const { toast } = useToast();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setImageUrl(null);
    try {
      const { imageUrl } = await generateImageFromPrompt({ prompt: values.prompt });
      setImageUrl(imageUrl);
    } catch (error) {
      console.error('Image Generation Error:', error);
      toast({
        variant: 'destructive',
        title: 'Image Generation Failed',
        description: 'There was a problem generating your image. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto max-w-3xl">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold">Image Generation</h1>
        <p className="text-muted-foreground">Describe the image you want to create.</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., A futuristic city skyline at sunset, with flying cars and holographic billboards, in a synthwave style."
                        className="min-h-[100px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Generating...' : 'Generate Image'}
                {!isLoading && <Wand2 className="ml-2 h-4 w-4" />}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isLoading || imageUrl) && (
        <div className="mt-8">
          <h2 className="mb-4 text-center font-headline text-2xl">Result</h2>
          <Card>
            <CardContent className="p-4">
              <div className="aspect-square w-full">
                {isLoading && (
                  <Skeleton className="h-full w-full rounded-md" />
                )}
                {imageUrl && (
                  <Image
                    src={imageUrl}
                    alt={form.getValues('prompt')}
                    width={512}
                    height={512}
                    className="h-full w-full rounded-md object-contain"
                  />
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
