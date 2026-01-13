import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const policies = [
  {
    title: "Information We Collect",
    content: "We collect your email and password for authentication. We also log usage data, device information, and content you generate (prompts and images) to improve our service."
  },
  {
    title: "How We Use Your Data",
    content: "Your data is used exclusively to provide and enhance the NexZen service. This includes personalizing your experience, providing support, and analyzing usage patterns to make improvements."
  },
  {
    title: "Data Security",
    content: "We take your privacy seriously. All sensitive data, like your password, is encrypted. We implement industry-standard security measures to protect your information."
  },
  {
    title: "Third-Party Services",
    content: "NexZen is built using third-party services, including Supabase for authentication and database management, and the OpenAI API (or similar) for AI functionalities. These services have their own privacy policies."
  },
  {
    title: "Data Sharing & Selling",
    content: "We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. Your privacy is paramount."
  },
  {
    title: "Cookies",
    content: "We use cookies solely for session management to keep you logged in. We do not use cookies for tracking or advertising purposes."
  },
  {
    title: "Age Restriction",
    content: "NexZen is not intended for use by individuals under the age of 13. We do not knowingly collect information from children under 13."
  }
];

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold">Privacy Policy</h1>
        <p className="text-muted-foreground">Your privacy is important to us.</p>
      </div>

      {policies.map(policy => (
        <Card key={policy.title}>
          <CardHeader>
            <CardTitle className="font-headline text-xl">{policy.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{policy.content}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
