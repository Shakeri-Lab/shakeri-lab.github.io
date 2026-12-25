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
        <p>
          We are looking for PhD students and postdocs in machine learning and control who want their mathematics to reach people with diabetes.
        </p>
        <div className="space-y-2">
          <p><strong>The Architect</strong>: You adapt Transformers and language-model ideas to glucose data and ask why they work.</p>
          <p><strong>The Theorist</strong>: You bring dynamical systems, control, or operator theory to insulin delivery that has to be safe.</p>
          <p><strong>The Modeler</strong>: You build digital twins with generative AI and simulation, so treatments can be tested before they reach the clinic.</p>
        </div>
        <p>
          We work with clinicians at the UVA Center for Diabetes Technology, so your ideas can go from a proof to a clinical study.
        </p>
        <p>
          Send your CV and a few lines about a problem you want to work on.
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
