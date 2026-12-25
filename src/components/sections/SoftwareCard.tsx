import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const tools = [
  {
    title: "Blood Glucose Forecasting Benchmark",
    description:
      "Test a glucose forecaster on the decisions it has to support: warning of hypoglycemia in time, and predicting how glucose responds to insulin. Includes baseline models, evaluation code, and a paired simulator dataset.",
    citation: (
      <>
        Accompanies &ldquo;From Prediction to Practice: A Task-Aware Evaluation Framework for Blood Glucose Forecasting&rdquo; by Alireza Namazi and Heman Shakeri in the <em>Proceedings of Machine Learning for Health</em>.
      </>
    ),
    links: [
      { text: "Source code and data", url: "https://github.com/Shakeri-Lab/benchmark-ml4h2026" },
      { text: "Read the paper", url: "https://openreview.net/forum?id=FTwYL20mPf" },
    ],
  },
  {
    title: "Dengue Control Scheduler (Aedes Control)",
    description:
      "Explore how the timing of larvicide, adulticide, and breeding-site removal changes temperature-driven relative dengue transmission risk. The browser interface compares schedules you choose; the desktop application searches for treatment dates that reduce average risk.",
    citation: (
      <>
        Accompanies &ldquo;Optimal scheduling of dengue vector control&rdquo; by Aram Vajdi, Lee W. Cohnstaedt, Caterina M. Scoglio, and Heman Shakeri in the <em>Journal of Theoretical Biology</em>.
      </>
    ),
    links: [
      { text: "Open interactive scheduler", url: "https://shakeri-lab.github.io/dengue-control-scheduler/" },
      { text: "Source code and desktop app", url: "https://github.com/Shakeri-Lab/dengue-control-scheduler" },
      { text: "Read the paper", url: "https://doi.org/10.1016/j.jtbi.2026.112617" },
    ],
  },
];

export function SoftwareCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Research Software</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {tools.map((tool) => (
          <div key={tool.title} className="space-y-2 text-sm leading-relaxed text-[var(--muted)]">
            <h3 className="text-base font-semibold leading-snug text-[var(--muted-strong)]">{tool.title}</h3>
            <p>{tool.description}</p>
            <p>{tool.citation}</p>
            <div className="flex flex-wrap gap-x-4">
              {tool.links.map((link) => (
                <Link
                  key={link.url}
                  href={link.url}
                  className="inline-flex min-h-9 items-center rounded font-medium text-[var(--link)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.text} →
                </Link>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
