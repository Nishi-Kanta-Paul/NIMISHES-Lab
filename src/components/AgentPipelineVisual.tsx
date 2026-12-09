import { Fragment, useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Bot, Flag, ScanLine, ShieldCheck, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Hero figure: "quick to see, slow to trust" drawn as a pipeline.
 * Three lanes (chest X-ray, sleep EEG, ECG) pass through four stages:
 *   input stack -> perception (scan) -> agent reply -> consistency check
 * The input item is one shared-layout element (framer-motion layoutId), so it
 * visibly travels from stage to stage.
 *
 * One lane runs at a time while the other two stay dimmed. After LOOPS passes
 * over the three lanes the figure settles on its final state; hovering it plays
 * one more pass. It pauses while off screen.
 *
 * Decorative, so hidden from assistive technology. With reduced motion it
 * shows the settled state without moving.
 */

/* ---------- Content ---------- */

type LaneKey = "xray" | "eeg" | "ecg";
type Verdict = "verified" | "review";
type Lane = { key: LaneKey; modality: string; result: string; verdict: Verdict; reason: string };

const LANES: Lane[] = [
  {
    key: "xray",
    modality: "Chest X-ray",
    result: "Right lower-zone opacity, p\u00a0=\u00a00.91.",
    verdict: "verified",
    reason: "Tool and reasoner agree",
  },
  {
    key: "eeg",
    modality: "Sleep EEG",
    result: "Stage N2, spindle at 14\u00a0s (p\u00a0=\u00a00.58).",
    verdict: "review",
    reason: "Tool and reasoner disagree",
  },
  {
    key: "ecg",
    modality: "ECG lead II",
    result: "Sinus rhythm, 72 bpm. No arrhythmia.",
    verdict: "verified",
    reason: "Consistent across beats",
  },
];

const VERDICTS: Record<Verdict, { label: string; icon: LucideIcon; text: string; chip: string; border: string }> = {
  verified: {
    label: "Verified",
    icon: ShieldCheck,
    text: "text-emerald-700 dark:text-emerald-400",
    chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    border: "border-emerald-600/35 dark:border-emerald-400/30",
  },
  review: {
    label: "Review",
    icon: Flag,
    text: "text-amber-700 dark:text-amber-400",
    chip: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    border: "border-amber-600/45 dark:border-amber-400/35",
  },
};

type Stage = "input" | "perception" | "agent" | "check";

const STAGES: { key: Stage; label: string }[] = [
  { key: "input", label: "Input" },
  { key: "perception", label: "Perception" },
  { key: "agent", label: "Agent" },
  { key: "check", label: "Check" },
];

/* stack | line | perception | line | agent | line | check */
const COLUMNS =
  "grid-cols-[minmax(0,0.85fr)_20px_minmax(0,1fr)_20px_minmax(0,1.3fr)_20px_minmax(0,0.95fr)]";

/* ---------- Clock ---------- */

type Phase = "ready" | "load" | "scan" | "send" | "think" | "answer" | "check" | "rest";
type Status = Exclude<Phase, "rest"> | "done";
type Place = "stack" | "scanner" | "agent";

const ORDER: Phase[] = ["ready", "load", "scan", "send", "think", "answer", "check", "rest"];
const DURATION: Record<Phase, number> = {
  ready: 280, // item waits on top of the stack
  load: 340, // item travels to the scanner
  scan: 1000,
  send: 340, // item travels to the agent
  think: 420,
  answer: 720,
  check: 1000,
  rest: 1400, // verdict stays on screen before the next lane starts
};
const CYCLE = ORDER.reduce((sum, p) => sum + DURATION[p], 0); // 5.5 s per lane
const LOOPS = 2; // passes over all three lanes before the figure settles
const START = -700; // let the figure fade in before the first item moves
const SCAN_S = DURATION.scan / 1000;
const CHECK_S = DURATION.check / 1000;
const MOVE = { layout: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const } };

type LaneState = { status: Status; run: number };
type Pipeline = { lanes: LaneState[]; active: number | null; stopped: boolean; next: number };

const SETTLED: Pipeline = {
  lanes: LANES.map(() => ({ status: "done", run: 0 })),
  active: null,
  stopped: true,
  next: 0,
};

const phaseAt = (r: number): { phase: Phase; next: number } => {
  for (const p of ORDER) {
    if (r < DURATION[p]) return { phase: p, next: DURATION[p] - r };
    r -= DURATION[p];
  }
  return { phase: "rest", next: 1 };
};

/** Runs lane j has finished before lane-cycle k starts (lanes take turns). */
const finished = (k: number, j: number) => (k > j ? Math.floor((k - 1 - j) / LANES.length) + 1 : 0);

/** The whole figure at pipeline time t, when `limit` lane-cycles are allowed. */
const pipelineAt = (t: number, limit: number): Pipeline => {
  if (t < 0) return { lanes: SETTLED.lanes, active: null, stopped: false, next: -t };
  const k = Math.floor(t / CYCLE);
  if (k >= limit) {
    return { lanes: LANES.map((_, j) => ({ status: "done", run: finished(limit, j) })), active: null, stopped: true, next: 0 };
  }
  const active = k % LANES.length;
  const { phase, next } = phaseAt(t % CYCLE);
  const lanes = LANES.map(
    (_, j): LaneState =>
      j === active
        ? { status: phase === "rest" ? "done" : phase, run: Math.floor(k / LANES.length) + 1 }
        : { status: "done", run: finished(k, j) },
  );
  return { lanes, active, stopped: false, next };
};

const placeOf = (status: Status): Place =>
  status === "ready" ? "stack" : status === "load" || status === "scan" ? "scanner" : "agent";

const stageOf = (status: Status): Stage =>
  status === "ready"
    ? "input"
    : status === "load" || status === "scan"
      ? "perception"
      : status === "check" || status === "done"
        ? "check"
        : "agent";

/* ---------- Figure ---------- */

const AgentPipelineVisual = ({ className }: { className?: string }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });

  // One pipeline clock; it only advances while the figure is on screen.
  const [t, setT] = useState(START);
  const [limit, setLimit] = useState(LOOPS * LANES.length);
  const p = reduceMotion ? SETTLED : pipelineAt(t, limit);
  const running = !reduceMotion && inView && !p.stopped;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setT((prev) => prev + p.next), p.next);
    return () => window.clearTimeout(id);
  }, [t, running, p.next]);

  // Once settled, hovering the figure plays one more pass.
  const replay = () => {
    if (!reduceMotion && p.stopped) setLimit((l) => l + LANES.length);
  };

  const activeStage = p.active === null ? null : stageOf(p.lanes[p.active].status);

  return (
    <div ref={ref} className={cn("relative w-full", className)} aria-hidden="true" onMouseEnter={replay}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Stage labels; the one in progress is marked */}
        <div className={cn("grid border-b pb-3", COLUMNS)}>
          {STAGES.map((s, i) => {
            const on = activeStage === s.key;
            return (
              <Fragment key={s.key}>
                {i > 0 && <span />}
                <p
                  className={cn(
                    "eyebrow flex items-center gap-1.5 whitespace-nowrap transition-colors duration-300",
                    on && "text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "h-1 w-1 shrink-0 bg-primary transition-opacity duration-300",
                      on ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {s.label}
                </p>
              </Fragment>
            );
          })}
        </div>

        <div className="mt-5 space-y-3.5">
          {LANES.map((lane, i) => {
            const { status, run } = p.lanes[i];
            const card = { lane, status, run, layoutId: `${lane.key}-item-${run}` };
            const dim = p.active !== null && p.active !== i;
            return (
              <div
                key={lane.key}
                className={cn("grid h-[100px] transition-opacity duration-500", COLUMNS, dim && "opacity-40")}
              >
                <StackStage {...card} />
                <Connector on={status === "load"} />
                <ScannerStage {...card} />
                <Connector on={status === "send"} />
                <AgentStage {...card} />
                <Connector on={status === "check"} />
                <CheckStage {...card} />
              </div>
            );
          })}
        </div>

      </motion.div>
    </div>
  );
};

/* ---------- Stages ---------- */

type StageProps = { lane: Lane; status: Status; run: number; layoutId: string };

/** Hairline between stages; a dot runs along it while something moves across. */
const Connector = ({ on }: { on: boolean }) => (
  <div className="relative">
    <div
      className={cn(
        "absolute inset-x-[3px] top-1/2 h-px transition-colors duration-300",
        on ? "bg-primary/60" : "bg-border",
      )}
    />
    {on && (
      <motion.span
        className="absolute top-1/2 -mt-[3px] h-1.5 w-1.5 rounded-full bg-primary"
        initial={{ left: "0%", opacity: 0 }}
        animate={{ left: "70%", opacity: [0, 1, 1, 0] }}
        transition={{ duration: 0.34, ease: "easeInOut" }}
      />
    )}
  </div>
);

const surface = (lane: Lane) =>
  lane.key === "xray" ? "border border-slate-700/60 bg-slate-800" : "border border-border bg-card";

const SHEET = "absolute overflow-hidden rounded-md";
const FRONT = "left-3 top-3 right-0 bottom-0";

/** Stage 1: a stack of three items; the front one is the card that travels. */
const StackStage = ({ lane, status, run, layoutId }: StageProps) => {
  const here = placeOf(status) === "stack";
  const refilled = status === "done"; // next item already waiting
  const face = <Face lane={lane} place="stack" status="ready" run={run} />;
  // Back sheets of the EEG stack stay blank: peeking traces look messy
  const backFace = lane.key !== "eeg" && face;
  return (
    <div className="relative h-full">
      <div className={cn(SHEET, "bottom-3 left-0 right-3 top-0 opacity-35", surface(lane))}>{backFace}</div>
      <div className={cn(SHEET, "inset-1.5 opacity-65", surface(lane))}>{backFace}</div>
      {here && (
        <MovingCard {...{ lane, status, run, layoutId }} place="stack" className={cn(SHEET, FRONT, "shadow-sm")} />
      )}
      {refilled && (
        <motion.div
          className={cn(SHEET, FRONT, "shadow-sm", surface(lane))}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {face}
        </motion.div>
      )}
    </div>
  );
};

/** Stage 2: perception, a viewfinder; idle it names the lane's modality. */
const ScannerStage = ({ lane, status, run, layoutId }: StageProps) => {
  const here = placeOf(status) === "scanner";
  const corner = cn(
    "absolute h-2.5 w-2.5 transition-colors duration-300",
    here ? "border-primary" : "border-muted-foreground/30",
  );
  return (
    <div
      className={cn(
        "relative h-full rounded-md border bg-card transition-colors duration-300",
        here ? "border-primary/50" : "border-border",
      )}
    >
      <span className={cn(corner, "left-1 top-1 border-l-[1.5px] border-t-[1.5px]")} />
      <span className={cn(corner, "right-1 top-1 border-r-[1.5px] border-t-[1.5px]")} />
      <span className={cn(corner, "bottom-1 left-1 border-b-[1.5px] border-l-[1.5px]")} />
      <span className={cn(corner, "bottom-1 right-1 border-b-[1.5px] border-r-[1.5px]")} />
      {here ? (
        <MovingCard {...{ lane, status, run, layoutId }} place="scanner" className="absolute inset-2.5" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <ScanLine className="h-4 w-4 text-muted-foreground/35" />
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground/80">
            {lane.modality}
          </span>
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
        "flex h-full flex-col rounded-md border bg-card p-2 transition-colors duration-300",
        working ? "border-primary/50" : "border-border",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="h-8 w-11 shrink-0">
          {here ? (
            <MovingCard {...{ lane, status, run, layoutId }} place="agent" className="h-8 w-11" />
          ) : (
            // Previous attachment stays, faded, until the next item lands
            <div className={cn("h-full w-full overflow-hidden rounded-md opacity-40", surface(lane))}>
              <Face lane={lane} place="agent" status="done" run={run} />
            </div>
          )}
        </div>
        <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/10 text-primary">
          <Bot className="h-3 w-3" />
        </span>
      </div>

      <div className="mt-1.5 text-[11px] leading-[1.35]">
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
        {(status === "check" || status === "done") && <p className="text-foreground/85">{lane.result}</p>}
        {/* Previous reply stays, faded, while the next item is scanned: no flashing placeholders */}
        {(status === "ready" || status === "load" || status === "scan" || status === "send") && (
          <p className="text-foreground/35">{lane.result}</p>
        )}
      </div>
    </div>
  );
};

/** Stage 4: the check. Two channels are compared, then a verdict is shown. */
const CheckStage = ({ lane, status }: StageProps) => {
  const checking = status === "check";
  const done = status === "done";
  const v = VERDICTS[lane.verdict];
  return (
    <div
      className={cn(
        "h-full rounded-md border bg-card p-2 transition-colors duration-300",
        checking ? "border-primary/50" : done ? v.border : "border-border",
      )}
    >
      {checking ? (
        <div>
          <p className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-foreground">Checking</p>
          <div className="mt-2.5 space-y-2">
            {["Tool", "Reasoner"].map((label, i) => (
              <div key={label}>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
                <div className="mt-1 h-[3px] overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: CHECK_S * 0.5, delay: 0.12 + i * CHECK_S * 0.25, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // The previous verdict stays, faded, while the next item is on its way
        <div className={cn("transition-opacity duration-300", done ? "opacity-100" : "opacity-35")}>
          <motion.div
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <span className={cn("grid h-5 w-5 place-items-center rounded-full", v.chip)}>
              <v.icon className="h-3 w-3" />
            </span>
            <p className={cn("mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em]", v.text)}>
              {v.label}
            </p>
            <p className="mt-0.5 text-[10.5px] leading-[1.35] text-muted-foreground">{lane.reason}</p>
          </motion.div>
        </div>
      )}
    </div>
  );
};

/* ---------- The travelling item ---------- */

type FaceProps = { lane: Lane; place: Place; status: Status; run: number };

const MovingCard = ({ layoutId, className, ...face }: FaceProps & { layoutId: string; className?: string }) => (
  <motion.div
    layoutId={layoutId}
    transition={MOVE}
    className={cn("overflow-hidden", surface(face.lane), className)}
    style={{ borderRadius: 6 }}
  >
    <Face {...face} />
  </motion.div>
);

const Face = ({ lane, ...p }: FaceProps) =>
  lane.key === "xray" ? <XRayFace {...p} /> : lane.key === "eeg" ? <EegFace {...p} /> : <EcgFace {...p} />;

type FaceInner = Omit<FaceProps, "lane">;

/* Chest X-ray */

const XRayFace = ({ place, status, run }: FaceInner) => {
  const scanning = place === "scanner" && status === "scan";
  return (
    <div className="relative h-full w-full">
      <ChestXRay roi={place === "agent" ? "on" : scanning ? "reveal" : "off"} run={run} />
      {scanning && (
        <motion.div
          key={`beam-${run}`}
          className="pointer-events-none absolute inset-x-0 h-2/5 border-b border-sky-300 bg-gradient-to-b from-transparent to-sky-400/25 shadow-[0_6px_14px_-4px_rgba(56,189,248,0.6)]"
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
          <stop offset="0%" stopColor="#b6c2d3" stopOpacity="0.6" />
          <stop offset="70%" stopColor="#64748b" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>
      <ellipse cx="60" cy="56" rx="54" ry="46" fill={`url(#${uid}-body)`} />
      <g filter={`url(#${uid}-soft)`}>
        <path d="M54 20 C42 19 31 31 28.5 50 C27 63 30 75 37 77 C45 79 51 73 53 64 Z" fill="#0f172a" fillOpacity="0.75" />
        <path d="M66 20 C78 19 89 31 91.5 50 C93 63 90 75 83 77 C75 79 69 73 67 64 Z" fill="#0f172a" fillOpacity="0.75" />
        <path d="M58 50 C66 46 78 52 79 64 C80 72 72 77 63 75 C57 74 55 66 58 50 Z" fill="#94a3b8" fillOpacity="0.4" />
        <ellipse cx="38" cy="64" rx="8" ry="6" fill="#cbd5e1" fillOpacity="0.32" />
        <rect x="56.5" y="4" width="7" height="86" rx="3.5" fill="#e2e8f0" fillOpacity="0.3" />
      </g>
      <g fill="none" stroke="#e2e8f0" strokeOpacity="0.24" strokeWidth="1.3" strokeLinecap="round">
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
          fill="#38bdf8"
          fillOpacity="0.1"
          stroke="#38bdf8"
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

/* Sleep EEG: one 30-s epoch with a sleep spindle, in a 120 x 90 box */

const SIG_W = 120;
const SIG_H = 90;
const EEG_BASE = 46;
const SPINDLE = { x: 57, width: 26 };
const eegY = (x: number) => {
  const envelope = Math.exp(-((x - 70) ** 2) / 60);
  return (
    EEG_BASE +
    7 * Math.sin(x * 0.42) +
    4.5 * Math.sin(x * 1.07 + 1.3) +
    2.5 * Math.sin(x * 2.3 + 0.4) +
    9 * envelope * Math.sin(x * 2.6)
  );
};
const EEG_PATH = Array.from({ length: 161 }, (_, i) => {
  const x = i * 0.75;
  return `${i ? "L" : "M"} ${x.toFixed(2)} ${eegY(x).toFixed(2)}`;
}).join(" ");

const EegFace = ({ place, status, run }: FaceInner) => {
  const uid = useId().replace(/:/g, "");
  const scanning = place === "scanner" && status === "scan";
  const traced = place === "agent";
  return (
    <svg viewBox={`0 0 ${SIG_W} ${SIG_H}`} className="h-full w-full">
      <defs>
        <clipPath id={`${uid}-reveal`}>
          {scanning ? (
            <motion.rect
              key={`reveal-${run}`}
              x="0"
              y="0"
              height={SIG_H}
              initial={{ width: 0 }}
              animate={{ width: SIG_W }}
              transition={{ duration: SCAN_S, ease: "linear" }}
            />
          ) : (
            <rect x="0" y="0" width={traced ? SIG_W : 0} height={SIG_H} />
          )}
        </clipPath>
      </defs>
      <line x1="0" x2={SIG_W} y1={EEG_BASE} y2={EEG_BASE} className="stroke-muted-foreground/20" strokeDasharray="2 3" />
      {(scanning || traced) && (
        <motion.rect
          key={`spindle-${run}-${place}`}
          x={SPINDLE.x}
          y="18"
          width={SPINDLE.width}
          height="56"
          rx="2"
          className="fill-violet-500/10 stroke-violet-500"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          initial={scanning ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: scanning ? ((SPINDLE.x + SPINDLE.width) / SIG_W) * SCAN_S : 0, duration: 0.3 }}
        />
      )}
      <path d={EEG_PATH} fill="none" className="stroke-muted-foreground/45" strokeWidth="1.3" strokeLinejoin="round" />
      <path
        d={EEG_PATH}
        fill="none"
        className="stroke-violet-600 dark:stroke-violet-400"
        strokeWidth="1.5"
        strokeLinejoin="round"
        clipPath={`url(#${uid}-reveal)`}
      />
      {scanning && (
        <motion.line
          key={`cursor-${run}`}
          y1="0"
          y2={SIG_H}
          className="stroke-violet-500"
          strokeWidth="1.2"
          initial={{ x1: 0, x2: 0 }}
          animate={{ x1: SIG_W, x2: SIG_W }}
          transition={{ duration: SCAN_S, ease: "linear" }}
        />
      )}
    </svg>
  );
};

/* ECG: two P-QRS-T beats in a 120 x 90 box */

const ECG_BASE = 58;
const BEAT_W = 56;
const beat = (x: number, w: number, y: number) =>
  [
    `L ${x + w * 0.08} ${y}`,
    `Q ${x + w * 0.14} ${y - 12} ${x + w * 0.2} ${y}`, // P
    `L ${x + w * 0.3} ${y} L ${x + w * 0.34} ${y + 5} L ${x + w * 0.39} ${y - 34} L ${x + w * 0.44} ${y + 10} L ${x + w * 0.48} ${y}`, // QRS
    `L ${x + w * 0.58} ${y} Q ${x + w * 0.68} ${y - 18} ${x + w * 0.78} ${y}`, // T
    `L ${x + w} ${y}`,
  ].join(" ");
const ECG_PATH = `M 0 ${ECG_BASE} ${[0, 1].map((i) => beat(4 + i * BEAT_W, BEAT_W, ECG_BASE)).join(" ")} L ${SIG_W} ${ECG_BASE}`;
const R_PEAKS = [0, 1].map((i) => 4 + i * BEAT_W + 0.39 * BEAT_W);
const ECG_GRID =
  "linear-gradient(hsl(350 80% 60% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(350 80% 60% / 0.1) 1px, transparent 1px)";

const EcgFace = ({ place, status, run }: FaceInner) => {
  const uid = useId().replace(/:/g, "");
  const scanning = place === "scanner" && status === "scan";
  const traced = place === "agent";
  return (
    <div className="relative h-full w-full" style={{ backgroundImage: ECG_GRID, backgroundSize: "7px 7px" }}>
      <svg viewBox={`0 0 ${SIG_W} ${SIG_H}`} className="relative h-full w-full">
        <defs>
          <clipPath id={`${uid}-reveal`}>
            {scanning ? (
              <motion.rect
                key={`reveal-${run}`}
                x="0"
                y="0"
                height={SIG_H}
                initial={{ width: 0 }}
                animate={{ width: SIG_W }}
                transition={{ duration: SCAN_S, ease: "linear" }}
              />
            ) : (
              <rect x="0" y="0" width={traced ? SIG_W : 0} height={SIG_H} />
            )}
          </clipPath>
        </defs>
        <path
          d={ECG_PATH}
          fill="none"
          stroke="currentColor"
          className="text-muted-foreground/40"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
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
              cy={ECG_BASE - 34}
              r="2.6"
              className="fill-rose-600 dark:fill-rose-400"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              initial={scanning ? { opacity: 0, scale: 0 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: scanning ? (x / SIG_W) * SCAN_S : 0, duration: 0.25 }}
            />
          ))}
        {scanning && (
          <motion.line
            key={`cursor-${run}`}
            y1="0"
            y2={SIG_H}
            className="stroke-rose-500"
            strokeWidth="1.2"
            initial={{ x1: 0, x2: 0 }}
            animate={{ x1: SIG_W, x2: SIG_W }}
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
