import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Evergreen descriptions of the lab's research, ordered from theory to clinic.
// Papers, talks, and grants belong in src/data/news.ts, not here.
const projects = [
  {
    title: "Deep Learning & Foundation Models for Time-Series",
    description: (
      <>
        We study why deep sequence models succeed or fail on continuous physiological signals, and we use that theory to adapt Transformers, foundation models, and ideas from natural language processing to glucose and insulin data. We tackle challenges like Driver-Blindness in glucose forecasting and build architectures that robustly fuse multimodal inputs without sacrificing interpretability.
      </>
    ),
  },
  {
    title: "Learning-Based Control & The Artificial Pancreas",
    description: (
      <>
        Within the Center for Diabetes Technology, we move beyond PID toward personalized, adaptive closed-loop control&#8288;&mdash;including Model Predictive Control, Active Learning, and safety-critical Reinforcement Learning&#8288;&mdash;that safely navigates nonlinear, time-varying metabolic dynamics in real time.
      </>
    ),
  },
  {
    title: "Operator-Theoretic Machine Learning",
    description: (
      <>
        Leveraging Koopman operator theory and spectral methods, we build globally linear representations of nonlinear dynamics to secure the guarantees and computational tractability needed for safety-critical medical devices and high-stakes decision systems.
      </>
    ),
  },
  {
    title: "Generative Modeling & Complex Systems",
    description: (
      <>
        Using techniques such as stochastic flow matching, non-Markovian processes, and diffusion models, we model complex, interdependent physiology&#8288;&mdash;creating digital twins of people with diabetes for in silico trials and for stress-testing treatment policies before they reach the clinic.
      </>
    ),
  },
  {
    title: "Clinical Research & Translation",
    description: (
      <>
        Our algorithms are built to leave the lab. Working with clinicians at the Center for Diabetes Technology, we take them into clinical studies of automated insulin delivery, study how continuous ketone monitoring can make insulin pumps safer, and develop tools for detecting diabetes earlier from continuous glucose monitoring (CGM). What we learn in the clinic comes back to the whiteboard.
      </>
    ),
  },
];

export function ProjectsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Research Areas</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {projects.map((project) => (
          <div key={project.title} className="space-y-2 sm:row-span-2 sm:grid sm:grid-rows-subgrid sm:gap-y-2 sm:space-y-0 sm:[&:last-child:nth-child(odd)]:col-span-2">
            <h3 className="self-end font-semibold leading-snug text-[var(--muted-strong)]">{project.title}</h3>
            <p className="text-sm leading-relaxed text-[var(--muted)]">{project.description}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
