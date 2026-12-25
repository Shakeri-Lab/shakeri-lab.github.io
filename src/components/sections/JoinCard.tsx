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
        <p>Choose your challenge:</p>
        <div className="space-y-2">
          <p><strong>The Architect</strong>: Build foundation models that learn how the human body responds to food, insulin, and exercise.</p>
          <p><strong>The Theorist</strong>: Prove when a learning algorithm can be trusted with a person&apos;s life.</p>
          <p><strong>The Modeler</strong>: Create digital twins of people with diabetes, so a new treatment meets the twin before the patient.</p>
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
