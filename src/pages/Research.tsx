import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Network, Shrink, Layers, Cpu, Eye, Activity, Lightbulb, Scale, ShieldCheck, FlaskConical, FileText, ArrowRight, Bot, Combine, type LucideIcon } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

type PaperRef = { name: string; link?: string };

const pub = {
  coupled: { name: "Coupled or Independent?", link: "https://arxiv.org/abs/2610.40913" },
  aquaProbe: { name: "AquaProbe", link: "https://arxiv.org/abs/2610.40900" },
  sleepEffFormer: { name: "SleepEffFormer", link: "/papers/SleepEffFormer.pdf" },
  waveFoG: { name: "WaveFoG", link: "/papers/WaveFoG.pdf" },
  drLiteNet: { name: "DR-LiteNet", link: "/papers/DR-LiteNet.pdf" },
  apedCxr: { name: "APED-CXR", link: "https://arxiv.org/abs/2610.29740" },
  band2Net: { name: "Band2Net", link: "https://arxiv.org/abs/2611.01548" },
  lapis: { name: "LAPIS", link: "https://arxiv.org/abs/2610.40722" },
  forensiBlock: { name: "Anomaly-Aware ForensiBlock" },
} satisfies Record<string, PaperRef>;

const areas: { icon: LucideIcon; title: string; desc: string; papers: PaperRef[] }[] = [
  {
    icon: Bot,
    title: "Agentic AI in the Medical Domain",
    desc: "Tool-using vision-language agents for clinical tasks, built from segmentation, contrastive retrieval, and an iterative reasoner. We test whether exposing intermediate tool outputs makes these agents safer in practice: how a single visual fault spreads across the tool and reasoning channels, and when agreement between the two hides a joint failure instead of confirming a correct answer.",
    papers: [pub.coupled],
  },
  {
    icon: Combine,
    title: "Foundation Model Adaptation & Distillation",
    desc: "Moving what large, frozen, or privileged models know into small models that can be deployed. This covers parameter-efficient adaptation, where a fixed LoRA budget is spread across a frozen encoder according to where the domain gap is measured to appear, and privileged distillation, where radiology reports or fMRI guide training but the deployed model needs only the image or the EEG.",
    papers: [pub.aquaProbe, pub.apedCxr, pub.band2Net],
  },
  {
    icon: Network,
    title: "Deep Learning Architectures",
    desc: "Designing neural architectures, from CNN-Transformer hybrids to multi-branch encoders, with attention, gating, and feature fusion as the mechanisms for combining heterogeneous representations such as raw signals, wavelet sub-bands, and handcrafted lesion descriptors.",
    papers: [pub.sleepEffFormer, pub.waveFoG, pub.drLiteNet],
  },
  {
    icon: Cpu,
    title: "Efficient & Edge AI",
    desc: "Building models under hard parameter, latency, and FLOP budgets so they run on CPUs, edge devices, and consumer hardware: compact CNN-Transformer hybrids, lightweight backbones, and compact image-only students that keep accuracy without the cost of a large model at inference.",
    papers: [pub.sleepEffFormer, pub.drLiteNet, pub.apedCxr],
  },
  {
    icon: Eye,
    title: "Computer Vision & Medical Imaging",
    desc: "Classification, localization, and segmentation on images: diabetic retinopathy grading, weakly supervised disease grounding on chest X-rays with few box labels, and semantic segmentation under underwater degradation.",
    papers: [pub.apedCxr, pub.drLiteNet, pub.aquaProbe],
  },
  {
    icon: Activity,
    title: "Time-Series & Signal Intelligence",
    desc: "Learning from physiological and sensor signals, including single-channel EEG for sleep staging, wearable accelerometers for freezing-of-gait detection, and band-wise EEG connectivity graphs. We use wavelet and spectral representations, temporal context modelling, and sequence-level post-processing, evaluated under subject-independent protocols that test genuine generalisation.",
    papers: [pub.sleepEffFormer, pub.waveFoG, pub.band2Net],
  },
  {
    icon: Lightbulb,
    title: "Explainable & Trustworthy AI",
    desc: "Making predictions inspectable and defensible by the people who act on them, through gradient- and game-theoretic attribution and attention analysis, and testing whether built-in safety checks, such as agreement between an agent's tools and its reasoning, actually catch the errors they are meant to catch.",
    papers: [pub.drLiteNet, pub.forensiBlock, pub.coupled],
  },
  {
    icon: ShieldCheck,
    title: "Privacy-Preserving & Secure Data Systems",
    desc: "Protecting sensitive data while keeping it useful: anonymizing chest radiographs so patients cannot be re-identified, measured against attackers adapted to the anonymization, and behavioral anomaly detection with tamper-evident logging, access control, and verifiable auditing for digital evidence.",
    papers: [pub.lapis, pub.forensiBlock],
  },
  {
    icon: Scale,
    title: "Imbalanced & Data-Efficient Learning",
    desc: "Handling skewed, long-tailed, and label-scarce data as a first-class problem: synthetic minority generation in feature space, cost-sensitive objectives, learning to localize from few box annotations, and evaluation metrics that do not flatter a majority-class predictor.",
    papers: [pub.drLiteNet, pub.waveFoG, pub.apedCxr, pub.forensiBlock],
  },
  {
    icon: FlaskConical,
    title: "Rigorous Evaluation & Reproducibility",
    desc: "Treating experimental design as part of the contribution: subject- and patient-disjoint splits, external held-out test sets, confidence intervals and significance tests with multiple-comparison correction, and baselines that share identical folds and preprocessing.",
    papers: [pub.sleepEffFormer, pub.band2Net, pub.coupled],
  },
];


const methods = [
  {
    icon: Shrink,
    title: "Efficient & Lightweight Architectures",
    desc: "Designing models under hard parameter and FLOP budgets without surrendering accuracy.",
    evidence: "SleepEffFormer matching AttnSleep with 3-5x fewer parameters - DR-LiteNet beating ResNet50 at a fifth of the size",
  },
  {
    icon: Layers,
    title: "Attention, Gating & Multi-Branch Fusion",
    desc: "Learning how to combine heterogeneous representations instead of averaging or concatenating them.",
    // evidence: "CoMAF-Polyp calibrated reliability-weighted pseudo-label fusion - WaveFoG wavelet sub-band gating - Band2Net optimal-transport matching of EEG bands to fMRI network targets",
    evidence: "WaveFoG wavelet sub-band gating - Band2Net optimal-transport matching of EEG bands to fMRI network targets",
  },
  {
    icon: Scale,
    title: "Imbalanced & Long-Tail Learning",
    desc: "Treating skewed label distributions as a first-class problem, and reporting metrics that survive them.",
    evidence: "ADASYN in feature space (DR-LiteNet) - focal loss under 12-18% positives (WaveFoG) - AUPRC-first evaluation at ~80x no-skill (ForensiBlock)",
  },
  {
    icon: Eye,
    title: "Explainability & Model Interpretation",
    desc: "Making predictions inspectable by the people who have to act on them.",
    evidence: "Grad-CAM saliency (DR-LiteNet) - TreeSHAP with encrypted, hash-linked audit reports (ForensiBlock) - attention and temporal saliency maps (SleepEffFormer, WaveFoG)",
  },
  {
    icon: FlaskConical,
    title: "Rigorous Evaluation Protocol",
    desc: "Designing experiments that make a claim falsifiable rather than flattering.",
    evidence: "Subject-disjoint and grouped cross-validation - external held-out datasets - Wilcoxon signed-rank tests with effect sizes - baselines sharing identical folds, windows, and preprocessing",
  },
];

const Research = () => (
  <Layout>
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionHeading title="Research Areas" subtitle="The core areas of machine learning we work in  each backed by peer-reviewed or in-progress papers you can read in full" />
        <div className="space-y-8 max-w-4xl mx-auto">
          {areas.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-6 rounded-xl bg-card border border-border card-interactive"
            >
              <div className="flex items-start gap-4">
                <a.icon className="h-8 w-8 text-primary shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-xl mb-2">{a.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{a.desc}</p>
                  <div className="mt-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-foreground mb-2">Representative papers</p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                      {a.papers.map((paper) => (
                        <li key={paper.name}>
                          {paper.link ? (
                            <a
                              href={paper.link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-start gap-2"
                            >
                              <FileText size={13} className="mt-0.5 shrink-0 text-primary" />
                              {paper.name}
                            </a>
                          ) : (
                            <span
                              title="Not yet public - a copy is available from the authors on request"
                              className="text-sm text-muted-foreground inline-flex items-start gap-2"
                            >
                              <FileText size={13} className="mt-0.5 shrink-0 text-muted-foreground" />
                              {paper.name}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="max-w-4xl mx-auto mt-20">
          <div className="text-center mb-10">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-3">Methods &amp; Expertise</h3>
            <p className="text-muted-foreground text-sm max-w-2xl mx-auto leading-relaxed">
              The technical threads that run through our work. We validate them on demanding public benchmarks across
              vision, sensor, and security data  wherever models must be small, honest, and accountable.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {methods.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`p-6 rounded-xl bg-card border border-border card-interactive${
                  i === methods.length - 1 && methods.length % 2 === 1 ? " md:col-span-2" : ""
                }`}
              >
                <m.icon className="h-7 w-7 text-primary mb-3" />
                <h4 className="font-heading font-semibold mb-2">{m.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                <p className="text-sm text-muted-foreground mt-3 pt-3 border-t border-border leading-relaxed">
                  {m.evidence}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link to="/publications" className="text-primary hover:underline text-sm inline-flex items-center gap-1">
            Browse all publications and PDFs <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Research;
