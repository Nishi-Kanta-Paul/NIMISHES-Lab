import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Maximize2, Mic, Search } from "lucide-react";
import Layout from "@/components/Layout";
import { FilterTabs, MetaLink, PageHeader } from "@/components/editorial";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

type Status = "Accepted" | "Under Review" | "In Preparation";
type Filter = "All" | Status;

type Figure = {
  /** File name, without extension, in public/figures and public/figures/thumb. */
  file: string;
  /** Short name shown as the popup title. */
  name: string;
  /** Small line above the title, e.g. "Model architecture · Figure 1". */
  label: string;
  caption: string;
  alt: string;
};

type Paper = {
  /** Short venue tag shown in brackets before the title, e.g. "ISBI 2027". */
  tag: string;
  title: string;
  authors: string;
  /** Asterisks on author names indicate equal contribution. */
  equalContribution?: boolean;
  /** Full venue line. */
  venue: string;
  /** Selected for an oral presentation; shown as a highlighted badge before the title. */
  oral?: boolean;
  /** Journal quartile ranking, for journals only. */
  quartile?: "Q1" | "Q2" | "Q3" | "Q4";
  /** Journal Impact Factor, e.g. "7.7". */
  impactFactor?: string;
  /** The [Paper] link goes to arXiv; this PDF is used only for papers with no arXiv version. */
  pdf?: string;
  arxiv?: string;
  code?: string;
  /** The paper's project page, e.g. https://nishi-kanta-paul.github.io/papers/<name>/. */
  projectPage?: string;
  poster?: string;
  slides?: string;
  video?: string;
  /** Architecture figure, for papers whose figures are public. */
  figure?: Figure;
};

type Section = {
  status: Status;
  blurb: string;
  papers: Paper[];
};

const LAB_EMAIL = "nimisheslab72@gmail.com";

const WACV_2027 = "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV) 2027";
const ISBI_2027 = "IEEE International Symposium on Biomedical Imaging (ISBI) 2027";
const IPMI_2027 = "Information Processing in Medical Imaging (IPMI) 2027";
const MIDL_2027 = "Medical Imaging with Deep Learning (MIDL) 2027";
const AAAI_2027 = "AAAI Conference on Artificial Intelligence (AAAI) 2027";

const PROJECT_PAGES = "https://nishi-kanta-paul.github.io/papers";
const AQUAPROBE_PAGE = `${PROJECT_PAGES}/aquaprobe/`;
const COUPLED_PAGE = `${PROJECT_PAGES}/coupled-or-independent/`;

const sections: Section[] = [
  {
    status: "Accepted",
    blurb: "Accepted for presentation at IEEE and international conferences and workshops in 2026 and 2027.",
    papers: [
      {
        tag: "WACV 2027 Workshop",
        title: "Coupled or Independent? Fault Coupling in Agentic Medical Vision Systems",
        authors: "Nishi Kanta Paul, Md Shihabul Islam Shovo, Md Mostafijur Rahman, Jamil Fayyad",
        venue: `Workshop on Foundation AI for Biomedical Reasoning, Imaging, and Cognition (FABRIC), ${WACV_2027}`,
        oral: true,
        pdf: "https://openaccess.thecvf.com/content/WACV2027W/FABRIC/papers/Paul_Coupled_or_Independent_Fault_Coupling_in_Agentic_Medical_Vision_Systems_WACVW_2027_paper.pdf",
        code: "https://github.com/Nishi-Kanta-Paul/Coupled-or-Independent",
        projectPage: COUPLED_PAGE,
        poster: `${COUPLED_PAGE}static/pdf/coupled_or_independent_poster.pdf`,
        slides: `${COUPLED_PAGE}static/pdf/coupled_or_independent_slides.pdf`,
        figure: {
          file: "coupled",
          name: "Coupled or Independent?",
          label: "System overview · Figure 1",
          caption:
            "The perturbed image reaches the tool channel (segmentation, BiomedCLIP retrieval) and the reasoning channel (a frozen reasoner in a ReAct loop); only the pipeline order differs. Under full-image retrieval the channels disagree and the check fires; under crop-first retrieval both fail alike and the check stays silent. The retrieved tiles and predictions illustrate modal experimental outcomes, not a logged end-to-end execution.",
          alt: "System diagram comparing full-image and crop-first retrieval in an agentic medical vision pipeline, with a disagreement check between tool and reasoning channels.",
        },
      },
      {
        tag: "AAAI 2027 Workshop",
        title:
          "When Is Accuracy Enough? Verifiers as Replacements versus Verifiers as Tests under Correlated AI Experts",
        authors: "Md Shihabul Islam Shovo, Nishi Kanta Paul, Guanghui Wang",
        venue: `11th International Workshop on Health Intelligence (W3PHIAI), ${AAAI_2027}`,
      },
      {
        tag: "AAAI 2027 Workshop",
        title:
          "NeuroState: Robust Attribution of Neural Context Transitions under Delayed and Unreliable EEG–fMRI Observations",
        authors: "Md Shihabul Islam Shovo, Nishi Kanta Paul",
        venue: `2nd International Workshop on Neuro for AI & AI for Neuro: Towards Multi-Modal Natural Intelligence, ${AAAI_2027}`,
      },
      {
        tag: "WACV 2027 Workshop",
        title: "AquaProbe: Efficient Adaptation of Frozen Vision Models for Underwater Images",
        authors: "Md Shihabul Islam Shovo, Nishi Kanta Paul, Trung Dong, Xiaomin Lin",
        venue: `5th Workshop on Maritime Computer Vision (MaCVi), ${WACV_2027}`,
        arxiv: "https://arxiv.org/abs/2610.40900",
        code: "https://github.com/Shihabul-Shuvo/Aquaprobe",
        projectPage: AQUAPROBE_PAGE,
        poster: `${AQUAPROBE_PAGE}static/pdf/aquaprobe_poster.pdf`,
        slides: `${AQUAPROBE_PAGE}static/pdf/aquaprobe_slides.pdf`,
        figure: {
          file: "aquaprobe",
          name: "AquaProbe",
          label: "Model architecture · Figure 2",
          caption:
            "The measured divergence profile sets each block’s LoRA rank under a fixed budget. The rank-allocated encoder feeds a linear decoder, and a router selects among nested per-cluster prefixes when the profile is condition dependent.",
          alt: "Architecture diagram of AquaProbe: rank allocation, a frozen encoder with LoRA, a linear decoder, and conditioned routing.",
        },
      },
      {
        tag: "BECITHCON 2026",
        title:
          "SleepEffFormer: Efficient CNN-Transformer with Transition-Aware Smoothing for Single-Channel EEG Sleep Stage Classification",
        authors: "Nishi Kanta Paul, Md Shihabul Islam Shovo, Israt Jerin Esha, Adrita Rahman",
        venue:
          "Proceedings of the 5th IEEE International Conference on Biomedical Engineering, Computer and Information Technology for Health (BECITHCON), Dhaka, Bangladesh, 2026",
        pdf: "/papers/SleepEffFormer.pdf",
        arxiv: "https://arxiv.org/abs/2609.22148",
        code: "https://github.com/Nishi-Kanta-Paul/SleepStage",
        figure: {
          file: "sleepeffformer",
          name: "SleepEffFormer",
          label: "Model architecture · Figure 1",
          caption:
            "(a) End-to-end pipeline from raw epoch to hypnogram. (b) CNN tokeniser with per-block output shapes. (c) Pre-LN encoder block; the residual path bypasses each normalised sublayer. Dashed purple marks attention-based saliency.",
          alt: "Architecture diagram of SleepEffFormer: preprocessing, a 1D CNN tokeniser, Transformer encoder blocks, and transition-aware smoothing.",
        },
      },
      {
        tag: "BECITHCON 2026",
        title:
          "WaveFoG: Wavelet Gated Transformer for Parkinson's Freezing of Gait Detection Using Wearable Accelerometer Signals",
        authors: "Md Shihabul Islam Shovo, Nishi Kanta Paul, Adrita Rahman, Israt Jerin Esha",
        venue:
          "Proceedings of the 5th IEEE International Conference on Biomedical Engineering, Computer and Information Technology for Health (BECITHCON), Dhaka, Bangladesh, 2026",
        pdf: "/papers/WaveFoG.pdf",
        arxiv: "https://arxiv.org/abs/2609.22147",
        code: "https://github.com/Shihabul-Shuvo/WaveFoG",
        figure: {
          file: "wavefog",
          name: "WaveFoG",
          label: "Model architecture · Figure 1",
          caption:
            "Three parallel branches encode the input window. The Wavelet Gate (dashed purple) soft-interpolates between the concatenated encoder representation and a wavelet projection, and a two-layer MLP outputs the FoG probability.",
          alt: "Architecture diagram of WaveFoG: 1D CNN, Transformer and DWT branches combined through a wavelet gate into an MLP classifier.",
        },
      },
      {
        tag: "iCONEECT 2026",
        title:
          "DR-LiteNet: A Lightweight Explainable Hybrid CNN Framework for Imbalanced Diabetic Retinopathy Grading via Adaptive SMOTE Fusion",
        authors: "Nishi Kanta Paul, Md Shihabul Islam Shovo, Audrija Chowdhury, Israt Jahan Esha",
        venue:
          "Proceedings of the 1st International Conference on Next-Generation Electrical & Electronics, Computer Systems, and Technologies (iCONEECT), Chittagong, Bangladesh, 2026",
        pdf: "/papers/DR-LiteNet.pdf",
        arxiv: "https://arxiv.org/abs/2611.04405",
        code: "https://github.com/Nishi-Kanta-Paul/DR-LiteNet",
        figure: {
          file: "dr-litenet",
          name: "DR-LiteNet",
          label: "Model architecture · Figure 1",
          caption:
            "The CNN branch (EfficientNetB0 + GAP) yields 1,280-d deep features and the handcrafted branch yields 51-d lesion descriptors, concatenated into a 1,331-d hybrid vector. ADASYN oversampling applies during training only; Grad-CAM maps derive from EfficientNetB0’s last convolutional block.",
          alt: "Architecture diagram of DR-LiteNet: preprocessing, CNN and handcrafted feature branches, feature fusion, and a classification head with five output grades.",
        },
      },
    ],
  },
  {
    status: "Under Review",
    blurb: "Submitted to BMC Bioinformatics, IPMI 2027, MIDL 2027, and IEEE ISBI 2027.",
    papers: [
      {
        tag: "BMC Bioinformatics",
        title:
          "LCM-UNet: Scale-Selective Mamba with Reparameterizable Multi-Basis Local Modeling for Lightweight Skin Lesion Segmentation",
        authors: "Md Shihabul Islam Shovo*, Nishi Kanta Paul*, Dip Kumar Saha, Kishor Morol, Tze Hui Liew",
        equalContribution: true,
        venue: "BMC Bioinformatics — under review",
        arxiv: "https://arxiv.org/abs/2611.04409",
      },
      {
        tag: "IPMI 2027",
        title:
          "Preserving Decisions, Not Gradients: Boundary-Margin Functional Memory for Replay-Free Continual Medical Image Segmentation",
        authors: "Md Shihabul Islam Shovo, Nishi Kanta Paul, Ciro Russo, Claudio Marrocco",
        venue: IPMI_2027,
      },
      {
        tag: "MIDL 2027",
        title: "CoMAF-Polyp: Calibrated Pseudo-Label Fusion for Semi-Supervised Polyp Segmentation",
        authors: "Nishi Kanta Paul, Md Shihabul Islam Shovo, Essam A. Rashed",
        venue: MIDL_2027,
        pdf: "/papers/CoMAF-Polyp.pdf",
      },
      {
        tag: "MIDL 2027",
        title:
          "Deciding Before Refining: When Does Predicting a Refiner's Benefit Pay Off in Medical Image Segmentation?",
        authors: "Md Shihabul Islam Shovo, Nishi Kanta Paul, Henning Müller",
        venue: MIDL_2027,
        pdf: "/papers/Deciding-Before-Refining.pdf",
      },
      {
        tag: "ISBI 2027",
        title:
          "APED-CXR: Adaptive Privileged Evidence Distillation for Chest X-Ray Grounding with Image-Only Inference",
        authors: "Md Shihabul Islam Shovo, Nishi Kanta Paul, Jamil Fayyad",
        venue: ISBI_2027,
        arxiv: "https://arxiv.org/abs/2610.29740",
        figure: {
          file: "aped-cxr",
          name: "APED-CXR",
          label: "Model overview · Figure 1",
          caption:
            "The student predicts disease probabilities and boxes from evidence maps using the image alone. In training, a frozen teacher verifies proposals, and its support scores supervise the student’s box-pooled scores. Maps and boxes are schematic.",
          alt: "Overview diagram of APED-CXR: a compact student predicting from a chest X-ray alone, and a frozen multimodal teacher verifying proposals during training.",
        },
      },
      {
        tag: "ISBI 2027",
        title:
          "Band2Net: Frequency-to-Network Transport Distillation for fMRI-Privileged, EEG-Only Session-Condition Decoding",
        authors: "Nishi Kanta Paul, Md Shihabul Islam Shovo, Dwarikanath Mahapatra",
        venue: ISBI_2027,
        arxiv: "https://arxiv.org/abs/2611.01548",
        figure: {
          file: "band2net",
          name: "Band2Net",
          label: "Model architecture · Figure 1",
          caption:
            "Five band-wise EEG connectivity graphs and seven canonical fMRI network tokens are matched by a balanced transport plan computed per paired observation. The transported targets supervise the EEG student through a stop-gradient, and the frozen fMRI branch is discarded at inference.",
          alt: "Architecture diagram of Band2Net: an fMRI teacher, a frequency-to-network transport module, and an EEG student deployed at inference.",
        },
      },
      {
        tag: "ISBI 2027",
        title: "LAPIS: Clinically Constrained Patient-Identity Residual Learning for Chest X-Ray Anonymization",
        authors: "Nishi Kanta Paul, Md Shihabul Islam Shovo, Désiré Sidibé",
        venue: ISBI_2027,
        arxiv: "https://arxiv.org/abs/2610.40722",
        figure: {
          file: "lapis",
          name: "LAPIS",
          label: "Model architecture · Figure 1",
          caption:
            "(a) A semi-orthogonal basis splits the latent into a patient-identity residual and a clinical complement. (b) The decoder is trained on cross-patient residual swaps. (c) A metric loss makes the residual patient-discriminative while a spatial adversary suppresses identity in the clinical complement. The output card is schematic, not a model prediction.",
          alt: "Architecture diagram of LAPIS: latent decomposition, replacement-aware training, and identity residual learning on chest radiographs.",
        },
      },
    ],
  },
  {
    status: "In Preparation",
    blurb: "Manuscripts in preparation.",
    papers: [
      {
        tag: "MICCAI 2027",
        title:
          "When Does Retention Prevent Correction? Evidence-Selective Updates for Medical Vision-Language Models",
        authors: "Nishi Kanta Paul, Md Shihabul Islam Shovo, Md Mostafijur Rahman, Jamil Fayyad",
        venue: "Target venue: Medical Image Computing and Computer Assisted Intervention (MICCAI) 2027, main conference",
      },
      {
        tag: "IEEE Access",
        title:
          "Anomaly-Aware ForensiBlock: Accountable and Explainable Detection of Insider Misuse in Blockchain-Based Digital Evidence Access",
        authors: "Asma Jodeiri Akbarfam, Nishi Kanta Paul, Shereen Ismail",
        venue: "Target venue: IEEE Access",
      },
    ],
  },
];

/** Lower-case and strip accents, so "muller" finds "Müller". */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const searchText = (p: Paper) => normalize([p.tag, p.title, p.authors, p.venue, p.oral ? "oral presentation" : ""].join(" "));

const oralBadge =
  "inline-flex items-center gap-1 align-middle font-mono text-[11px] font-semibold uppercase tracking-[0.1em] px-1.5 py-0.5 rounded-sm border bg-amber-500/10 text-amber-800 border-amber-600/40 dark:bg-amber-400/10 dark:text-amber-300 dark:border-amber-400/40";

const metricBadge =
  "inline-block align-middle font-mono text-[11px] font-medium uppercase tracking-[0.1em] px-1.5 py-0.5 rounded-sm border bg-violet-500/10 text-violet-700 border-violet-600/30 dark:text-violet-300 dark:border-violet-400/25";

const PaperLinks = ({ paper, onFigure }: { paper: Paper; onFigure?: (trigger: HTMLElement) => void }) => {
  const paperUrl = paper.arxiv ?? paper.pdf;
  // Shown in this order; a link is left out until the paper has it.
  const links: [label: string, href: string | undefined][] = [
    ["Paper", paperUrl],
    ["Code", paper.code],
    ["Project Page", paper.projectPage],
    ["Poster", paper.poster],
    ["Slides", paper.slides],
    ["Video", paper.video],
  ];
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
      {!paperUrl && (
        <li>
          <MetaLink
            href={`mailto:${LAB_EMAIL}?subject=${encodeURIComponent(`Manuscript request: ${paper.title}`)}`}
            external={false}
          >
            Request PDF
          </MetaLink>
        </li>
      )}
      {links.map(
        ([label, href]) =>
          href && (
            <li key={label}>
              <MetaLink href={href}>{label}</MetaLink>
            </li>
          ),
      )}
      {/* Below lg the thumbnail is hidden; the figure opens from here instead. */}
      {onFigure && (
        <li className="lg:hidden">
          <button
            type="button"
            onClick={(event) => onFigure(event.currentTarget)}
            aria-haspopup="dialog"
            className="inline-flex items-center gap-1 font-mono text-xs font-medium uppercase tracking-[0.1em] text-primary hover:underline hover:underline-offset-4"
          >
            Figure
            <Maximize2 size={11} aria-hidden />
          </button>
        </li>
      )}
    </ul>
  );
};

const figurePath = (figure: Figure) => `/figures/${figure.file}.webp`;
const thumbPath = (figure: Figure) => `/figures/thumb/${figure.file}.webp`;

/** A plain link to the full image, so ctrl/cmd-click still opens it in a new tab. */
const FigureThumb = ({ figure, onOpen }: { figure: Figure; onOpen: (thumb: HTMLElement) => void }) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpen(event.currentTarget);
  };

  return (
    <a
      href={figurePath(figure)}
      target="_blank"
      rel="noreferrer"
      onClick={handleClick}
      aria-haspopup="dialog"
      aria-label={`Enlarge the ${figure.name} figure`}
      className="figure-plate group relative aspect-[2/1] cursor-zoom-in overflow-hidden p-1.5 transition-[border-color] duration-200 hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {/* The figures are drawn on white, so the tile stays white in dark mode too. */}
      <img
        src={thumbPath(figure)}
        alt={figure.alt}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-contain"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-1 right-1 flex h-[18px] w-[18px] items-center justify-center rounded-sm border border-black/20 bg-white/90 text-slate-600 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:border-primary group-focus-visible:bg-primary group-focus-visible:text-primary-foreground"
      >
        <Maximize2 size={10} />
      </span>
    </a>
  );
};

const FigurePopup = ({ figure, paperLink }: { figure: Figure; paperLink?: string }) => {
  // Show the loaded thumbnail straight away, then swap in the sharp image. Both have the
  // same proportions, so the popup does not change size when the swap happens.
  const [src, setSrc] = useState(thumbPath(figure));

  useEffect(() => {
    let current = true;
    const sharp = new Image();
    sharp.onload = () => {
      if (current) setSrc(figurePath(figure));
    };
    sharp.src = figurePath(figure);
    return () => {
      current = false;
    };
  }, [figure]);

  return (
    <>
      <div className="border-b border-border px-5 py-3.5 pr-12">
        <p className="eyebrow">{figure.label}</p>
        <DialogTitle className="mt-1 font-display text-2xl font-normal leading-snug">{figure.name}</DialogTitle>
      </div>
      <div className="bg-white p-4">
        <img src={src} alt={figure.alt} className="block h-auto max-h-[68vh] w-full object-contain" />
      </div>
      <div className="border-t border-border px-5 py-3.5">
        <DialogDescription className="leading-relaxed">{figure.caption}</DialogDescription>
        <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {paperLink && <MetaLink href={paperLink}>Read the paper</MetaLink>}
          <MetaLink href={figurePath(figure)}>Open full size</MetaLink>
        </p>
      </div>
    </>
  );
};

const Publications = () => {
  const [active, setActive] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const q = normalize(query.trim());
  // Search first, then the status tab; tab counts follow the search.
  const matched = sections.map((s) => ({ ...s, papers: q ? s.papers.filter((p) => searchText(p).includes(q)) : s.papers }));
  const filters: { value: Filter; count: number }[] = [
    { value: "All", count: matched.reduce((n, s) => n + s.papers.length, 0) },
    ...matched.map((s) => ({ value: s.status, count: s.papers.length })),
  ];
  const visible = matched.filter((s) => (active === "All" || s.status === active) && s.papers.length > 0);
  // The selected paper outlives `popupOpen` so the popup keeps its content while it fades out.
  const [selected, setSelected] = useState<Paper | null>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const openedFrom = useRef<HTMLElement | null>(null);
  const openFigure = (paper: Paper, trigger: HTMLElement) => {
    openedFrom.current = trigger;
    setSelected(paper);
    setPopupOpen(true);
  };

  return (
    <Layout>
      <PageHeader
        label="Publications"
        title="Publications"
        intro="Peer-reviewed and in-progress research across computer vision, signal modelling, efficient architectures, and trustworthy AI."
      />

      <section className="shell mt-12 lg:mt-16">
        {/* Toolbar: stays under the navbar on large screens while the list scrolls */}
        <div className="z-30 bg-background/95 backdrop-blur-md lg:sticky lg:top-16 lg:pt-3">
          <div className="flex flex-col-reverse gap-2 shadow-[inset_0_-1px_0_hsl(var(--border))] lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <FilterTabs<Filter>
              label="Filter publications by status"
              options={filters}
              active={active}
              onChange={setActive}
              className="shadow-none"
            />
            <div className="relative w-full lg:mb-2 lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, author, or venue"
                aria-label="Search publications"
                className="field py-2 pl-9"
              />
            </div>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="mt-10 border-t border-foreground pt-6">
            <p className="font-display text-2xl">No papers match &ldquo;{query.trim()}&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActive("All");
              }}
              className="mt-4 text-sm font-medium underline decoration-border underline-offset-[6px] hover:text-primary hover:decoration-primary"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-16 lg:mt-12">
            {visible.map((section) => (
              <section key={section.status}>
                <div className="grid gap-x-8 gap-y-1 border-t border-foreground pt-5 lg:grid-cols-12">
                  <h2 className="flex items-baseline gap-3 font-display text-2xl font-normal lg:col-span-3">
                    {section.status}
                    <span className="font-mono text-xs text-muted-foreground lining-nums">{section.papers.length}</span>
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-7 lg:pt-1.5">{section.blurb}</p>
                </div>

                <ol className="mt-1 divide-y">
                  {section.papers.map((p, i) => (
                    <motion.li
                      key={`${active}-${p.title}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: Math.min(i, 6) * 0.03 }}
                      className="grid gap-x-8 gap-y-1.5 py-6 lg:grid-cols-12"
                    >
                      <p className="eyebrow text-primary lg:col-span-3 lg:pt-1">{p.tag}</p>
                      <div className="min-w-0 lg:col-span-7">
                        <h3 className="text-balance font-display text-lg font-normal leading-snug sm:text-xl sm:leading-snug">
                          {p.oral && (
                            <span className={`${oralBadge} mr-2`} title="Selected for an oral presentation">
                              <Mic size={11} aria-hidden />
                              Oral presentation
                            </span>
                          )}
                          {p.quartile && (
                            <span className={`${metricBadge} mr-2`} title="Journal quartile ranking">
                              {p.quartile}
                            </span>
                          )}
                          {p.impactFactor && (
                            <span className={`${metricBadge} mr-2`} title="Journal Impact Factor">
                              IF {p.impactFactor}
                            </span>
                          )}
                          {p.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{p.authors}</p>
                        {p.equalContribution && (
                          <p className="text-sm leading-relaxed text-muted-foreground">*Equal contribution; joint first authors.</p>
                        )}
                        {/* Clamped to keep rows even; the full venue shows on hover */}
                        <p className="line-clamp-2 text-sm italic leading-relaxed text-muted-foreground lg:line-clamp-1" title={p.venue}>
                          {p.venue}
                        </p>
                        <PaperLinks paper={p} onFigure={p.figure ? (trigger) => openFigure(p, trigger) : undefined} />
                      </div>
                      {p.figure && (
                        <div className="hidden lg:col-span-2 lg:block lg:pt-1">
                          <FigureThumb figure={p.figure} onOpen={(thumb) => openFigure(p, thumb)} />
                        </div>
                      )}
                    </motion.li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        )}

        <div className="mt-20 grid border-t pt-6 lg:grid-cols-12 lg:gap-x-8">
          <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground lg:col-span-8 lg:col-start-4">
            Manuscripts without a public preprint are not distributed publicly. Write to{" "}
            <a
              href={`mailto:${LAB_EMAIL}`}
              className="text-foreground underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary"
            >
              {LAB_EMAIL}
            </a>{" "}
            and the authors will share a copy on request.
          </p>
        </div>
      </section>

      <Dialog open={popupOpen} onOpenChange={setPopupOpen}>
        <DialogContent
          className="block max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-[1180px] overflow-y-auto rounded-md p-0 sm:rounded-md"
          onCloseAutoFocus={(event) => {
            // Without a DialogTrigger, Radix would otherwise drop focus to the page body.
            event.preventDefault();
            openedFrom.current?.focus();
          }}
        >
          {selected?.figure && (
            <FigurePopup
              key={selected.figure.file}
              figure={selected.figure}
              paperLink={selected.arxiv ?? selected.pdf}
            />
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Publications;
