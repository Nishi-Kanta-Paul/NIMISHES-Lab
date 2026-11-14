import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Bot, ChevronRight, ScanLine } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Hero illustration: three lanes (chest X-ray, text, ECG), each in three stages
 *   stack of inputs -> scanner -> agent reply
 * The front item leaves the stack, is scanned, then moves into the agent's
 * reply as an attachment. It is one shared-layout element (framer-motion
 * layoutId), so it visibly travels between the stages.
 *
 * The lanes run as a staggered pipeline, a third of a cycle apart, so one item
 * is always moving. No container or labels: the stages sit directly on the hero
 * background and use the homepage's card styling.
 *
 * Decorative, so hidden from assistive technology. With reduced motion it shows
 * each lane's finished state without cycling; it also pauses while off screen.
 */

type Phase = "ready" | "load" | "scan" | "send" | "think" | "answer" | "rest";
type Status = Exclude<Phase, "rest"> | "done";
type Place = "stack" | "scanner" | "agent";

const ORDER: Phase[] = ["ready", "load", "scan", "send", "think", "answer", "rest"];
const DURATION: Record<Phase, number> = {
  ready: 120, // item waits on top of the stack
  load: 320, // item travels to the scanner
  scan: 880,
  send: 320, // item travels to the agent
  think: 380,
  answer: 620,
  rest: 870, // result stays on screen
};
const CYCLE = ORDER.reduce((sum, p) => sum + DURATION[p], 0); // 3.51 s per lane
const OFFSET = CYCLE / 3; // lanes start a third of a cycle apart
const START = -700; // let the visual fade in before the first item moves
const SCAN_S = DURATION.scan / 1000;
const MOVE = { layout: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const } };

/** Lane i at pipeline time t: its status, run number, and ms until it next changes. */
const laneAt = (t: number, i: number): { status: Status; run: number; next: number } => {
  const local = t - i * OFFSET;
  if (local < 0) return { status: "done", run: 0, next: -local }; // showing an earlier result
  const run = Math.floor(local / CYCLE) + 1;
  let r = local % CYCLE;
  for (const p of ORDER) {
    if (r < DURATION[p]) return { status: p === "rest" ? "done" : p, run, next: DURATION[p] - r };
    r -= DURATION[p];
  }
  return { status: "done", run, next: 1 };
};

const placeOf = (status: Status): Place =>
  status === "ready" ? "stack" : status === "load" || status === "scan" ? "scanner" : "agent";

type LaneKey = "photo" | "text" | "signal";
type Lane = { key: LaneKey; result: string };

const lanes: Lane[] = [
  { key: "photo", result: "Right lower-zone opacity (0.91). Flagged for review." },
  { key: "text", result: "NIMISHES Lab (ORG); Nishi, Shovo, Swarnali (PERSON)." },
  { key: "signal", result: "Sinus rhythm, 72 bpm. No arrhythmia flagged." },
];

/* stack | arrow | scanner | arrow | agent */
const COLUMNS = "grid-cols-[minmax(0,0.8fr)_18px_minmax(0,1fr)_18px_minmax(0,1.2fr)]";

const AgentPipelineVisual = ({ className }: { className?: string }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });

  // One pipeline clock; it only advances while the visual is on screen.
  const [t, setT] = useState(START);
  const now = lanes.map((_, i) => (reduceMotion ? { status: "done" as Status, run: 0, next: 0 } : laneAt(t, i)));
  const wait = Math.min(...now.map((l) => l.next));

  useEffect(() => {
    if (reduceMotion || !inView) return;
    const id = window.setTimeout(() => setT((prev) => prev + wait), wait);
    return () => window.clearTimeout(id);
  }, [t, wait, inView, reduceMotion]);

  return (
    <div ref={ref} className={cn("relative w-full", className)} aria-hidden="true">
      {/* Soft accent glow, same treatment as the hero mesh */}
      <div
        className="absolute -inset-12"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 55% at 55% 50%, hsl(var(--gradient-accent) / 0.12), transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative space-y-5"
      >
        {lanes.map((lane, i) => {
          const { status, run } = now[i];
          const card = { lane, status, run, layoutId: `${lane.key}-item-${run}` };
          return (
            <div key={lane.key} className={cn("grid items-center", COLUMNS)}>
              <StackStage {...card} />
              <Arrow on={status === "load"} />
              <ScannerStage {...card} />
              <Arrow on={status === "send"} />
              <AgentStage {...card} />
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

/* ---------- Stages ---------- */

type StageProps = { lane: Lane; status: Status; run: number; layoutId: string };

const Arrow = ({ on }: { on: boolean }) => (
  <div className="grid place-items-center">
    <ChevronRight
      className={cn("h-4 w-4 transition-colors duration-300", on ? "text-primary" : "text-muted-foreground/40")}
    />
  </div>
);

const cardSurface = (lane: Lane) =>
  lane.key === "photo" ? "border border-slate-700/70 bg-[#0b1220]" : "border border-border bg-card";

/** Stage 1: a stack of three items; the front one is the card that travels. */
const StackStage = ({ lane, status, run, layoutId }: StageProps) => {
  const here = placeOf(status) === "stack";
  const refilled = status === "done"; // next item already waiting
  const slot = "absolute w-[calc(100%_-_16px)] aspect-[4/3] overflow-hidden rounded-md";
  // Back sheets of the text stack stay blank: peeking lines of text look messy
  const backFace = lane.key !== "text" && <Face lane={lane} place="stack" status="ready" run={run} />;
  return (
    <div className="relative pb-4 pr-4">
      <div className="invisible aspect-[4/3] w-full" />
      <div className={cn(slot, cardSurface(lane), "left-0 top-0 opacity-40")}>{backFace}</div>
      <div className={cn(slot, cardSurface(lane), "left-2 top-2 opacity-70")}>{backFace}</div>
      {here && (
        <MovingCard {...{ lane, status, run, layoutId }} place="stack" className={cn(slot, "left-4 top-4 shadow-sm")} />
      )}
      {refilled && (
        <motion.div
          className={cn(slot, cardSurface(lane), "left-4 top-4 shadow-sm")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Face lane={lane} place="stack" status="ready" run={run} />
        </motion.div>
      )}
    </div>
  );
};

/** Stage 2: the scanner, a homepage-style card with viewfinder corners. */
const ScannerStage = ({ lane, status, run, layoutId }: StageProps) => {
  const here = placeOf(status) === "scanner";
  const corner = cn(
    "absolute h-3 w-3 transition-colors duration-300",
    here ? "border-primary" : "border-muted-foreground/30",
  );
  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full rounded-xl border bg-card transition-colors duration-300",
        here ? "border-primary/40" : "border-border",
      )}
    >
      <span className={cn(corner, "left-1.5 top-1.5 rounded-tl-md border-l-2 border-t-2")} />
      <span className={cn(corner, "right-1.5 top-1.5 rounded-tr-md border-r-2 border-t-2")} />
      <span className={cn(corner, "bottom-1.5 left-1.5 rounded-bl-md border-b-2 border-l-2")} />
      <span className={cn(corner, "bottom-1.5 right-1.5 rounded-br-md border-b-2 border-r-2")} />
      {here ? (
        <MovingCard {...{ lane, status, run, layoutId }} place="scanner" className="absolute inset-2.5" />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-muted-foreground/30">
          <ScanLine className="h-6 w-6" />
        </div>
      )}
    </div>
  );
};

/** Stage 3: the agent's reply, with the scanned item attached. */
const AgentStage = ({ lane, status, run, layoutId }: StageProps) => {
  const here = placeOf(status) === "agent";
  const working = status === "think" || status === "answer";
  return (
    <div
      className={cn(
        "ml-1 rounded-xl border bg-card p-2.5 transition-colors duration-300",
        working ? "border-primary/40" : "border-border",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="h-12 w-16 shrink-0">
          {here ? (
            <MovingCard {...{ lane, status, run, layoutId }} place="agent" className="h-12 w-16" />
          ) : (
            // Previous attachment stays, faded, until the next item lands
            <div className={cn("h-full w-full overflow-hidden rounded-md opacity-40", cardSurface(lane))}>
              <Face lane={lane} place="agent" status="done" run={run} />
            </div>
          )}
        </div>
        <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary">
          <Bot className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="mt-2 min-h-[46px] text-[11.5px] leading-snug">
        {status === "think" && (
          <span className="flex gap-1 pt-1.5">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-primary/70"
                animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </span>
        )}
        {status === "answer" && <StreamedText key={run} text={lane.result} />}
        {status === "done" && <p className="text-foreground/85">{lane.result}</p>}
        {/* Previous reply stays, faded, while the next item is scanned: no flashing placeholders */}
        {(status === "ready" || status === "load" || status === "scan" || status === "send") && (
          <p className="text-foreground/35">{lane.result}</p>
        )}
      </div>
    </div>
  );
};

/* ---------- The travelling item ---------- */

type FaceProps = { lane: Lane; place: Place; status: Status; run: number };

const MovingCard = ({ layoutId, className, ...face }: FaceProps & { layoutId: string; className?: string }) => (
  <motion.div
    layoutId={layoutId}
    transition={MOVE}
    className={cn("overflow-hidden", cardSurface(face.lane), className)}
    style={{ borderRadius: 6 }}
  >
    <Face {...face} />
  </motion.div>
);

const Face = ({ lane, ...p }: FaceProps) =>
  lane.key === "photo" ? <PhotoFace {...p} /> : lane.key === "text" ? <TextFace {...p} /> : <SignalFace {...p} />;

type FaceInner = Omit<FaceProps, "lane">;

/* Photo */

const PhotoFace = ({ place, status, run }: FaceInner) => {
  const scanning = place === "scanner" && status === "scan";
  return (
    <div className="relative h-full w-full">
      <ChestXRay roi={place === "agent" ? "on" : scanning ? "reveal" : "off"} run={run} />
      {scanning && (
        <motion.div
          key={`beam-${run}`}
          className="pointer-events-none absolute inset-x-0 h-2/5 border-b border-cyan-300 bg-gradient-to-b from-transparent to-cyan-400/25 shadow-[0_6px_14px_-4px_rgba(34,211,238,0.7)]"
          initial={{ top: "-40%" }}
          animate={{ top: "100%" }}
          transition={{ duration: SCAN_S, ease: "linear" }}
        />
      )}
    </div>
  );
};

/** Stylised frontal chest radiograph with an optional ROI box. */
const ChestXRay = ({ roi, run }: { roi: "off" | "reveal" | "on"; run: number }) => {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id={`${uid}-body`} cx="50%" cy="58%" r="58%">
          <stop offset="0%" stopColor="#a7b4c6" stopOpacity="0.6" />
          <stop offset="70%" stopColor="#64748b" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0b1220" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>
      <ellipse cx="60" cy="56" rx="54" ry="46" fill={`url(#${uid}-body)`} />
      <g filter={`url(#${uid}-soft)`}>
        <path d="M54 20 C42 19 31 31 28.5 50 C27 63 30 75 37 77 C45 79 51 73 53 64 Z" fill="#0b1220" fillOpacity="0.8" />
        <path d="M66 20 C78 19 89 31 91.5 50 C93 63 90 75 83 77 C75 79 69 73 67 64 Z" fill="#0b1220" fillOpacity="0.8" />
        <path d="M58 50 C66 46 78 52 79 64 C80 72 72 77 63 75 C57 74 55 66 58 50 Z" fill="#94a3b8" fillOpacity="0.4" />
        <ellipse cx="38" cy="64" rx="8" ry="6" fill="#cbd5e1" fillOpacity="0.32" />
        <rect x="56.5" y="4" width="7" height="86" rx="3.5" fill="#e2e8f0" fillOpacity="0.3" />
      </g>
      <g fill="none" stroke="#e2e8f0" strokeOpacity="0.22" strokeWidth="1.3" strokeLinecap="round">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const y = 24 + i * 8.5;
          return (
            <g key={i}>
              <path d={`M56 ${y} C46 ${y - 7} 33 ${y - 3} 27 ${y + 7}`} />
              <path d={`M64 ${y} C74 ${y - 7} 87 ${y - 3} 93 ${y + 7}`} />
            </g>
          );
        })}
        <path d="M57 17 C49 13 38 13 29 18" strokeOpacity="0.35" strokeWidth="1.8" />
        <path d="M63 17 C71 13 82 13 91 18" strokeOpacity="0.35" strokeWidth="1.8" />
      </g>
      {roi !== "off" && (
        <motion.rect
          key={`roi-${run}-${roi}`}
          x="27"
          y="54"
          width="22"
          height="19"
          rx="2"
          fill="#22d3ee"
          fillOpacity="0.08"
          stroke="#22d3ee"
          strokeWidth="1.4"
          strokeDasharray="3 2"
          initial={roi === "reveal" ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: roi === "reveal" ? SCAN_S * 0.7 : 0, duration: 0.4 }}
        />
      )}
    </svg>
  );
};

/* Text */

const TEXT: { t: string; tag?: "ORG" | "PER" }[] = [
  { t: "NIMISHES Lab", tag: "ORG" },
  { t: ": " },
  { t: "Nishi", tag: "PER" },
  { t: ", " },
  { t: "Shovo", tag: "PER" },
  { t: " and " },
  { t: "Swarnali", tag: "PER" },
  { t: " build agentic AI." },
];
const ENTITY_COUNT = TEXT.filter((s) => s.tag).length;

const TextFace = ({ place, status, run }: FaceInner) => {
  if (place === "agent") return <DocLines />;
  if (place === "stack") {
    return (
      <div className="h-full w-full px-1.5 py-1.5">
        <p className="text-[8px] leading-[1.4] text-foreground/70">
          {TEXT.map((s, i) => (
            <span key={i} className={s.tag ? "font-medium text-foreground" : undefined}>
              {s.t}
            </span>
          ))}
        </p>
      </div>
    );
  }
  const scanning = status === "scan";
  let k = 0;
  return (
    <div className="relative h-full w-full px-2 py-1.5">
      <p className="text-[10.5px] leading-[1.6] text-foreground/75">
        {TEXT.map((s, i) => {
          if (!s.tag) return <span key={i}>{s.t}</span>;
          const delay = scanning ? ((k++ + 0.6) / ENTITY_COUNT) * SCAN_S * 0.9 : 0;
          return <Entity key={`${i}-${run}-${scanning}`} text={s.t} org={s.tag === "ORG"} on={scanning} delay={delay} />;
        })}
      </p>
      {scanning && (
        <motion.div
          key={`beam-${run}`}
          className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-violet-400/25 to-transparent"
          initial={{ left: "-20%" }}
          animate={{ left: "110%" }}
          transition={{ duration: SCAN_S, ease: "linear" }}
        />
      )}
    </div>
  );
};

/** Named entity, highlighted in turn as the scan passes over it. */
const Entity = ({ text, org, on, delay }: { text: string; org: boolean; on: boolean; delay: number }) => {
  const off = { backgroundColor: "rgba(0, 0, 0, 0)" };
  const lit = { backgroundColor: org ? "rgba(14, 165, 233, 0.18)" : "rgba(139, 92, 246, 0.18)" };
  return (
    <motion.span
      className="whitespace-nowrap rounded-[3px] px-[2px] font-medium text-foreground"
      initial={off}
      animate={on ? lit : off}
      transition={{ delay, duration: 0.35 }}
    >
      {text}
    </motion.span>
  );
};

/** Attachment thumbnail of the tagged note: text lines with the entity colours. */
const DocLines = () => (
  <div className="flex h-full w-full flex-col justify-center gap-[9%] px-[12%]">
    {[0.9, 0.7, 0.85, 0.55].map((w, i) => (
      <div key={i} className="relative h-[8%] rounded-full bg-muted-foreground/20" style={{ width: `${w * 100}%` }}>
        {i < 3 && (
          <div
            className={cn("absolute inset-y-0 rounded-full", i === 0 ? "bg-sky-500/70" : "bg-violet-500/70")}
            style={{ left: `${[0, 30, 10][i]}%`, width: `${[45, 30, 40][i]}%` }}
          />
        )}
      </div>
    ))}
  </div>
);

/* Signal: two P-QRS-T beats in a 120 x 90 box */

const ECG_W = 120;
const ECG_H = 90;
const BASE = 58;
const BEAT_W = 56;
const beat = (x: number, w: number, y: number) =>
  [
    `L ${x + w * 0.08} ${y}`,
    `Q ${x + w * 0.14} ${y - 12} ${x + w * 0.2} ${y}`, // P
    `L ${x + w * 0.3} ${y} L ${x + w * 0.34} ${y + 5} L ${x + w * 0.39} ${y - 34} L ${x + w * 0.44} ${y + 10} L ${x + w * 0.48} ${y}`, // QRS
    `L ${x + w * 0.58} ${y} Q ${x + w * 0.68} ${y - 18} ${x + w * 0.78} ${y}`, // T
    `L ${x + w} ${y}`,
  ].join(" ");
const ECG_PATH = `M 0 ${BASE} ${[0, 1].map((i) => beat(4 + i * BEAT_W, BEAT_W, BASE)).join(" ")} L ${ECG_W} ${BASE}`;
const R_PEAKS = [0, 1].map((i) => 4 + i * BEAT_W + 0.39 * BEAT_W);
const ECG_GRID =
  "linear-gradient(hsl(350 80% 60% / 0.12) 1px, transparent 1px), linear-gradient(90deg, hsl(350 80% 60% / 0.12) 1px, transparent 1px)";

const SignalFace = ({ place, status, run }: FaceInner) => {
  const uid = useId().replace(/:/g, "");
  const scanning = place === "scanner" && status === "scan";
  const traced = place === "agent";
  return (
    <div className="relative h-full w-full" style={{ backgroundImage: ECG_GRID, backgroundSize: "7px 7px" }}>
      <svg viewBox={`0 0 ${ECG_W} ${ECG_H}`} className="relative h-full w-full">
        <defs>
          <clipPath id={`${uid}-reveal`}>
            {scanning ? (
              <motion.rect
                key={`reveal-${run}`}
                x="0"
                y="0"
                height={ECG_H}
                initial={{ width: 0 }}
                animate={{ width: ECG_W }}
                transition={{ duration: SCAN_S, ease: "linear" }}
              />
            ) : (
              <rect x="0" y="0" width={traced ? ECG_W : 0} height={ECG_H} />
            )}
          </clipPath>
        </defs>
        <path d={ECG_PATH} fill="none" stroke="currentColor" className="text-muted-foreground/40" strokeWidth="1.6" strokeLinejoin="round" />
        <path
          d={ECG_PATH}
          fill="none"
          className="stroke-rose-600 dark:stroke-rose-400"
          strokeWidth="1.9"
          strokeLinejoin="round"
          clipPath={`url(#${uid}-reveal)`}
        />
        {(scanning || traced) &&
          R_PEAKS.map((x, i) => (
            <motion.circle
              key={`${i}-${run}-${place}`}
              cx={x}
              cy={BASE - 34}
              r="2.6"
              className="fill-rose-600 dark:fill-rose-400"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              initial={scanning ? { opacity: 0, scale: 0 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: scanning ? (x / ECG_W) * SCAN_S : 0, duration: 0.25 }}
            />
          ))}
        {scanning && (
          <motion.line
            key={`cursor-${run}`}
            y1="0"
            y2={ECG_H}
            className="stroke-rose-500"
            strokeWidth="1.2"
            initial={{ x1: 0, x2: 0 }}
            animate={{ x1: ECG_W, x2: ECG_W }}
            transition={{ duration: SCAN_S, ease: "linear" }}
          />
        )}
      </svg>
    </div>
  );
};

/* ---------- Agent reply ---------- */

/** Reveals a reply word by word, like a streamed chat response. */
const StreamedText = ({ text }: { text: string }) => {
  const words = text.split(" ");
  return (
    <motion.p
      className="text-foreground/85"
      initial="hidden"
      animate="shown"
      variants={{ shown: { transition: { staggerChildren: Math.min(0.04, 0.45 / words.length) } } }}
    >
      {words.map((w, i) => (
        <motion.span key={i} variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </motion.p>
  );
};

export default AgentPipelineVisual;
