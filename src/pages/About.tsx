import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { PageHeader, SectionIndex, TextLink } from "@/components/editorial";

const sections = [
  {
    label: "Vision",
    text: "To build a future where intelligent systems augment high-stakes human decisions, making accurate, timely, and equitable outcomes accessible across diverse and resource-constrained environments, not only where the compute budget is generous.",
  },
  {
    label: "Mission",
    text: "To design and deploy reliable, efficient, and evidence-grounded AI systems, bridging the gap between research prototypes and real-world impact in any domain where trust, efficiency, and accountability are non-negotiable.",
  },
  {
    label: "Research philosophy",
    text: "We approach applied AI as a systems problem, not a leaderboard. Our work emphasizes reproducibility, robustness, and real-world constraints: subject-disjoint evaluation, external validation, and honest statistics, combined with deployment realities such as parameter budgets, interpretability, and continuous adaptation.",
  },
  {
    label: "Our story",
    text: "NIMISHES Lab was founded in 2026 as an independent research initiative focused on rethinking how AI systems are built and deployed under real constraints. Motivated by the gap between benchmark results and working systems, the lab emphasizes practical, scalable solutions over purely theoretical advances. Starting as a small initiative, we aim to grow into a collaborative research hub tackling problems where model efficiency, interpretability, and honest evaluation actually decide whether a system is usable.",
  },
];

const About = () => (
  <Layout>
    <PageHeader
      label="About"
      title={
        <>
          About <em className="font-light italic">the lab</em>
        </>
      }
      intro="An independent AI and machine learning research lab building efficient, explainable systems for high-stakes decisions."
    />

    {/* Motto */}
    <section className="shell mt-16 lg:mt-24">
      <Reveal className="grid gap-x-8 gap-y-6 border-t border-foreground pt-6 lg:grid-cols-12">
        <SectionIndex as="h2" index="01" label="Our motto" className="lg:col-span-3 lg:pt-3" />
        <div className="lg:col-span-8">
          <p className="font-display text-[clamp(2.4rem,5vw,4rem)] font-light italic leading-[1.02] tracking-[-0.02em]">
            Quick to see, slow to trust.
          </p>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            We want our models to be fast and light enough to run where computing resources are limited. But a good
            result is only a starting point for us, and we trust it after we have checked it carefully on new data and
            under honest evaluation.
          </p>
        </div>
      </Reveal>
    </section>

    {/* Vision, mission, philosophy, story */}
    <section className="shell mt-20 lg:mt-28">
      <div className="divide-y border-y">
        {sections.map((s, i) => (
          <Reveal key={s.label} className="grid gap-x-8 gap-y-4 py-10 lg:grid-cols-12 lg:py-12">
            <SectionIndex
              as="h2"
              index={String(i + 2).padStart(2, "0")}
              label={s.label}
              className="lg:col-span-3 lg:pt-2"
            />
            <p className="text-pretty font-display text-xl leading-[1.5] sm:text-[1.6rem] sm:leading-[1.45] lg:col-span-8">
              {s.text}
            </p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 grid lg:grid-cols-12 lg:gap-x-8">
        <div className="flex flex-wrap gap-x-8 gap-y-4 lg:col-span-9 lg:col-start-4">
          <TextLink to="/research">Research areas</TextLink>
          <TextLink to="/people">People</TextLink>
          <TextLink to="/join">Join the lab</TextLink>
        </div>
      </Reveal>
    </section>
  </Layout>
);

export default About;
