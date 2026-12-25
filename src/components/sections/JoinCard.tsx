import Link from "next/link";
import { Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function JoinCard() {
  return (
    <Card className="border-[var(--link)] bg-[var(--surface-elevated)]">
      <CardHeader>
        <CardTitle className="text-base">Join Our Team</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-[var(--muted)]">
        <p className="text-base font-medium leading-snug text-[var(--muted-strong)]">
          Prove it on a whiteboard. Test it in a clinical trial.
        </p>
        <p>
          We want outstanding PhD students and postdocs in machine learning and control. We work with the UVA Center for Diabetes Technology, one of the few places in the world where neural networks have controlled insulin delivery in people.
        </p>
        <p>Which of these problems is yours?</p>
        <div className="space-y-2">
          <p><strong>The Architect</strong>: Why do Transformers overlook insulin when they forecast glucose, and how do we fix it?</p>
          <p><strong>The Theorist</strong>: How do you guarantee safety when insulin acts for hours and the body changes every day?</p>
          <p><strong>The Modeler</strong>: Can a digital twin tell us what a different dose would have done?</p>
        </div>
        <p>
          Our work appears in venues from ICML and IEEE CDC to <em>npj Digital Medicine</em>.
        </p>
        <p>
          We welcome applicants from around the world. Send your CV and a few lines about the problem you want to solve.
        </p>
        <Link
          href="mailto:hs9hd@virginia.edu"
          className="flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-[var(--link)] px-4 font-semibold text-[var(--on-link)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-elevated)]"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          hs9hd@virginia.edu
        </Link>
      </CardContent>
    </Card>
  );
}
