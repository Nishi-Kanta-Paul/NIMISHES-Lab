import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { PageHeader, SectionHead } from "@/components/editorial";

const sections = [
  {
    title: "Dataset Repositories",
    items: [
      { name: "Hugging Face Datasets", link: "https://huggingface.co/datasets", desc: "Large open catalogue of vision, text, audio, and multimodal datasets" },
      { name: "Kaggle Datasets", link: "https://www.kaggle.com/datasets", desc: "Community datasets and competition benchmarks across every domain" },
      { name: "UCI Machine Learning Repository", link: "https://archive.ics.uci.edu/", desc: "Long-standing archive of classical tabular and time-series benchmarks" },
      { name: "OpenML", link: "https://www.openml.org/", desc: "Open platform for sharing datasets, tasks, and reproducible experiment results" },
      { name: "PhysioNet", link: "https://physionet.org/", desc: "Open physiological signal archives: EEG, ECG, accelerometry, and more" },
    ],
  },
  {
    title: "Learning Resources",
    items: [
      { name: "Dive into Deep Learning (D2L)", link: "https://d2l.ai/", desc: "Free interactive textbook with runnable code in PyTorch, TensorFlow, and JAX" },
      { name: "PyTorch Tutorials", link: "https://pytorch.org/tutorials/", desc: "Official guides from tensors and autograd through distributed training" },
      { name: "Hugging Face Learn", link: "https://huggingface.co/learn", desc: "Practical courses on Transformers, diffusion models, and agents" },
      { name: "fast.ai: Practical Deep Learning", link: "https://course.fast.ai/", desc: "Top-down course that gets you training useful models early" },
      { name: "Distill", link: "https://distill.pub/", desc: "Archived but excellent visual explanations of core ML concepts" },
    ],
  },
  {
    title: "Tools We Use",
    items: [
      { name: "Captum", link: "https://captum.ai/", desc: "Model interpretability for PyTorch: attributions, saliency, and layer analysis" },
      { name: "SHAP", link: "https://shap.readthedocs.io/", desc: "Game-theoretic feature attribution, including the TreeSHAP estimator" },
      { name: "Weights & Biases", link: "https://wandb.ai/", desc: "Experiment tracking, sweeps, and reproducible run comparison" },
      { name: "Optuna", link: "https://optuna.org/", desc: "Define-by-run hyperparameter optimization with pruning" },
      { name: "scikit-learn", link: "https://scikit-learn.org/", desc: "Classical ML, preprocessing, metrics, and cross-validation utilities" },
      { name: "imbalanced-learn", link: "https://imbalanced-learn.org/", desc: "Resampling methods including SMOTE and ADASYN for skewed datasets" },
    ],
  },
  {
    title: "Getting Started in Research",
    items: [
      { name: "Papers We Love", link: "https://paperswelove.org/", desc: "Curated repository of influential computer science papers worth reading" },
      { name: "arXiv: Machine Learning", link: "https://arxiv.org/list/cs.LG/recent", desc: "Preprint feed for the latest machine learning research" },
      { name: "ML Reproducibility Checklist", link: "https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf", desc: "What a rigorous, reproducible ML paper should report" },
      { name: "Papers with Code Datasets", link: "https://paperswithcode.com/datasets", desc: "Benchmarks linked to the papers and implementations that use them" },
    ],
  },
];


const Resources = () => (
  <Layout>
    <PageHeader
      label="Resources"
      title="Resources"
      intro="Datasets, tools, and learning materials we rely on, and recommend to anyone starting in machine learning research."
    />

    {sections.map((s, si) => (
      <section key={s.title} className={`shell ${si === 0 ? "mt-16 lg:mt-24" : "mt-20 lg:mt-28"}`}>
        <SectionHead index={String(si + 1).padStart(2, "0")} label={`${s.items.length} links`} title={s.title} />
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-12">
          {s.items.map((item, i) => (
            <Reveal
              as="li"
              key={item.name}
              delay={(i % 2) * 0.05}
              className={`border-t lg:col-span-4 ${i % 2 === 0 ? "lg:col-start-4" : ""}`}
            >
              <a href={item.link} target="_blank" rel="noreferrer" className="group block py-5">
                <span className="flex items-start justify-between gap-3">
                  <span className="font-display text-xl leading-snug transition-colors group-hover:text-primary">
                    {item.name}
                  </span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden
                    className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  />
                </span>
                <span className="mt-1.5 block text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>
    ))}
  </Layout>
);

export default Resources;
