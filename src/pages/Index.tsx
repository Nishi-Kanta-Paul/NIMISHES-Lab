import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Mic } from "lucide-react";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { ColumnHead, SectionHead, TextLink } from "@/components/editorial";
import AgentPipelineVisual from "@/components/AgentPipelineVisual";
import { cn } from "@/lib/utils";

/* ---------- Content ---------- */

const LAB_EMAIL = "nimisheslab72@gmail.com";
const PROJECT_PAGES = "https://nishi-kanta-paul.github.io/papers";

type PaperLink = { label: string; href: string };

type Paper = {
  venue: string;
  title: string;
  authors: string;
  /** File name in public/figures (full size) and public/figures/thumb (520 px wide). Omit when the paper has no figure. */
  figure?: string;
  /** Intrinsic size of the full-size figure, to reserve layout space. */
  size?: [number, number];
  alt?: string;
  links: PaperLink[];
  /** Selected for an oral presentation; shown as a highlighted badge next to the venue. */
  oral?: boolean;
};

const papers: Paper[] = [
  {
    venue: "IEEE/CVF WACV 2027 · FABRIC Workshop",
    oral: true,
    title: "Coupled or Independent? Fault Coupling in Agentic Medical Vision Systems",
    authors: "Nishi Kanta Paul, Md Shihabul Islam Shovo, Md Mostafijur Rahman, Jamil Fayyad",
    figure: "coupled",
    size: [2091, 1182],
    alt: "System diagram comparing full-image and crop-first retrieval in an agentic medical vision pipeline, with a disagreement check between tool and reasoning channels.",
    links: [
      { label: "Paper", href: "https://openaccess.thecvf.com/content/WACV2027W/FABRIC/papers/Paul_Coupled_or_Independent_Fault_Coupling_in_Agentic_Medical_Vision_Systems_WACVW_2027_paper.pdf" },
      { label: "Code", href: "https://github.com/Nishi-Kanta-Paul/Coupled-or-Independent" },
      { label: "Project page", href: `${PROJECT_PAGES}/coupled-or-independent/` },
    ],
  },
  {
    venue: "AAAI 2027 · W3PHIAI Workshop",
    title:
      "When Is Accuracy Enough? Verifiers as Replacements versus Verifiers as Tests under Correlated AI Experts",
    authors: "Md Shihabul Islam Shovo, Nishi Kanta Paul, Guanghui Wang",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2612.28564" },
      { label: "Code", href: "https://github.com/Shihabul-Shuvo/SDM" },
    ],
  },
  {
    venue: "AAAI 2027 · NeuroAI Workshop",
    title:
      "NeuroState: Robust Attribution of Neural Context Transitions under Delayed and Unreliable EEG–fMRI Observations",
    authors: "Md Shihabul Islam Shovo, Nishi Kanta Paul",
    figure: "neurostate",
    size: [2190, 685],
    alt: "Overview diagram of NeuroState: EEG and fMRI features feed a switching generative model, five local hypotheses are scored, and a robust rule returns a verdict and forecast weights.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2612.19896" },
      { label: "Code", href: "https://github.com/Shihabul-Shuvo/NeuroState" },
      { label: "Project page", href: `${PROJECT_PAGES}/neurostate/` },
    ],
  },
  {
    venue: "IEEE/CVF WACV 2027 · MaCVi Workshop",
    title: "AquaProbe: Efficient Adaptation of Frozen Vision Models for Underwater Images",
    authors: "Md Shihabul Islam Shovo, Nishi Kanta Paul, Trung Dong, Xiaomin Lin",
    figure: "aquaprobe",
    size: [1580, 781],
    alt: "Architecture diagram of AquaProbe: rank allocation, a frozen encoder with LoRA, a linear decoder, and conditioned routing.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2610.40900" },
      { label: "Code", href: "https://github.com/Shihabul-Shuvo/Aquaprobe" },
      { label: "Project page", href: `${PROJECT_PAGES}/aquaprobe/` },
    ],
  },
];

const ledger = [
  { value: "16", label: "Manuscripts", detail: "Across medical imaging, biosignals, and trustworthy AI." },
  {
    value: "7",
    label: "Accepted",
    detail: "AAAI 2027 and IEEE/CVF WACV 2027 workshops, IEEE BECITHCON 2026, and iCONEECT 2026.",
  },
  { value: "7", label: "Under review", detail: "BMC Bioinformatics, IPMI, MIDL, and IEEE ISBI 2027." },
  { value: "2", label: "In preparation", detail: "Target venues: MICCAI 2027 and IEEE Access." },
];

const researchAreas = [
  {
    title: "Agentic AI in the Medical Domain",
    desc: "Tool-using vision-language agents for clinical tasks, and whether their built-in checks catch the errors that matter.",
  },
  {
    title: "Foundation Model Adaptation & Distillation",
    desc: "LoRA adaptation of frozen encoders and privileged distillation into compact models that need only one modality at inference.",
  },
  {
    title: "Deep Learning Architectures",
    desc: "CNN-Transformer hybrids and multi-branch encoders, combined through attention, gating, and feature fusion.",
  },
  {
    title: "Efficient & Edge AI",
    desc: "Models built under hard parameter, latency, and FLOP budgets so they run on CPUs and edge hardware.",
  },
  {
    title: "Vision & Signal Intelligence",
    desc: "Chest X-ray, retinal, and underwater imaging, alongside EEG, fMRI, and wearable sensor signals.",
  },
  {
    title: "Explainable & Trustworthy AI",
    desc: "Attribution, attention analysis, and honest evaluation so predictions can be inspected and defended.",
  },
];

const principles = [
  {
    phrase: "Quick to see.",
    text: "We want our models to be fast and light enough to run where computing resources are limited, as in many hospitals in Bangladesh, so we design under hard parameter, latency, and FLOP budgets from the start.",
  },
  {
    phrase: "Slow to trust.",
    text: "A good result is only a starting point. We trust it after we have checked it carefully on new data and under honest evaluation: subject-disjoint splits, external validation, and honest statistics.",
  },
];

/** Newest first. The home page shows the latest four; the rest live on /news. */
const news = [
  {
    date: "Dec 2026",
    kind: "Accepted",
    text: "“Coupled or Independent?” selected for oral presentation at the FABRIC Workshop, IEEE/CVF WACV 2027",
  },
  {
    date: "Dec 2026",
    kind: "Accepted",
    text: "“When Is Accuracy Enough?” accepted at the Health Intelligence Workshop (W3PHIAI), AAAI 2027",
  },
  { date: "Dec 2026", kind: "Accepted", text: "NeuroState accepted at the NeuroAI Workshop, AAAI 2027" },
  { date: "Nov 2026", kind: "Accepted", text: "AquaProbe accepted at the MaCVi Workshop, IEEE/CVF WACV 2027" },
  { date: "Nov 2026", kind: "Accepted", text: "“Coupled or Independent?” accepted at the FABRIC Workshop, IEEE/CVF WACV 2027" },
  { date: "Apr 2026", kind: "Milestone", text: "NIMISHES Lab officially launches as an independent research initiative" },
];

/** Institutions of the lab's co-authors and mentors (see the People page). */
const network = [
  {
    country: "USA",
    institutions: [
      "Washington State University",
      "Texas Tech University",
      "University of South Florida",
      "Merit Network, University of Michigan",
    ],
  },
  { country: "Canada", institutions: ["Toronto Metropolitan University"] },
  { country: "Italy", institutions: ["University of Cassino and Southern Lazio"] },
  { country: "France", institutions: ["Université d'Évry – Paris-Saclay"] },
  { country: "Switzerland", institutions: ["HES-SO Valais-Wallis & University of Geneva"] },
  { country: "UAE", institutions: ["Khalifa University", "American University of Sharjah"] },
  { country: "Japan", institutions: ["University of Hyogo"] },
];

/* ---------- Building blocks ---------- */

const figureSrcSet = (file: string, width: number) =>
  `/figures/thumb/${file}.webp 520w, /figures/${file}.webp ${width}w`;

/* ---------- Page ---------- */

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="shell pt-12 sm:pt-20 lg:pt-24">
      <div className="grid gap-14 xl:grid-cols-12 xl:items-center xl:gap-10">
        <Reveal className="xl:col-span-6">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
            Independent AI &amp; ML research lab · Bangladesh · Est. 2026
          </p>
          <h1 className="mt-8 font-display text-[clamp(3.1rem,7.4vw,5.9rem)] font-normal leading-[0.95] tracking-[-0.03em]">
            <span className="sr-only">NIMISHES Lab: </span>
            Quick to see,
            <br />
            <em className="font-light italic">slow to trust.</em>
          </h1>
          {/* The lab's Bengali name, set large so it is noticed, with its meaning underneath. */}
          <div className="mt-8 max-w-xl border-l-2 border-primary pl-5">
            <p lang="bn" className="font-display text-[2.1rem] leading-tight text-foreground sm:text-[2.5rem]">
              নিমিশেষ
            </p>
            <p className="mt-2 text-pretty text-base leading-relaxed text-muted-foreground">
              Our name (nimishes) comes from the Bengali <span lang="bn" className="text-foreground">নিমিষ</span>,
              &ldquo;the blink of an eye&rdquo;.
            </p>
          </div>
          <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
            We develop efficient, explainable deep learning systems and agentic AI for medicine and other high-stakes
            decisions. Our long-term goal is to work with hospitals in Bangladesh, together with our collaborators
            abroad, on medical AI they can trust and afford.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link to="/publications" className="btn-ink">
              Read our papers <ArrowRight size={16} aria-hidden />
            </Link>
            <TextLink to="/research">Research areas</TextLink>
          </div>
        </Reveal>

        {/* Animated agent pipeline; it needs the width, so it only shows from xl up. */}
        <AgentPipelineVisual className="hidden xl:col-span-6 xl:block" />
      </div>

      {/* Ledger */}
      <Reveal className="mt-16 grid grid-cols-2 border-y lg:mt-24 lg:grid-cols-4">
        {ledger.map((s, i) => (
          <div
            key={s.label}
            className={cn(
              "py-7 pr-4 sm:pr-6",
              i % 2 === 1 && "border-l pl-4 sm:pl-6",
              i >= 2 && "border-t lg:border-t-0",
              i === 2 && "lg:border-l lg:pl-6",
            )}
          >
            <p className="font-display text-5xl font-light leading-none lining-nums tracking-tight sm:text-6xl">
              {s.value}
            </p>
            <p className="eyebrow mt-4 text-foreground">{s.label}</p>
            <p className="mt-1.5 max-w-[16rem] text-pretty text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
          </div>
        ))}
      </Reveal>
    </section>

    {/* 01 Research */}
    <section className="shell mt-24 lg:mt-32">
      <SectionHead
        index="01"
        label="Research"
        title="Research areas"
        intro="The core areas of machine learning we work in, from architecture design to evaluation methodology."
        action={<TextLink to="/research">Research overview</TextLink>}
      />
      <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {researchAreas.map((area, i) => (
          <Reveal key={area.title} delay={(i % 3) * 0.06} className="border-t pt-5">
            <p className="font-mono text-xs text-primary lining-nums">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 text-balance font-display text-[1.375rem] font-normal leading-snug">{area.title}</h3>
            <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted-foreground">{area.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>

    {/* 02 Publications */}
    <section className="shell mt-24 lg:mt-32">
      <SectionHead
        index="02"
        label="Publications"
        title="Selected papers"
        intro="Recently accepted work. Seven more manuscripts are under review at BMC Bioinformatics, IPMI, MIDL, and IEEE ISBI 2027."
        action={<TextLink to="/publications">All publications</TextLink>}
      />
      <ol className="mt-12 divide-y lg:mt-16">
        {papers.map((p) => (
          <Reveal as="li" key={p.title} className="grid gap-6 py-9 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-8 lg:py-11">
            {p.figure && p.size && (
            <a
              href={p.links[0].href}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              aria-hidden
              className="figure-plate group md:col-span-5 lg:col-span-4"
            >
              <div className="flex aspect-[2/1] items-center justify-center p-3">
                <img
                  src={`/figures/thumb/${p.figure}.webp`}
                  srcSet={figureSrcSet(p.figure, p.size[0])}
                  sizes="(min-width: 1024px) 340px, (min-width: 768px) 38vw, 92vw"
                  width={p.size[0]}
                  height={p.size[1]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="max-h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </a>
            )}
            <div className={cn("md:col-span-7 lg:col-span-7 lg:col-start-6", !p.figure && "md:col-start-6")}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="eyebrow">{p.venue}</p>
                {p.oral && (
                  <span
                    className="inline-flex items-center gap-1 align-middle font-mono text-[11px] font-semibold uppercase tracking-[0.1em] px-1.5 py-0.5 rounded-sm border bg-amber-500/10 text-amber-800 border-amber-600/40 dark:bg-amber-400/10 dark:text-amber-300 dark:border-amber-400/40"
                    title="Selected for an oral presentation"
                  >
                    <Mic size={11} aria-hidden />
                    Oral presentation
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-balance font-display text-xl font-normal leading-snug sm:text-[1.6rem] sm:leading-[1.25]">
                <a
                  href={p.links[0].href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  {p.title}
                </a>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.authors}</p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                {p.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium uppercase tracking-[0.1em] text-primary hover:underline hover:underline-offset-4"
                    >
                      {l.label}
                      <ArrowUpRight size={13} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>

    {/* 03 Approach */}
    <section className="mt-24 bg-band text-band-foreground lg:mt-32">
      <div className="shell py-20 lg:py-28">
        <Reveal className="grid gap-x-8 gap-y-4 lg:grid-cols-12">
          <p className="eyebrow text-band-muted lg:col-span-3 lg:pt-2">
            <span className="text-band-foreground">03</span>
            <span className="mx-2 opacity-40" aria-hidden>
              /
            </span>
            Approach
          </p>
          <h2 className="text-balance font-display text-[2rem] font-normal leading-[1.1] tracking-[-0.015em] sm:text-[2.5rem] lg:col-span-8">
            Our motto is also our method.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {principles.map((p, i) => (
            <Reveal
              key={p.phrase}
              delay={i * 0.1}
              className={cn(
                "lg:col-span-4",
                i === 0 ? "lg:col-start-4" : "border-t border-band-border pt-12 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0",
              )}
            >
              <h3 className="font-display text-4xl font-light italic leading-none sm:text-5xl">{p.phrase}</h3>
              <p className="mt-6 text-pretty text-[15px] leading-relaxed text-band-muted">{p.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 grid lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <Link
            to="/about"
            className="group inline-flex w-fit items-center gap-1.5 text-sm font-medium underline decoration-band-border decoration-1 underline-offset-[6px] transition-colors hover:decoration-current lg:col-span-6 lg:col-start-4"
          >
            About the lab
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>

    {/* 04 News + 05 Network */}
    <section className="shell mt-24 lg:mt-32">
      <div className="grid gap-20 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <ColumnHead index="04" label="News" title="Latest updates" action={<TextLink to="/news">All news</TextLink>} />
          <ul className="mt-8 divide-y">
            {news.slice(0, 4).map((n) => (
              <li key={n.text} className="grid gap-2 py-6 first:pt-2 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
                <p className="eyebrow pt-1">{n.date}</p>
                <div>
                  <p className="eyebrow text-primary">{n.kind}</p>
                  <p className="mt-1.5 text-pretty font-display text-xl leading-snug">{n.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <ColumnHead index="05" label="Network" title="Co-authors & mentors" action={<TextLink to="/people">People</TextLink>} />
          <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Working with researchers at institutions in the USA, Canada, Europe, the UAE, and Japan.
          </p>
          <dl className="mt-6 divide-y border-y">
            {network.map((row) => (
              <div key={row.country} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                <dt className="eyebrow pt-px">{row.country}</dt>
                <dd className="space-y-1 text-sm leading-snug">
                  {row.institutions.map((name) => (
                    <p key={name}>{name}</p>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>

    {/* 06 Join */}
    <section className="shell mt-24 lg:mt-32">
      <Reveal className="grid gap-x-8 gap-y-8 border-t border-foreground pt-10 lg:grid-cols-12 lg:pt-14">
        <p className="eyebrow lg:col-span-3 lg:pt-3">
          <span className="text-foreground">06</span>
          <span className="mx-2 text-border" aria-hidden>
            /
          </span>
          Join
        </p>
        <div className="lg:col-span-6">
          <h2 className="font-display text-[2.6rem] font-normal leading-[1.02] tracking-[-0.02em] sm:text-[3.5rem]">
            Join the lab.
          </h2>
          <p className="mt-5 max-w-lg text-pretty text-[17px] leading-relaxed text-muted-foreground">
            We welcome researchers, students, and collaborators passionate about efficient, explainable AI for
            high-stakes problems. Open roles: research intern and volunteer contributor.
          </p>
        </div>
        <div className="flex flex-col items-start gap-5 lg:col-span-3 lg:items-end lg:justify-end">
          <Link to="/join" className="btn-ink">
            How to join <ArrowRight size={16} aria-hidden />
          </Link>
          <a
            href={`mailto:${LAB_EMAIL}`}
            className="font-mono text-xs text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
          >
            {LAB_EMAIL}
          </a>
        </div>
      </Reveal>
    </section>
  </Layout>
);

export default Index;
