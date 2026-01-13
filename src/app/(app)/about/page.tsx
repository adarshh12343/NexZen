import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function AboutPage() {
  const founderImage = PlaceHolderImages.find(img => img.id === 'founder-portrait');
  
  return (
    <div className="container mx-auto max-w-3xl space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold">About NexZen</h1>
        <p className="text-muted-foreground">The story behind the next generation of AI.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">The Founder</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6 md:flex-row">
          {founderImage && (
             <div className="flex-shrink-0">
               <Image
                 src={founderImage.imageUrl}
                 alt="Adarsh Kumar Jha, Founder of NexZen"
                 width={150}
                 height={150}
                 data-ai-hint={founderImage.imageHint}
                 className="rounded-full border-4 border-primary/20"
               />
             </div>
          )}
          <div>
            <h3 className="text-xl font-semibold">Adarsh Kumar Jha</h3>
            <p className="mt-2 text-muted-foreground">
              A young visionary who built NexZen with self-belief, hard work, and an unwavering passion for future technology. Adarsh believes in democratizing access to powerful AI tools, empowering creativity and innovation for everyone.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">The NexZen Journey</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            NexZen began as a small experiment, born out of a curiosity to push the boundaries of what's possible with artificial intelligence. What started as a simple chat interface quickly evolved. Through relentless dedication, the project grew into a powerful AI tool incorporating advanced chat capabilities, AI-powered image generation, a fair token system, and a fully responsive design. Every line of code was written with the user in mind, focusing on a fast, clean, and premium experience. NexZen is more than just an app; it's a testament to the power of passion and perseverance in shaping the future of technology.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
