import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const terms = [
  {
    title: "Acceptance of Terms",
    content: "By creating an account and using NexZen, you agree to be bound by these Terms & Conditions. If you do not agree, you must not use the service."
  },
  {
    title: "Disclaimer of Liability",
    content: "NexZen provides AI-generated content. We are not responsible for any inaccurate, incorrect, or offensive outputs from the AI. Users should use the generated content at their own risk and discretion."
  },
  {
    title: "Account Suspension",
    content: "We reserve the right to suspend or terminate any account found to be abusing the service. This includes, but is not limited to, generating harmful content, attempting to exploit the system, or violating any terms."
  },
  {
    title: "Changes to Terms",
    content: "We may update these terms from time to time. Continued use of the service after changes constitutes acceptance of the new terms."
  }
];

export default function TermsAndConditionsPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold">Terms & Conditions</h1>
        <p className="text-muted-foreground">Please read our terms of service carefully.</p>
      </div>

      {terms.map(term => (
        <Card key={term.title}>
          <CardHeader>
            <CardTitle className="font-headline text-xl">{term.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{term.content}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
