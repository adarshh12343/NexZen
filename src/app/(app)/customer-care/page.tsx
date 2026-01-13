import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail } from 'lucide-react';

export default function CustomerCarePage() {
  const supportEmail = 'nexzen.customercare@gmail.com';

  return (
    <div className="container mx-auto max-w-3xl">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold">Customer Care</h1>
        <p className="text-muted-foreground">We're here to help.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Contact Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-muted-foreground">
            If you have any questions, issues, or feedback, please don't hesitate to reach out to our support team. We'll get back to you as soon as possible.
          </p>
          <div className="flex items-center gap-3 rounded-lg bg-secondary p-4">
            <Mail className="h-5 w-5 text-primary" />
            <a href={`mailto:${supportEmail}`} className="font-medium text-primary hover:underline">
              {supportEmail}
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
