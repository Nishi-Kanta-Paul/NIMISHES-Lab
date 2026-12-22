import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { PageHeader, SectionHead, SectionIndex, TextLink } from "@/components/editorial";

type PaperRef = { name: string; link?: string };

const pub = {
  coupled: { name: "Coupled or Independent?", link: "https://openaccess.thecvf.com/content/WACV2027W/FABRIC/papers/Paul_Coupled_or_Independent_Fault_Coupling_in_Agentic_Medical_Vision_Systems_WACVW_2027_paper.pdf" },
  aquaProbe: { name: "AquaProbe", link: "https://arxiv.org/abs/2610.40900" },
  sleepEffFormer: { name: "SleepEffFormer", link: "/papers/SleepEffFormer.pdf" },
  waveFoG: { name: "WaveFoG", link: "/papers/WaveFoG.pdf" },
  drLiteNet: { name: "DR-LiteNet", link: "/papers/DR-LiteNet.pdf" },
  apedCxr: { name: "APED-CXR", link: "https://arxiv.org/abs/2610.29740" },
  band2Net: { name: "Band2Net", link: "https://arxiv.org/abs/2611.01548" },
  lapis: { name: "LAPIS", link: "https://arxiv.org/abs/2610.40722" },
  comafPolyp: { name: "CoMAF-Polyp", link: "/papers/CoMAF-Polyp.pdf" },
  decidingBeforeRefining: { name: "Deciding Before Refining", link: "/papers/Deciding-Before-Refining.pdf" },
  forensiBlock: { name: "Anomaly-Aware ForensiBlock" },
  neuroState: { name: "NeuroState" },
} satisfies Record<string, PaperRef>;

const areas: { title: string; desc: string; papers: PaperRef[] }[] = [
  {
    title: "Agentic AI in the Medical Domain",
    desc: "Tool-using vision-language agents for clinical tasks, built from segmentation, contrastive retrieval, and an iterative reasoner. We test whether exposing intermediate tool outputs makes these agents safer in practice: how a single visual fault spreads across the tool and reasoning channels, and when agreement between the two hides a joint failure instead of confirming a correct answer.",
    papers: [pub.coupled],
  },
  {
    title: "Foundation Model Adaptation & Distillation",
    desc: "Moving what large, frozen, or privileged models know into small models that can be deployed. This covers parameter-efficient adaptation, where a fixed LoRA budget is spread across a frozen encoder according to where the domain gap is measured to appear, and privileged distillation, where radiology reports or fMRI guide training but the deployed model needs only the image or the EEG.",
    papers: [pub.aquaProbe, pub.apedCxr, pub.band2Net],
  },
  {
    title: "Deep Learning Architectures",
    desc: "Designing neural architectures, from CNN-Transformer hybrids to multi-branch encoders, with attention, gating, and feature fusion as the mechanisms for combining heterogeneous representations such as raw signals, wavelet sub-bands, and handcrafted lesion descriptors.",
    papers: [pub.sleepEffFormer, pub.waveFoG, pub.drLiteNet],
  },
  {
    title: "Efficient & Edge AI",
    desc: "Building models under hard parameter, latency, and FLOP budgets so they run on CPUs, edge devices, and consumer hardware: compact CNN-Transformer hybrids, lightweight backbones, and compact image-only students that keep accuracy without the cost of a large model at inference.",
    papers: [pub.sleepEffFormer, pub.drLiteNet, pub.apedCxr],
  },
  {
    title: "Computer Vision & Medical Imaging",
    desc: "Classification, localization, and segmentation on images: diabetic retinopathy grading, weakly supervised disease grounding on chest X-rays with few box labels, and semantic segmentation under underwater degradation.",
    papers: [pub.apedCxr, pub.drLiteNet, pub.aquaProbe, pub.comafPolyp, pub.decidingBeforeRefining],
  },
  {
    title: "Time-Series & Signal Intelligence",
    desc: "Learning from physiological and sensor signals, including single-channel EEG for sleep staging, wearable accelerometers for freezing-of-gait detection, band-wise EEG connectivity graphs, and simultaneous EEG and fMRI recordings whose observations arrive delayed or unreliable. We use wavelet and spectral representations, temporal context modelling, and sequence-level post-processing, evaluated under subject-independent protocols that test genuine generalisation.",
    papers: [pub.sleepEffFormer, pub.waveFoG, pub.band2Net, pub.neuroState],
  },
  {
    title: "Explainable & Trustworthy AI",
    desc: "Making predictions inspectable and defensible by the people who act on them, through gradient- and game-theoretic attribution and attention analysis, and testing whether built-in safety checks, such as agreement between an agent's tools and its reasoning, actually catch the errors they are meant to catch.",
    papers: [pub.drLiteNet, pub.forensiBlock, pub.coupled],
  },
  {
    title: "Privacy-Preserving & Secure Data Systems",
    desc: "Protecting sensitive data while keeping it useful: anonymizing chest radiographs so patients cannot be re-identified, measured against attackers adapted to the anonymization, and behavioral anomaly detection with tamper-evident logging, access control, and verifiable auditing for digital evidence.",
    papers: [pub.lapis, pub.forensiBlock],
  },
  {
    title: "Imbalanced & Data-Efficient Learning",
    desc: "Handling skewed, long-tailed, and label-scarce data as a first-class problem: synthetic minority generation in feature space, cost-sensitive objectives, learning to localize from few box annotations, and evaluation metrics that do not flatter a majority-class predictor.",
    papers: [pub.drLiteNet, pub.waveFoG, pub.apedCxr, pub.forensiBlock, pub.comafPolyp],
  },
  {
    title: "Rigorous Evaluation & Reproducibility",
    desc: "Treating experimental design as part of the contribution: subject- and patient-disjoint splits, external held-out test sets, confidence intervals and significance tests with multiple-comparison correction, and baselines that share identical folds and preprocessing.",
    papers: [pub.sleepEffFormer, pub.band2Net, pub.coupled, pub.decidingBeforeRefining],
  },
];


const methods = [
  {
    title: "Efficient & Lightweight Architectures",
    desc: "Designing models under hard parameter and FLOP budgets without surrendering accuracy.",
    evidence: "SleepEffFormer matching AttnSleep with 3-5x fewer parameters - DR-LiteNet beating ResNet50 at a fifth of the size",
  },
  {
    title: "Attention, Gating & Multi-Branch Fusion",
    desc: "Learning how to combine heterogeneous representations instead of averaging or concatenating them.",
    // evidence: "CoMAF-Polyp calibrated reliability-weighted pseudo-label fusion - WaveFoG wavelet sub-band gating - Band2Net optimal-transport matching of EEG bands to fMRI network targets",
    evidence: "WaveFoG wavelet sub-band gating - Band2Net optimal-transport matching of EEG bands to fMRI network targets",
  },
  {
    title: "Imbalanced & Long-Tail Learning",
    desc: "Treating skewed label distributions as a first-class problem, and reporting metrics that survive them.",
    evidence: "ADASYN in feature space (DR-LiteNet) - focal loss under 12-18% positives (WaveFoG) - AUPRC-first evaluation at ~80x no-skill (ForensiBlock)",
  },
  {
    title: "Explainability & Model Interpretation",
    desc: "Making predictions inspectable by the people who have to act on them.",
    evidence: "Grad-CAM saliency (DR-LiteNet) - TreeSHAP with encrypted, hash-linked audit reports (ForensiBlock) - attention and temporal saliency maps (SleepEffFormer, WaveFoG)",
  },
  {
    title: "Rigorous Evaluation Protocol",
    desc: "Designing experiments that make a claim falsifiable rather than flattering.",
    evidence: "Subject-disjoint and grouped cross-validation - external held-out datasets - Wilcoxon signed-rank tests with effect sizes - baselines sharing identical folds, windows, and preprocessing",
  },
];

const PaperList = ({ papers }: { papers: PaperRef[] }) => (
  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
    {papers.map((paper) => (
      <li key={paper.name}>
        {paper.link ? (
          <a
            href={paper.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline hover:underline-offset-4"
          >
            {paper.name}
            <ArrowUpRight size={13} aria-hidden />
          </a>
        ) : (
          <span
            title="Not yet public - a copy is available from the authors on request"
            className="text-sm font-medium text-muted-foreground"
          >
            {paper.name}
          </span>
        )}
      </li>
    ))}
  </ul>
);

const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const Research = () => (
  <Layout>
    <PageHeader
      label="Research"
      title={
        <>
          Research <em className="font-light italic">areas</em>
        </>
      }
      intro="The core areas of machine learning we work in, each backed by peer-reviewed or in-progress papers you can read in full."
    />

    {/* Contents: lets a visitor jump straight to one area */}
    <nav aria-label="On this page" className="shell mt-12 lg:mt-16">
      <div className="grid gap-x-8 gap-y-4 border-t pt-5 lg:grid-cols-12">
        <SectionIndex label="On this page" className="lg:col-span-3" />
        <ol className="gap-x-8 sm:columns-2 lg:col-span-9">
          {areas.map((a, i) => (
            <li key={a.title} className="break-inside-avoid">
              <a
                href={`#area-${slug(a.title)}`}
                className="group flex gap-2 py-1 text-[15px] leading-snug hover:text-primary"
              >
                <span className="w-6 shrink-0 pt-px font-mono text-xs text-muted-foreground lining-nums group-hover:text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="underline decoration-transparent underline-offset-4 group-hover:decoration-primary">
                  {a.title}
                </span>
              </a>
            </li>
          ))}
          <li className="break-inside-avoid">
            <a href="#methods" className="group flex gap-2 py-1 text-[15px] leading-snug hover:text-primary">
              <span className="w-6 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden>&rarr;</span>
              <span className="underline decoration-transparent underline-offset-4 group-hover:decoration-primary">
                Methods &amp; expertise
              </span>
            </a>
          </li>
        </ol>
      </div>
    </nav>

    {/* Areas */}
    <section className="shell mt-14 lg:mt-20">
      <ol className="divide-y border-y border-t-foreground">
        {areas.map((a, i) => (
          <Reveal
            as="li"
            key={a.title}
            id={`area-${slug(a.title)}`}
            className="grid scroll-mt-24 gap-x-8 gap-y-4 py-10 lg:grid-cols-12 lg:py-12"
          >
            <p className="font-mono text-xs text-primary lining-nums lg:col-span-1 lg:pt-2">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h2 className="text-balance font-display text-2xl font-normal leading-snug sm:text-[1.75rem] lg:col-span-4">
              {a.title}
            </h2>
            <div className="lg:col-span-7">
              <p className="text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed">
                {a.desc}
              </p>
              <p className="eyebrow mt-6">Representative papers</p>
              <PaperList papers={a.papers} />
            </div>
          </Reveal>
        ))}
      </ol>
    </section>

    {/* Methods */}
    <section id="methods" className="shell mt-24 scroll-mt-24 lg:mt-32">
      <SectionHead
        label="Methods"
        title="Methods & expertise"
        intro="The technical threads that run through our work. We validate them on demanding public benchmarks across vision, sensor, and security data, wherever models must be small, honest, and accountable."
      />
      <div className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {methods.map((m, i) => (
          <Reveal key={m.title} delay={(i % 3) * 0.06} className="border-t pt-5">
            <p className="font-mono text-xs text-primary lining-nums">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 text-balance font-display text-[1.375rem] font-normal leading-snug">{m.title}</h3>
            <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted-foreground">{m.desc}</p>
            <SectionIndex label="In our papers" className="mt-5" />
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-foreground/85">
              {m.evidence.split(" - ").map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-[9px] h-1 w-1 shrink-0 bg-primary" aria-hidden />
                  <span className="text-pretty">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16">
        <TextLink to="/publications">Browse all publications and PDFs</TextLink>
      </Reveal>
    </section>
  </Layout>
);

export default Research;
