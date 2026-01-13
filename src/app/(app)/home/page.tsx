import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Image as ImageIcon, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    title: 'AI Chat Assistant',
    description: 'Engage in intelligent conversations with our advanced AI. Get instant answers, generate ideas, and more.',
    icon: MessageSquare,
    image: PlaceHolderImages.find(img => img.id === 'feature-chat'),
  },
  {
    title: 'Image Generation',
    description: 'Bring your ideas to life. Describe an image, and our AI will generate a unique visual for you.',
    icon: ImageIcon,
    image: PlaceHolderImages.find(img => img.id === 'feature-image-gen'),
  },
  {
    title: 'Token System',
    description: 'Fair and transparent usage with our token-based system. Your key to unlocking AI capabilities.',
    icon: Zap,
    image: PlaceHolderImages.find(img => img.id === 'feature-tokens'),
  },
];

export default function HomePage() {
  return (
    <div className="container mx-auto">
      <section className="mb-12 text-center">
        <h1 className="mb-4 font-headline text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Welcome to <span className="text-primary">NexZen</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          The Way to Next Gen. Experience the future of artificial intelligence, right at your fingertips.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/chat">Start Chatting</Link>
        </Button>
      </section>

      <section>
        <h2 className="mb-8 text-center font-headline text-3xl font-bold">Features</h2>
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {features.map(feature => (
            <Card key={feature.title} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              {feature.image && (
                <div className="aspect-video w-full overflow-hidden">
                  <Image
                    src={feature.image.imageUrl}
                    alt={feature.description}
                    width={600}
                    height={400}
                    data-ai-hint={feature.image.imageHint}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-headline">
                  <feature.icon className="h-6 w-6 text-primary" />
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
