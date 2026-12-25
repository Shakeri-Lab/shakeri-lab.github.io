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
          We are recruiting PhD students and postdocs with machine learning and control backgrounds who are excited to bridge hard mathematics with applied clinical impact.
        </p>
        <div className="space-y-2">
          <p><strong>The Architect</strong>: adapts Transformers, Attention, and LLM ideas to time-series and understands why they work.</p>
          <p><strong>The Theorist</strong>: brings dynamical systems, control, or operator theory to clinical data.</p>
          <p><strong>The Modeler</strong>: uses generative AI and simulation to build digital twins of complex, interdependent physiology that inform diabetes care.</p>
        </div>
        <p>
          If you want to pair rigorous theory with real-world deployment, we&apos;d love to hear from you.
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
