import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const limits = [
  {
    title: "Cause and effect",
    description:
      "In patient records, large doses follow large meals, so a model can learn that insulin raises glucose. Finding the true effect takes causal reasoning and physiology.",
  },
  {
    title: "Proof of safety",
    description:
      "Insulin keeps acting for hours after a pump stops. A controller needs limits it cannot cross, even when a sensor fails or a meal goes unannounced.",
  },
  {
    title: "Responsibility",
    description:
      "A language model can explain any dose, but it cannot be responsible for one. People run the trials, find what went wrong, and stand behind the result.",
  },
];

export function BeyondAiCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>What AI Cannot Replace</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 text-sm leading-relaxed text-[var(--muted)]">
        <p className="sm:text-[0.9375rem]">
          AI is our tool, and it keeps getting better at writing code and fitting models. Treating people with diabetes also takes three things it cannot supply on its own.
        </p>
        <div className="grid gap-x-6 gap-y-5 sm:grid-cols-3 min-[56rem]:grid-cols-1 min-[64rem]:grid-cols-3">
          {limits.map((limit) => (
            <div key={limit.title} className="space-y-2 sm:row-span-2 sm:grid sm:grid-rows-subgrid sm:gap-y-2 sm:space-y-0">
              <h3 className="text-base font-semibold leading-snug text-[var(--muted-strong)]">{limit.title}</h3>
              <p>{limit.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
