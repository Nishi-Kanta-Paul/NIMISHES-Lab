import { motion } from "framer-motion";
import { CheckCircle2, Clock, PenLine, Rocket, type LucideIcon } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

type NewsKind = "Acceptance" | "Submission" | "In Preparation" | "Milestone";

const kindStyles: Record<NewsKind, { icon: LucideIcon; badge: string; icon_color: string }> = {
  Acceptance: {
    icon: CheckCircle2,
    badge: "bg-emerald-500/10 text-emerald-700 border-emerald-600/30 dark:text-emerald-400 dark:border-emerald-500/20",
    icon_color: "text-emerald-700 dark:text-emerald-400",
  },
  Submission: {
    icon: Clock,
    badge: "bg-primary/10 text-primary border-primary/20",
    icon_color: "text-primary",
  },
  "In Preparation": {
    icon: PenLine,
    badge: "bg-amber-500/10 text-amber-700 border-amber-600/30 dark:text-yellow-400 dark:border-yellow-500/20",
    icon_color: "text-amber-700 dark:text-yellow-400",
  },
  Milestone: {
    icon: Rocket,
    badge: "bg-violet-500/10 text-violet-700 border-violet-600/30 dark:text-violet-300 dark:border-violet-400/25",
    icon_color: "text-violet-700 dark:text-violet-300",
  },
};

const updates: { date: string; kind: NewsKind; title: string; desc: string }[] = [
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

const News = () => (
  <Layout>
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionHeading title="News & Updates" subtitle="Latest developments from NIMISHES Lab" />
        <div className="max-w-3xl mx-auto space-y-4">
          {updates.map((u, i) => {
            const style = kindStyles[u.kind];
            return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-4 p-5 rounded-xl bg-card border border-border card-interactive"
            >
              <style.icon className={`h-5 w-5 mt-0.5 shrink-0 ${style.icon_color}`} />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded border ${style.badge}`}>{u.kind}</span>
                  <span className="text-sm text-muted-foreground">{u.date}</span>
                </div>
                <h3 className="font-heading font-semibold text-base mt-1.5">{u.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{u.desc}</p>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  </Layout>
);

export default News;
