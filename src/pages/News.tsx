import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { PageHeader } from "@/components/editorial";
import { cn } from "@/lib/utils";

type NewsKind = "Acceptance" | "Submission" | "In Preparation" | "Milestone";

const kindColor: Record<NewsKind, string> = {
  Acceptance: "text-emerald-700 dark:text-emerald-400",
  Submission: "text-primary",
  "In Preparation": "text-amber-700 dark:text-amber-400",
  Milestone: "text-violet-700 dark:text-violet-300",
};

const updates: { date: string; kind: NewsKind; title: string; desc: string }[] = [
  {
    date: "December 2026",
    kind: "Acceptance",
    title: "“Coupled or Independent?” selected for oral presentation at the FABRIC Workshop, IEEE/CVF WACV 2027",
    desc: "Our study of fault coupling in agentic medical vision systems was selected for an oral presentation at the Workshop on Foundation AI for Biomedical Reasoning, Imaging, and Cognition (FABRIC) at IEEE/CVF WACV 2027.",
  },
  {
    date: "December 2026",
    kind: "Acceptance",
    title: "“When Is Accuracy Enough?” accepted at the Health Intelligence Workshop (W3PHIAI), AAAI 2027",
    desc: "Our work on choosing AI verifiers when their errors are correlated, which shows that accuracy is enough only when a verifier's answer replaces the initial prediction and not when disagreement triggers escalation to a clinician, was accepted at the 11th International Workshop on Health Intelligence (W3PHIAI) at AAAI 2027.",
  },
  {
    date: "December 2026",
    kind: "Acceptance",
    title: "NeuroState accepted at the NeuroAI Workshop, AAAI 2027",
    desc: "Our work on robustly attributing transitions between neural contexts when EEG and fMRI observations are delayed or unreliable was accepted at the 2nd International Workshop on Neuro for AI & AI for Neuro: Towards Multi-Modal Natural Intelligence at AAAI 2027.",
  },
  {
    date: "November 2026",
    kind: "Acceptance",
    title: "AquaProbe accepted at the MaCVi Workshop, IEEE/CVF WACV 2027",
    desc: "Our method for adapting frozen vision models to underwater images, which measures where the domain gap appears inside the encoder and allocates a fixed LoRA budget accordingly, was accepted at the 5th Workshop on Maritime Computer Vision (MaCVi) at IEEE/CVF WACV 2027.",
  },
  {
    date: "November 2026",
    kind: "Acceptance",
    title: "“Coupled or Independent?” accepted at the FABRIC Workshop, IEEE/CVF WACV 2027",
    desc: "Our study of agentic medical vision systems, which tests whether comparing a tool-using agent's tool outputs with its reasoning can catch a shared visual fault, was accepted at the Workshop on Foundation AI for Biomedical Reasoning, Imaging, and Cognition (FABRIC) at IEEE/CVF WACV 2027.",
  },
  {
    date: "April 2026",
    kind: "Milestone",
    title: "NIMISHES Lab Officially Launches",
    desc: "The lab begins operations as an independent AI and machine learning research initiative based in Bangladesh.",
  },
];

// Newest first; "November 2026" splits into month and year.
const byYear = updates.reduce<{ year: string; items: (typeof updates)[number][] }[]>((groups, u) => {
  const year = u.date.split(" ").pop() ?? "";
  const last = groups[groups.length - 1];
  if (last?.year === year) last.items.push(u);
  else groups.push({ year, items: [u] });
  return groups;
}, []);

const News = () => (
  <Layout>
    <PageHeader
      label="News"
      title={
        <>
          News <em className="font-light italic">&amp; updates</em>
        </>
      }
      intro="Latest developments from NIMISHES Lab."
    />

    <div className="shell mt-14 space-y-14 lg:mt-20 lg:space-y-16">
      {byYear.map(({ year, items }) => (
        <section key={year} aria-labelledby={`news-${year}`} className="grid gap-x-8 border-t border-foreground lg:grid-cols-12">
          <h2
            id={`news-${year}`}
            className="pt-5 font-display text-[2rem] font-normal leading-none tracking-[-0.015em] lining-nums lg:col-span-3 lg:pt-6"
          >
            {year}
          </h2>
          <ol className="divide-y lg:col-span-9">
            {items.map((u) => (
              <Reveal as="li" key={u.title} className="py-6 lg:py-7">
                <p className="flex gap-4">
                  <span className="eyebrow text-foreground">{u.date.split(" ")[0]}</span>
                  <span className={cn("eyebrow", kindColor[u.kind])}>{u.kind}</span>
                </p>
                <h3 className="mt-2.5 text-balance font-display text-xl font-normal leading-snug sm:text-[1.45rem] sm:leading-snug">
                  {u.title}
                </h3>
                <p className="mt-2 max-w-3xl text-pretty text-[15px] leading-relaxed text-muted-foreground">{u.desc}</p>
              </Reveal>
            ))}
          </ol>
        </section>
      ))}
    </div>
  </Layout>
);

export default News;
