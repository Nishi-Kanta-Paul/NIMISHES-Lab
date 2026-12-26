import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SectionHead, TextLink } from "@/components/editorial";

/** Affiliations from the active Co-authors & Mentors group on the People page. */
const institutions = [
  { name: "University of Cassino and Southern Lazio", logo: "unicas.svg", href: "https://www.unicas.it/" },
  { name: "Université d’Évry – Paris-Saclay", logo: "evry.png", href: "https://www.univ-evry.fr/" },
  { name: "HES-SO Valais-Wallis", logo: "hes-so.svg", href: "https://www.hevs.ch/en/" },
  { name: "University of Geneva", logo: "unige.png", href: "https://www.unige.ch/" },
  { name: "Khalifa University", logo: "ku.png", href: "https://www.ku.ac.ae/" },
  { name: "Washington State University", logo: "wsu.svg", href: "https://wsu.edu/" },
  { name: "Merit Network, University of Michigan", logo: "merit.webp", href: "https://www.merit.edu/" },
  { name: "American University of Sharjah", logo: "aus.png", href: "https://www.aus.edu/" },
  { name: "Texas Tech University", logo: "ttu.png", href: "https://www.ttu.edu/" },
  { name: "University of South Florida", logo: "usf.png", href: "https://www.usf.edu/" },
  { name: "University of Hyogo", logo: "hyogo.svg", href: "https://www.u-hyogo.ac.jp/english/" },
  { name: "Toronto Metropolitan University", logo: "tmu.png", href: "https://www.torontomu.ca/" },
];

const CollaboratorNetwork = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const moveRef = useRef<(direction: number) => void>(() => {});
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = !("IntersectionObserver" in window);
    let interacting = false;
    let frame: number | null = null;
    let lastTime: number | null = null;
    let position = track.scrollLeft;
    let cycleWidth = 0;
    let interactionTimer: number;
    let settleTimer: number;
    let focusTimer: number;
    const speed = 28;

    function normalize() {
      if (cycleWidth > 0 && track.scrollLeft >= cycleWidth) track.scrollLeft -= cycleWidth;
    }

    function measure() {
      cycleWidth = (track.children[institutions.length] as HTMLElement).offsetLeft - (track.children[0] as HTMLElement).offsetLeft;
      normalize();
      position = track.scrollLeft;
    }

    function stop() {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      lastTime = null;
    }

    function animate(time: number) {
      if (lastTime !== null && cycleWidth > 0) {
        // Negative scroll moves the logos right; the second copy hides the seam.
        position = (position - Math.min(time - lastTime, 64) * speed / 1000 + cycleWidth) % cycleWidth;
        track.scrollLeft = position;
      }
      lastTime = time;
      frame = window.requestAnimationFrame(animate);
    }

    function refresh() {
      stop();
      const keyboardFocus = track.contains(document.activeElement) && document.activeElement?.matches(":focus-visible");
      if (playing && visible && !interacting && !keyboardFocus && !document.hidden) {
        normalize();
        position = track.scrollLeft;
        frame = window.requestAnimationFrame(animate);
      }
    }

    function suspend() {
      window.clearTimeout(interactionTimer);
      interacting = true;
      refresh();
    }

    function resume() {
      window.clearTimeout(interactionTimer);
      interactionTimer = window.setTimeout(() => { interacting = false; refresh(); }, 900);
    }

    function move(direction: number) {
      suspend();
      normalize();
      const step = (track.children[1] as HTMLElement).offsetLeft - (track.children[0] as HTMLElement).offsetLeft;
      let target = track.scrollLeft + direction * step;
      if (target < 0) {
        track.scrollLeft += cycleWidth;
        target += cycleWidth;
      }
      track.scrollTo({ left: target, behavior: motion.matches ? "instant" : "smooth" });
      setAnnouncement(`Showing ${institutions[Math.round(target / step) % institutions.length].name}`);
      resume();
    }
    moveRef.current = move;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }
    };
    const onScroll = () => {
      window.clearTimeout(settleTimer);
      if (frame === null) settleTimer = window.setTimeout(normalize, 120);
    };
    const onRelease = () => { if (interacting) resume(); };
    const onWheel = (event: WheelEvent) => { if (event.deltaX || event.shiftKey) { suspend(); resume(); } };
    const onFocusOut = () => { window.clearTimeout(focusTimer); focusTimer = window.setTimeout(refresh, 0); };
    const onMotion = () => { if (motion.matches) setPlaying(false); };

    track.addEventListener("keydown", onKeyDown);
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("pointerdown", suspend, { passive: true });
    track.addEventListener("wheel", onWheel, { passive: true });
    track.addEventListener("focusin", refresh);
    track.addEventListener("focusout", onFocusOut);
    window.addEventListener("pointerup", onRelease, { passive: true });
    window.addEventListener("pointercancel", onRelease, { passive: true });
    document.addEventListener("visibilitychange", refresh);
    motion.addEventListener("change", onMotion);

    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    }) : null;
    observer?.observe(section);
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(track);
    window.addEventListener("resize", measure);
    measure();
    refresh();

    return () => {
      stop();
      window.clearTimeout(interactionTimer);
      window.clearTimeout(settleTimer);
      window.clearTimeout(focusTimer);
      observer?.disconnect();
      resizeObserver?.disconnect();
      track.removeEventListener("keydown", onKeyDown);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerdown", suspend);
      track.removeEventListener("wheel", onWheel);
      track.removeEventListener("focusin", refresh);
      track.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", refresh);
      motion.removeEventListener("change", onMotion);
      moveRef.current = () => {};
    };
  }, [playing]);

  const controlClass = "inline-flex size-10 items-center justify-center rounded-full border bg-card text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  return (
    <section ref={sectionRef} id="collaborators" className="shell mt-24 lg:mt-32" aria-labelledby="collaborators-title" aria-roledescription="carousel">
      <SectionHead
        index="03"
        label="Network"
        id="collaborators-title"
        title="Co-authors & mentors"
        intro="We work with researchers at institutions across the United States, Canada, Europe, the UAE, and Japan."
      />
      <ul ref={trackRef} id="collaborators-track" className="network-track mt-10 lg:mt-12" tabIndex={0} aria-label="Institutions of our co-authors and mentors">
        {[false, true].flatMap((copy) => institutions.map((institution) => (
          <li key={`${copy}-${institution.logo}`} aria-hidden={copy || undefined} data-loop-copy={copy ? "" : undefined}>
            <a href={institution.href} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined} className="network-card">
              <span className="network-logo">
                <img src={`/logos/collaborators/${institution.logo}`} width="176" height="72" alt="" loading={copy ? "eager" : "lazy"} decoding="async" />
              </span>
              <span className="text-sm font-medium leading-relaxed">{institution.name}</span>
            </a>
          </li>
        )))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-6">
        <TextLink to="/people">Meet our co-authors &amp; mentors</TextLink>
        <div role="group" aria-label="Collaborator carousel controls" className="flex items-center gap-2">
          <button type="button" className={controlClass} aria-label="Previous institution" aria-controls="collaborators-track" onClick={() => moveRef.current(-1)}><ChevronLeft size={16} aria-hidden /></button>
          <button type="button" className={controlClass} aria-label={playing ? "Pause automatic scrolling" : "Start automatic scrolling"} aria-controls="collaborators-track" onClick={() => setPlaying((value) => !value)}>{playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}</button>
          <button type="button" className={controlClass} aria-label="Next institution" aria-controls="collaborators-track" onClick={() => moveRef.current(1)}><ChevronRight size={16} aria-hidden /></button>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</p>
    </section>
  );
};

export default CollaboratorNetwork;
