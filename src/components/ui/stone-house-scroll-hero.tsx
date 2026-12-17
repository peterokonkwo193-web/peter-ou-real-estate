"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Volume2,
  VolumeX,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { IMAGES } from "@/lib/data";

/* Peter O.U Real Estate — Scroll-Controlled Architectural Introduction
   -------------------------------------------------------------------------
   Adapted from the StoneHouseScrollHero architecture:
   - Scroll-linked requestAnimationFrame loop with exponential smoothing
     and monotone-cubic travel pacing across four Nigerian luxury scenes.
   - Procedural device-pixel film grain linking the cinematic hero and the
     editorial showcase below without blend-mode buffer overhead.
   - Masked typographic line reveals, damped architectural pillar labels,
     and a scroll-sprung rising Sheet residence showcase.
   - Full reduced-motion still fallback, zero upfront audio downloads, and
     functional CTAs wired to Peter O.U Real Estate destinations. */

const ANCHOR_DETAILS = "peter-ou-overview";
const ANCHOR_SHOWCASE = "peter-ou-showcase";
const ANCHOR_PROPERTIES = "properties";
const ANCHOR_CONTACT = "contact";

/** Total virtual film duration in seconds across the scroll runway. */
const DURATION = 20;

/* Scroll progress [0..1] mapped to virtual film seconds [0..DURATION].
   Flatter slopes hold on each property scene while copy is read; steeper
   slopes glide smoothly between properties. */
const TRAVEL: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.08, 0.8], // Opening hero: Lekki Phase 1 mansion + headline + search
  [0.2, 2.6],
  [0.28, 5.8], // Transition into Scene 01
  [0.39, 7.2], // Hold on Lekki Phase 1 detached duplex
  [0.48, 10.2], // Transition into Scene 02 (Architectural pillars)
  [0.64, 11.8], // Hold on Ikoyi skyline penthouse for 3-word composition
  [0.72, 14.8], // Transition into Scene 03
  [0.84, 16.5], // Hold on New Owerri gated residence
  [0.93, 19.2], // Finale reveal
  [1, DURATION],
];

/* Monotone cubic Hermite tangents through TRAVEL so scroll speed changes
   smoothly with zero abrupt corners or reversals. */
const TANGENTS = (() => {
  const n = TRAVEL.length;
  const d: number[] = [];
  for (let i = 0; i < n - 1; i += 1) {
    d.push((TRAVEL[i + 1][1] - TRAVEL[i][1]) / (TRAVEL[i + 1][0] - TRAVEL[i][0]));
  }
  const m = new Array<number>(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i += 1) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i += 1) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return m;
})();

const filmTime = (p: number) => {
  let i = 0;
  while (i < TRAVEL.length - 2 && p > TRAVEL[i + 1][0]) i += 1;
  const [x0, y0] = TRAVEL[i];
  const [x1, y1] = TRAVEL[i + 1];
  const h = x1 - x0;
  const t = Math.min(1, Math.max(0, (p - x0) / h));
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    (2 * t3 - 3 * t2 + 1) * y0 +
    (t3 - 2 * t2 + t) * h * TANGENTS[i] +
    (-2 * t3 + 3 * t2) * y1 +
    (t3 - t2) * h * TANGENTS[i + 1]
  );
};

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const gentle = (t: number) => t * t * (3 - 2 * t);

const curve = (points: readonly (readonly [number, number])[], p: number) => {
  if (p <= points[0][0]) return points[0][1];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    if (p <= x1) return y0 + (y1 - y0) * gentle((p - x0) / (x1 - x0));
  }
  return points[points.length - 1][1];
};

/* Scene definitions using Peter O.U Real Estate's actual photography. */
interface SceneFrame {
  id: string;
  src: string;
  alt: string;
  /** Virtual film seconds [fadeInStart, peakStart, peakEnd, fadeOutEnd] */
  window: readonly [number, number, number, number];
  /** Camera scale & drift [scaleFrom, scaleTo, xFrom, xTo, yFrom, yTo] */
  motion: readonly [number, number, number, number, number, number];
}

const SCENES: readonly SceneFrame[] = [
  {
    id: "lekki-mansion",
    src: IMAGES.heroMansion,
    alt: "Contemporary luxury mansion in Lekki Phase 1, Lagos",
    window: [0, 0, 4.4, 6.2],
    motion: [1.04, 1.12, 0, -1.5, 0, -1],
  },
  {
    id: "lekki-duplex",
    src: IMAGES.lekkiDuplex,
    alt: "Modern 4-bedroom detached duplex in Lekki Phase 1, Lagos",
    window: [3.8, 5.8, 8.8, 10.6],
    motion: [1.09, 1.02, 1.2, -0.8, 0.5, -0.5],
  },
  {
    id: "ikoyi-penthouse",
    src: IMAGES.ikoyiPenthouse,
    alt: "Luxury penthouse overlooking the Ikoyi skyline in Lagos",
    window: [8.4, 10.2, 13.4, 15.2],
    motion: [1.02, 1.1, -1.2, 1.0, 0, -1.2],
  },
  {
    id: "owerri-duplex",
    src: IMAGES.owerriDuplex,
    alt: "Gated modern luxury duplex in New Owerri, Imo State",
    window: [13.0, 14.8, 20.0, 20.5],
    motion: [1.08, 1.02, 0.8, 0, 0.6, 0],
  },
];

/* Backdrop darkening curve so editorial copy remains legible over photography. */
const EXPOSURE = [
  [0, 0.42],
  [0.16, 0.42],
  [0.26, 0.34],
  [0.44, 0.44],
  [0.64, 0.46],
  [0.74, 0.38],
  [0.88, 0.5],
  [1, 0.56],
] as const;

type WindowPane = { enter: readonly [number, number]; exit?: readonly [number, number] };

const BEATS = {
  opening: [{ enter: [-1, -0.5], exit: [0.15, 0.23] }],
  scene1: [{ enter: [0.27, 0.33], exit: [0.41, 0.46] }],
  pillarHead: [{ enter: [0.49, 0.53], exit: [0.64, 0.69] }],
  pillar1: [{ enter: [0.49, 0.53], exit: [0.64, 0.69] }],
  pillar2: [{ enter: [0.53, 0.57], exit: [0.64, 0.69] }],
  pillar3: [{ enter: [0.57, 0.61], exit: [0.64, 0.69] }],
  scene3: [{ enter: [0.73, 0.78], exit: [0.84, 0.885] }],
  endKicker: [{ enter: [0.89, 0.92] }],
  endTitle: [{ enter: [0.9, 0.935] }],
  endText: [{ enter: [0.915, 0.95] }],
  cta: [{ enter: [0.925, 0.96] }],
} satisfies Record<string, readonly WindowPane[]>;

type Name = keyof typeof BEATS;

const DAMPING: Partial<Record<Name, readonly (readonly [number, number])[]>> = {
  pillar1: [
    [0.53, 1],
    [0.56, 0.38],
    [0.605, 0.38],
    [0.625, 1],
  ],
  pillar2: [
    [0.57, 1],
    [0.6, 0.38],
    [0.605, 0.38],
    [0.625, 1],
  ],
};

const INTERACTIVE: ReadonlySet<Name> = new Set(["opening", "cta"]);
const STAGGER = 0.009;

const OVERVIEW_PILLARS: readonly { title: string; value: string; Icon: LucideIcon }[] = [
  {
    title: "Prime Locations",
    value: "Lekki, Ikoyi, Victoria Island & New Owerri",
    Icon: MapPin,
  },
  {
    title: "Architectural Portfolio",
    value: "Luxury mansions, detached duplexes & penthouses",
    Icon: Building2,
  },
  {
    title: "Verified Titles",
    value: "Documented C of O & Governor's Consent diligence",
    Icon: ShieldCheck,
  },
  {
    title: "Private Advisory",
    value: "Guided inspections for residents & diaspora buyers",
    Icon: Compass,
  },
];

const SHOWCASE_HOMES: readonly {
  name: string;
  location: string;
  text: string;
  image: string;
  alt: string;
}[] = [
  {
    name: "Lekki Phase 1 Mansion",
    location: "Chevron & Lekki Corridor, Lagos",
    text: "Architectural estates set behind private gates with resort-style landscaping and thoughtful proportions.",
    image: IMAGES.heroMansion,
    alt: "Contemporary luxury mansion in Lekki Phase 1, Lagos",
  },
  {
    name: "Detached Luxury Duplexes",
    location: "Lekki Phase 1, Lagos",
    text: "Clean modern facades, smart-home readiness, and generous living spaces built for family life.",
    image: IMAGES.lekkiDuplex,
    alt: "Modern 4-bedroom detached duplex with white exterior in Lekki Phase 1",
  },
  {
    name: "Ikoyi Skyline Penthouses",
    location: "Ikoyi & Victoria Island, Lagos",
    text: "Elevated residences framing panoramic city and lagoon views with concierge-grade privacy.",
    image: IMAGES.ikoyiPenthouse,
    alt: "Luxury penthouse balcony overlooking the Ikoyi skyline in Lagos",
  },
  {
    name: "New Owerri Estates",
    location: "Owerri New Layout, Imo State",
    text: "Gated contemporary residences in Owerri's fast-growing corridor, combining calm and capital growth.",
    image: IMAGES.owerriDuplex,
    alt: "Gated modern luxury duplex in New Owerri, Imo State",
  },
];

const SOFT = [0.22, 1, 0.36, 1] as const;

const SEQUENCE: Variants = {
  exit: {},
  shown: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};
const PIECE: Variants = {
  exit: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.85, ease: SOFT } },
};
const ROW: Variants = {
  exit: { y: "108%" },
  shown: { y: "0%", transition: { duration: 0.95, ease: SOFT } },
};

const Rows = ({ rows }: { rows: readonly string[] }) => (
  <>
    {rows.map((z) => (
      <span className="pou-z" key={z}>
        <span className="pou-zi">{z}</span>
      </span>
    ))}
  </>
);

const risen = (s: number, i: number) => (i <= 0 ? 1 : gentle(clamp((s - (i - 1) - 0.22) / 0.6)));

function Sheet({
  step,
  i,
  image,
  alt,
}: {
  step: MotionValue<number>;
  i: number;
  image: string;
  alt: string;
}) {
  const lastOne = i === SHOWCASE_HOMES.length - 1;
  const y = useTransform(step, (s) => {
    const up = (1 - risen(s, i)) * 100;
    const next = lastOne ? 0 : risen(s, i + 1) * 14;
    return `${(up - next).toFixed(3)}%`;
  });
  const inner = useTransform(step, (s) => `${(-(1 - risen(s, i)) * 45).toFixed(3)}%`);
  const proximity = useTransform(step, (s) => 1.09 - 0.09 * risen(s, i));
  const shadow = useTransform(step, (s) => (lastOne ? 0 : risen(s, i + 1) * 0.55));
  return (
    <motion.div className="pou-sheet" style={{ y, zIndex: i }}>
      <motion.img
        src={image}
        alt={alt}
        loading={i === 0 ? "eager" : "lazy"}
        decoding="async"
        style={{ y: inner, scale: proximity }}
      />
      <motion.span className="pou-shadow" style={{ opacity: shadow }} aria-hidden />
    </motion.div>
  );
}

function ResidenceShowcase({
  onNavigate,
}: {
  onNavigate: (e: MouseEvent<HTMLAnchorElement>, id: string) => void;
}) {
  const segment = useRef<HTMLDivElement>(null);
  const { scrollYProgress: run } = useScroll({
    target: segment,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: arrival } = useScroll({
    target: segment,
    offset: ["start end", "start start"],
  });
  const soft = useSpring(run, { stiffness: 170, damping: 32, mass: 0.4, restDelta: 0.0004 });
  const step = useTransform(soft, (v) => v * (SHOWCASE_HOMES.length - 1));
  const size = useTransform(arrival, [0, 1], [0.92, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(step, "change", (s) => {
    const n = Math.min(SHOWCASE_HOMES.length - 1, Math.max(0, Math.floor(s + 0.48)));
    setActive((prev) => (prev === n ? prev : n));
  });

  return (
    <div className="pou-house" id={ANCHOR_SHOWCASE} tabIndex={-1} ref={segment}>
      <div className="pou-stage">
        <motion.div className="pou-window-pane" style={{ scale: size }}>
          {SHOWCASE_HOMES.map((r, i) => (
            <Sheet key={r.name} step={step} i={i} image={r.image} alt={r.alt} />
          ))}
        </motion.div>

        <motion.div
          className="pou-index"
          variants={SEQUENCE}
          initial="exit"
          whileInView="shown"
          viewport={{ once: true, margin: "0px 0px -18% 0px" }}
        >
          <motion.span className="pou-small pou-gold" variants={PIECE}>
            Signature Collection
          </motion.span>
          <motion.ol className="pou-names" variants={SEQUENCE}>
            {SHOWCASE_HOMES.map((r, i) => (
              <motion.li
                className="pou-name"
                key={r.name}
                data-on={active === i}
                aria-current={active === i ? "step" : undefined}
                variants={PIECE}
              >
                <small>0{i + 1}</small>
                <span>{r.name}</span>
              </motion.li>
            ))}
          </motion.ol>

          <motion.div className="pou-description" variants={PIECE} aria-live="polite">
            {SHOWCASE_HOMES.map((r, i) => (
              <div key={r.name} data-on={active === i} aria-hidden={active !== i}>
                <span className="pou-desc-loc">{r.location}</span>
                <p>{r.text}</p>
              </div>
            ))}
          </motion.div>

          <motion.div className="pou-showcase-actions" variants={PIECE}>
            <a
              className="pou-request"
              href={`#${ANCHOR_PROPERTIES}`}
              onClick={(e) => onNavigate(e, ANCHOR_PROPERTIES)}
            >
              <span className="pou-request-word">
                <span>View Available Properties</span>
                <span aria-hidden>View Available Properties</span>
              </span>
              <ArrowRight size={16} strokeWidth={1.7} aria-hidden />
            </a>
            <a
              className="pou-request-secondary"
              href={`#${ANCHOR_CONTACT}`}
              onClick={(e) => onNavigate(e, ANCHOR_CONTACT)}
            >
              Book a Property Inspection
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function ReducedStills({
  onNavigate,
}: {
  onNavigate: (e: MouseEvent<HTMLAnchorElement>, id: string) => void;
}) {
  return (
    <div className="pou-stills" id={ANCHOR_SHOWCASE} tabIndex={-1}>
      <div className="pou-stills-grid">
        {SHOWCASE_HOMES.map((r) => (
          <figure key={r.name}>
            <div className="pou-still-img">
              <Image
                src={r.image}
                alt={r.alt}
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption>
              <span>{r.location}</span>
              <b>{r.name}</b>
              <p>{r.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="pou-stills-actions">
        <a
          className="pou-request"
          href={`#${ANCHOR_PROPERTIES}`}
          onClick={(e) => onNavigate(e, ANCHOR_PROPERTIES)}
        >
          View Available Properties
          <ArrowRight size={16} strokeWidth={1.7} aria-hidden />
        </a>
        <a
          className="pou-request-secondary"
          href={`#${ANCHOR_CONTACT}`}
          onClick={(e) => onNavigate(e, ANCHOR_CONTACT)}
        >
          Book a Property Inspection
        </a>
      </div>
    </div>
  );
}

/* Lightweight procedural Web Audio ambient room tone.
   Zero network requests, zero auto-play, only created on user click. */
type AmbientEngine = {
  setProgress: (p: number) => void;
  toggle: (on: boolean) => void;
  setVisible: (visible: boolean) => void;
  close: () => void;
};

const buildAmbientEngine = (): AmbientEngine | null => {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // Subtle pink/brown-filtered room breeze
  const bufferSize = ctx.sampleRate * 3;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i += 1) {
    const white = Math.random() * 2 - 1;
    output[i] = (lastOut + 0.02 * white) / 1.02;
    lastOut = output[i];
    output[i] *= 1.8;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 320;
  filter.Q.value = 0.7;

  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.09;

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start();

  // Warm architectural drone chord (very quiet)
  const freqs = [110, 164.81, 220];
  const oscGains: GainNode[] = [];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;
    const g = ctx.createGain();
    g.gain.value = idx === 0 ? 0.028 : 0.014;
    osc.connect(g);
    g.connect(master);
    osc.start();
    oscGains.push(g);
  });

  let enabled = false;
  let visible = true;
  let sleepTimer = 0;

  const updateState = () => {
    const active = enabled && visible;
    window.clearTimeout(sleepTimer);
    if (active && ctx.state !== "running") void ctx.resume();
    master.gain.setTargetAtTime(active ? 1 : 0, ctx.currentTime, active ? 0.5 : 0.2);
    if (!active) {
      sleepTimer = window.setTimeout(() => {
        if (ctx.state === "running") void ctx.suspend();
      }, 900);
    }
  };

  return {
    setProgress(p) {
      if (!enabled || ctx.state !== "running") return;
      const cutoff = 260 + Math.sin(p * Math.PI) * 240;
      filter.frequency.setTargetAtTime(cutoff, ctx.currentTime, 0.25);
    },
    toggle(on) {
      enabled = on;
      updateState();
    },
    setVisible(isVis) {
      visible = isVis;
      updateState();
    },
    close() {
      window.clearTimeout(sleepTimer);
      void ctx.close();
    },
  };
};

const grainTile = () => {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const side = Math.round(88 * dpr);
  const c = document.createElement("canvas");
  c.width = side;
  c.height = side;
  const g = c.getContext("2d");
  if (!g) return null;
  const image = g.createImageData(side, side);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const bright = Math.random() < 0.5;
    const v = bright ? 255 : 0;
    d[i] = v;
    d[i + 1] = v;
    d[i + 2] = v;
    d[i + 3] = Math.round(Math.random() * (bright ? 12 : 16));
  }
  g.putImageData(image, 0, 0);
  return { url: c.toDataURL("image/png"), size: side / dpr };
};

const STYLES = `
.pou-hero-root {
  --pou-bg: #0b1614;
  --pou-bg-deep: #07100e;
  --pou-bright: #f7faf8;
  --pou-muted: rgba(247, 250, 248, 0.72);
  --pou-gold: #e9c349;
  --pou-gold-soft: #ffe088;
  --pou-emerald: #005c55;
  --pou-emerald-hover: #0f766e;
  --pou-edge: clamp(20px, 4vw, 64px);
  position: relative;
  overflow-x: clip;
  background: var(--pou-bg);
  color: var(--pou-bright);
  font-family: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.pou-hero-root *, .pou-hero-root *::before, .pou-hero-root *::after {
  box-sizing: border-box;
}

.pou-hero-root .pou-segment {
  position: relative;
  height: 480svh;
}
.pou-hero-root .pou-frame {
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
  background: var(--pou-bg-deep);
}
.pou-hero-root .pou-scene-layer {
  position: absolute;
  inset: 0;
  will-change: opacity, transform;
}
.pou-hero-root .pou-scene-layer img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.pou-hero-root .pou-exposure,
.pou-hero-root .pou-handover,
.pou-hero-root .pou-grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.pou-hero-root .pou-exposure {
  background: radial-gradient(circle at 50% 42%, rgba(7, 16, 14, 0.45) 0%, rgba(7, 16, 14, 0.88) 100%);
  opacity: 0.42;
}
.pou-hero-root .pou-grain {
  opacity: 0.45;
  background-repeat: repeat;
  image-rendering: pixelated;
  z-index: 2;
}
.pou-hero-root .pou-handover {
  top: auto;
  height: 44%;
  opacity: 0;
  z-index: 2;
  background: linear-gradient(
    to bottom,
    rgba(11, 22, 20, 0) 0%,
    rgba(11, 22, 20, 0.14) 28%,
    rgba(11, 22, 20, 0.48) 58%,
    rgba(11, 22, 20, 0.88) 84%,
    rgb(11, 22, 20) 100%
  );
}

.pou-hero-root .pou-part {
  position: absolute;
  z-index: 4;
  pointer-events: none;
}
.pou-hero-root .pou-part a,
.pou-hero-root .pou-part button,
.pou-hero-root .pou-part input,
.pou-hero-root .pou-part select,
.pou-hero-root .pou-interactive {
  pointer-events: auto;
}

.pou-hero-root .pou-z {
  display: block;
  overflow: hidden;
  overflow: clip;
  padding: 0.1em 0.12em 0.18em;
  margin: -0.1em -0.12em -0.18em;
}
.pou-hero-root .pou-zi {
  display: block;
}

.pou-hero-root .pou-small {
  display: block;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.2em;
  line-height: 1.4;
  text-transform: uppercase;
}
.pou-hero-root .pou-gold {
  color: var(--pou-gold);
}

/* Sound & chapter HUD positioned cleanly below the fixed Navbar */
.pou-hero-root .pou-hud {
  position: absolute;
  z-index: 6;
  top: clamp(88px, 11svh, 104px);
  left: var(--pou-edge);
  right: var(--pou-edge);
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}
.pou-hero-root .pou-hud-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 224, 136, 0.28);
  background: rgba(7, 16, 14, 0.55);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--pou-gold-soft);
}
.pou-hero-root .pou-sound {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid rgba(247, 250, 248, 0.22);
  background: rgba(7, 16, 14, 0.55);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--pou-bright);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  cursor: pointer;
  transition: border-color 0.3s ease, background-color 0.3s ease;
}
.pou-hero-root .pou-sound:hover {
  border-color: var(--pou-gold);
  background: rgba(0, 92, 85, 0.65);
}

/* Opening viewport: fits cleanly below the fixed navbar with headline, CTAs & SearchBar */
.pou-hero-root .pou-opening {
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: clamp(110px, 14svh, 138px) var(--pou-edge) clamp(28px, 5svh, 52px);
  text-align: center;
}
.pou-hero-root .pou-opening-inner {
  width: 100%;
  max-width: 1120px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.pou-hero-root .pou-opening-title {
  margin: 0 0 18px;
  max-width: 880px;
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: clamp(32px, 4.4vw, 60px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: var(--pou-bright);
  text-wrap: balance;
}
.pou-hero-root .pou-opening-sub {
  margin: 0 0 28px;
  max-width: 660px;
  font-size: clamp(15px, 1.35vw, 18px);
  line-height: 1.6;
  color: rgba(247, 250, 248, 0.88);
}
.pou-hero-root .pou-opening-ctas {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-bottom: 28px;
  width: 100%;
}
.pou-hero-root .pou-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 12px;
  background: var(--pou-emerald);
  color: #ffffff;
  padding: 14px 28px;
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.25s ease, transform 0.25s ease;
}
.pou-hero-root .pou-btn-primary:hover {
  background: var(--pou-emerald-hover);
  transform: translateY(-1px);
}
.pou-hero-root .pou-btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 12px;
  border: 1.5px solid var(--pou-gold-soft);
  background: rgba(7, 16, 14, 0.38);
  backdrop-filter: blur(8px);
  color: var(--pou-gold-soft);
  padding: 14px 28px;
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.25s ease, transform 0.25s ease;
}
.pou-hero-root .pou-btn-outline:hover {
  background: rgba(255, 224, 136, 0.12);
  transform: translateY(-1px);
}
.pou-hero-root .pou-search-wrap {
  width: 100%;
  max-width: 920px;
  text-align: left;
}
.pou-hero-root .pou-scroll-cue {
  margin-top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(247, 250, 248, 0.72);
}

/* Mid-scroll editorial beats */
.pou-hero-root .pou-beat-left {
  left: var(--pou-edge);
  bottom: clamp(48px, 10svh, 110px);
  max-width: min(640px, calc(100vw - 2 * var(--pou-edge)));
}
.pou-hero-root .pou-beat-title {
  margin: 12px 0 0;
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: clamp(28px, 3.8vw, 56px);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.025em;
  color: var(--pou-bright);
}
.pou-hero-root .pou-beat-note {
  margin-top: 14px;
  display: block;
  color: rgba(247, 250, 248, 0.78);
}

/* 3-word architectural composition */
.pou-hero-root .pou-pillars-wrap {
  inset: auto var(--pou-edge) clamp(56px, 12svh, 130px);
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.pou-hero-root .pou-pillars-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 4vw, 56px);
  border-top: 1px solid rgba(247, 250, 248, 0.24);
  padding-top: 24px;
}
.pou-hero-root .pou-pillar-word {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pou-hero-root .pou-pillar-word strong {
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: clamp(28px, 4.2vw, 68px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--pou-bright);
}
.pou-hero-root .pou-pillar-word span.pou-small {
  color: var(--pou-gold-soft);
}

/* Final cinematic beat with circular sundial CTA */
.pou-hero-root .pou-finale {
  left: var(--pou-edge);
  right: var(--pou-edge);
  bottom: clamp(44px, 9svh, 96px);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
}
.pou-hero-root .pou-finale-copy {
  max-width: 680px;
}
.pou-hero-root .pou-finale-title {
  margin: 12px 0 0;
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: clamp(32px, 4.4vw, 64px);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.025em;
  color: var(--pou-bright);
}
.pou-hero-root .pou-finale-sub {
  margin: 16px 0 0;
  max-width: 48ch;
  font-size: 16px;
  line-height: 1.6;
  color: rgba(247, 250, 248, 0.8);
}

.pou-hero-root .pou-cta {
  position: relative;
  flex: none;
}
.pou-hero-root .pou-cta a {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(112px, 8vw, 138px);
  aspect-ratio: 1;
  border-radius: 50%;
  color: var(--pou-bright);
  background: rgba(0, 92, 85, 0.45);
  backdrop-filter: blur(8px);
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.35s ease;
}
.pou-hero-root .pou-cta a::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(255, 224, 136, 0.55);
  transition: border-color 0.35s ease;
}
.pou-hero-root .pou-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: pou-rotate 60s linear infinite;
}
.pou-hero-root .pou-ring text {
  fill: var(--pou-gold-soft);
  font-size: 7.4px;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
.pou-hero-root .pou-cta svg.pou-arrow {
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.pou-hero-root .pou-cta a:hover {
  transform: scale(1.04);
  background: rgba(0, 92, 85, 0.8);
}
.pou-hero-root .pou-cta a:hover::before {
  border-color: var(--pou-gold-soft);
}
.pou-hero-root .pou-cta a:hover svg.pou-arrow {
  transform: translate(2px, 2px);
}
@keyframes pou-rotate {
  to {
    transform: rotate(360deg);
  }
}

/* Editorial overview + Rising residence stage */
.pou-hero-root .pou-after {
  position: relative;
  background: var(--pou-bg);
}
.pou-hero-root .pou-after > .pou-grain {
  z-index: 3;
}
.pou-hero-root .pou-after::before {
  content: "";
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  top: -3px;
  height: 4px;
  background: var(--pou-bg);
  pointer-events: none;
}

.pou-hero-root .pou-next {
  position: relative;
  z-index: 4;
  max-width: 1280px;
  margin: 0 auto;
  padding: clamp(96px, 16svh, 180px) var(--pou-edge) clamp(72px, 12svh, 140px);
}
.pou-hero-root .pou-next-head {
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 4fr);
  gap: 0 clamp(32px, 6vw, 96px);
  align-items: end;
}
.pou-hero-root .pou-next-head > .pou-small {
  grid-column: 1 / -1;
  margin-bottom: 20px;
}
.pou-hero-root .pou-next-sentence {
  margin: 0;
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: clamp(30px, 3.5vw, 56px);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.025em;
  color: var(--pou-bright);
}
.pou-hero-root .pou-next-text {
  margin: 0 0 0.4em;
  max-width: 38ch;
  font-size: 16px;
  line-height: 1.65;
  color: var(--pou-muted);
}

.pou-hero-root .pou-data {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 40px clamp(24px, 3.5vw, 56px);
  margin: clamp(64px, 10svh, 120px) 0 0;
}
.pou-hero-root .pou-datum {
  display: grid;
  align-content: start;
  gap: 10px;
}
.pou-hero-root .pou-datum svg {
  display: block;
  margin-bottom: 10px;
  color: var(--pou-gold);
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s ease;
}
.pou-hero-root .pou-datum dt {
  color: rgba(247, 250, 248, 0.54);
}
.pou-hero-root .pou-datum dd {
  margin: 0;
  font-size: 17px;
  font-weight: 500;
  line-height: 1.45;
  color: rgba(247, 250, 248, 0.88);
}
.pou-hero-root .pou-datum:hover svg {
  color: var(--pou-gold-soft);
  transform: translateY(-3px);
}

/* Rising Sheet Stage */
.pou-hero-root .pou-house {
  position: relative;
  z-index: 4;
  height: calc(100svh + 3 * 80svh);
  max-width: 1280px;
  margin: 0 auto;
}
.pou-hero-root .pou-stage {
  position: sticky;
  top: 0;
  height: 100svh;
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4.5fr);
  gap: clamp(28px, 4.5vw, 84px);
  align-items: center;
  padding: clamp(72px, 10svh, 100px) var(--pou-edge) clamp(28px, 5svh, 64px);
}
.pou-hero-root .pou-window-pane {
  position: relative;
  height: min(68svh, 46vw);
  overflow: hidden;
  border-radius: 16px;
  background: var(--pou-bg-deep);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transform-origin: 50% 60%;
}
.pou-hero-root .pou-sheet {
  position: absolute;
  inset: 0;
  overflow: hidden;
  will-change: transform;
}
.pou-hero-root .pou-sheet img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  will-change: transform;
}
.pou-hero-root .pou-shadow {
  position: absolute;
  inset: 0;
  background: var(--pou-bg-deep);
  opacity: 0;
}
.pou-hero-root .pou-names {
  display: grid;
  gap: 6px;
  margin: 22px 0 0;
  padding: 0;
  list-style: none;
}
.pou-hero-root .pou-name {
  display: flex;
  align-items: baseline;
  gap: 14px;
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: clamp(24px, 2.3vw, 38px);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: rgba(247, 250, 248, 0.28);
  transition: color 0.6s ease;
}
.pou-hero-root .pou-name small {
  min-width: 2em;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--pou-gold);
}
.pou-hero-root .pou-name[data-on="true"] {
  color: var(--pou-bright);
  font-weight: 700;
}
.pou-hero-root .pou-description {
  display: grid;
  max-width: 38ch;
  margin-top: clamp(20px, 3.5svh, 36px);
}
.pou-hero-root .pou-description > div {
  grid-area: 1 / 1;
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition: opacity 0.45s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.pou-hero-root .pou-description > div[data-on="true"] {
  opacity: 1;
  transform: none;
  transition-delay: 0.1s;
}
.pou-hero-root .pou-desc-loc {
  display: block;
  margin-bottom: 6px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--pou-gold-soft);
}
.pou-hero-root .pou-description p {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: rgba(247, 250, 248, 0.76);
}
.pou-hero-root .pou-showcase-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: clamp(26px, 4.5svh, 44px);
}
.pou-hero-root .pou-request {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 22px;
  border-radius: 10px;
  background: var(--pou-emerald);
  color: #ffffff;
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.25s ease;
}
.pou-hero-root .pou-request:hover {
  background: var(--pou-emerald-hover);
}
.pou-hero-root .pou-request-word {
  display: grid;
  overflow: hidden;
  height: 1.3em;
  line-height: 1.3;
}
.pou-hero-root .pou-request-word span {
  grid-area: 1 / 1;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.pou-hero-root .pou-request-word span + span {
  transform: translateY(110%);
}
.pou-hero-root .pou-request:hover .pou-request-word span:first-child {
  transform: translateY(-110%);
}
.pou-hero-root .pou-request:hover .pou-request-word span + span {
  transform: none;
}
.pou-hero-root .pou-request-secondary {
  display: inline-flex;
  align-items: center;
  padding: 12px 18px;
  border-radius: 10px;
  border: 1px solid rgba(255, 224, 136, 0.45);
  color: var(--pou-gold-soft);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.25s ease;
}
.pou-hero-root .pou-request-secondary:hover {
  background: rgba(255, 224, 136, 0.1);
}

/* Transition strip back into the light surface (#f7faf8) of FeaturedProperties */
.pou-hero-root .pou-surface-bridge {
  position: relative;
  z-index: 4;
  padding: 24px var(--pou-edge) 56px;
  background: linear-gradient(to bottom, #0b1614 0%, #102420 38%, #f7faf8 100%);
}
.pou-hero-root .pou-bridge-bar {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(7, 16, 14, 0.86);
  backdrop-filter: blur(12px);
  padding: 20px 28px;
}
.pou-hero-root .pou-bridge-bar p {
  margin: 0;
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: var(--pou-bright);
}
.pou-hero-root .pou-bridge-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.pou-hero-root .pou-wa-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 10px;
  background: #25d366;
  color: #ffffff;
  padding: 11px 18px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: opacity 0.25s ease;
}
.pou-hero-root .pou-wa-link:hover {
  opacity: 0.92;
}

/* Reduced motion layout */
.pou-hero-root.pou-calm .pou-segment {
  height: auto;
  min-height: 92svh;
}
.pou-hero-root.pou-calm .pou-frame {
  position: relative;
  height: auto;
  min-height: 92svh;
}
.pou-hero-root.pou-calm .pou-ring {
  animation: none;
}
.pou-hero-root .pou-stills {
  position: relative;
  z-index: 4;
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px var(--pou-edge) 72px;
}
.pou-hero-root .pou-stills-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px 28px;
}
.pou-hero-root .pou-stills figure {
  margin: 0;
}
.pou-hero-root .pou-still-img {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 12px;
}
.pou-hero-root .pou-stills figcaption {
  margin-top: 14px;
}
.pou-hero-root .pou-stills figcaption span {
  display: block;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--pou-gold);
}
.pou-hero-root .pou-stills b {
  display: block;
  margin-top: 4px;
  font-family: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  font-size: 20px;
  font-weight: 600;
}
.pou-hero-root .pou-stills p {
  margin: 6px 0 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--pou-muted);
}
.pou-hero-root .pou-stills-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 36px;
}

@media (max-width: 960px) {
  .pou-hero-root .pou-next-head {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
  .pou-hero-root .pou-data {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px 24px;
  }
  .pou-hero-root .pou-house {
    height: calc(100svh + 3 * 65svh);
  }
  .pou-hero-root .pou-stage {
    grid-template-columns: minmax(0, 1fr);
    align-content: center;
    gap: 20px;
    padding: 76px 20px 28px;
  }
  .pou-hero-root .pou-window-pane {
    height: 36svh;
    border-radius: 12px;
  }
  .pou-hero-root .pou-names {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px 14px;
    margin-top: 12px;
  }
  .pou-hero-root .pou-name {
    font-size: 18px;
    gap: 8px;
  }
  .pou-hero-root .pou-description {
    margin-top: 14px;
  }
  .pou-hero-root .pou-showcase-actions {
    margin-top: 18px;
  }
}

@media (max-width: 767px) {
  .pou-hero-root .pou-segment {
    height: 380svh;
  }
  .pou-hero-root .pou-hud {
    top: 72px;
  }
  .pou-hero-root .pou-hud-badge {
    display: none;
  }
  .pou-hero-root .pou-opening {
    justify-content: flex-start;
    padding-top: 96px;
    padding-bottom: 24px;
    overflow-y: auto;
  }
  .pou-hero-root .pou-opening-title {
    font-size: 30px;
    margin-bottom: 12px;
  }
  .pou-hero-root .pou-opening-sub {
    font-size: 14px;
    margin-bottom: 18px;
  }
  .pou-hero-root .pou-opening-ctas {
    margin-bottom: 18px;
  }
  .pou-hero-root .pou-btn-primary,
  .pou-hero-root .pou-btn-outline {
    width: 100%;
    padding: 12px 20px;
    font-size: 15px;
  }
  .pou-hero-root .pou-pillars-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
  .pou-hero-root .pou-finale {
    flex-direction: column;
    align-items: flex-start;
  }
  .pou-hero-root .pou-data {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  .pou-hero-root .pou-stills-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
`;

export interface StoneHouseScrollHeroProps {
  /** Optional interactive search widget placed on the opening hero frame. */
  searchSlot?: ReactNode;
  /** Optional section id for navigation anchor targeting (defaults to "hero"). */
  id?: string;
  /** Optional additional class names for the outer section. */
  className?: string;
}

export function StoneHouseScrollHero({
  searchSlot,
  id = "hero",
  className = "",
}: StoneHouseScrollHeroProps) {
  const calm = useReducedMotion() ?? false;
  const ringId = useId().replace(/:/g, "");
  const segment = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const exposure = useRef<HTMLDivElement>(null);
  const handover = useRef<HTMLDivElement>(null);
  const grain = useRef<HTMLDivElement>(null);
  const grainAfter = useRef<HTMLDivElement>(null);
  const ambient = useRef<AmbientEngine | null>(null);
  const [soundOn, setSoundOn] = useState(false);

  const toggleSound = () => {
    if (!ambient.current) ambient.current = buildAmbientEngine();
    const next = !soundOn;
    ambient.current?.toggle(next);
    setSoundOn(next);
  };

  useEffect(() => () => ambient.current?.close(), []);

  useEffect(() => {
    const tile = grainTile();
    if (!tile) return;
    for (const k of [grain.current, grainAfter.current]) {
      if (!k) continue;
      k.style.backgroundImage = `url(${tile.url})`;
      k.style.backgroundSize = `${tile.size}px ${tile.size}px`;
    }
  }, []);

  useEffect(() => {
    if (calm) return;
    const el = segment.current;
    const image = frameBox.current;
    const dark = exposure.current;
    const fuss = handover.current;
    if (!el || !image || !dark || !fuss) return;

    const last = new Map<HTMLElement, Record<string, string>>();
    const write = (target: HTMLElement, property: string, value: string) => {
      let prev = last.get(target);
      if (!prev) last.set(target, (prev = {}));
      if (prev[property] === value) return;
      prev[property] = value;
      target.style.setProperty(property, value);
    };

    const beatEls = new Map<Name, HTMLElement>();
    image.querySelectorAll<HTMLElement>("[data-beat]").forEach((node) => {
      const name = node.dataset.beat as Name | undefined;
      if (name) beatEls.set(name, node);
    });
    const sceneEls = new Map<number, HTMLElement>();
    image.querySelectorAll<HTMLElement>("[data-scene]").forEach((node) => {
      const idx = Number(node.dataset.scene);
      if (!Number.isNaN(idx)) sceneEls.set(idx, node);
    });

    const rows = new Map<Name, HTMLElement[]>();
    for (const name of Object.keys(BEATS) as Name[]) {
      const block = beatEls.get(name);
      if (block) rows.set(name, [...block.querySelectorAll<HTMLElement>(".pou-zi")]);
    }

    const setBeat = (name: Name, p: number) => {
      const target = beatEls.get(name);
      if (!target) return;
      let visibility = 0;
      let enter = 0;
      let exit = 0;
      let activePane: WindowPane | null = null;
      for (const f of BEATS[name] as readonly WindowPane[]) {
        const e = gentle(clamp((p - f.enter[0]) / (f.enter[1] - f.enter[0])));
        const a = f.exit ? gentle(clamp((p - f.exit[0]) / (f.exit[1] - f.exit[0]))) : 0;
        const s = e * (1 - a);
        if (s >= visibility || !activePane) {
          visibility = s;
          enter = e;
          exit = a;
          activePane = f;
        }
      }

      const damping = DAMPING[name];
      const opaque = visibility * (damping ? curve(damping, p) : 1);
      const lines = rows.get(name);
      if (lines?.length && activePane) {
        const f = activePane;
        lines.forEach((z, j) => {
          const e = gentle(clamp((p - f.enter[0] - j * STAGGER) / (f.enter[1] - f.enter[0])));
          write(z, "transform", `translate3d(0, ${((1 - e) * 108).toFixed(2)}%, 0)`);
        });
        write(target, "opacity", opaque.toFixed(3));
        write(target, "transform", `translate3d(0, ${(-exit * 10).toFixed(2)}px, 0)`);
        if (INTERACTIVE.has(name)) {
          write(target, "visibility", visibility < 0.03 ? "hidden" : "visible");
          write(target, "pointer-events", visibility < 0.05 ? "none" : "auto");
        }
        return;
      }

      const y = (1 - enter) * 14 - exit * 8;
      write(target, "opacity", opaque.toFixed(3));
      write(target, "transform", `translate3d(0, ${y.toFixed(2)}px, 0)`);
      if (INTERACTIVE.has(name)) {
        write(target, "visibility", visibility < 0.03 ? "hidden" : "visible");
        write(target, "pointer-events", visibility < 0.05 ? "none" : "auto");
      }
    };

    let frame = 0;
    let running = false;
    let firstFrame = true;
    let actual = 0;
    let lastTime = 0;

    const tick = (current: number) => {
      if (!running) return;
      frame = requestAnimationFrame(tick);

      const dt = lastTime ? Math.min(64, current - lastTime) : 16.7;
      lastTime = current;
      const follow = 1 - Math.pow(1 - 0.14, dt / 16.7);

      const high = image.clientHeight;
      const r = el.getBoundingClientRect();
      const range = Math.max(1, r.height - high);
      const travel = -r.top;
      const goal = clamp(travel / range);

      if (firstFrame) {
        actual = goal;
        firstFrame = false;
      }
      actual += (goal - actual) * follow;
      if (Math.abs(goal - actual) < 0.0003) actual = goal;
      const p = actual;
      const time = filmTime(p);

      // Update each scene's crossfade & gentle Ken Burns camera drift
      SCENES.forEach((scene, idx) => {
        const layer = sceneEls.get(idx);
        if (!layer) return;
        const [t0, t1, t2, t3] = scene.window;
        let opacity = 0;
        if (time >= t0 && time <= t3) {
          if (time < t1 && t1 > t0) {
            opacity = gentle(clamp((time - t0) / (t1 - t0)));
          } else if (time > t2 && t3 > t2) {
            opacity = 1 - gentle(clamp((time - t2) / (t3 - t2)));
          } else {
            opacity = 1;
          }
        }
        const span = Math.max(0.01, t3 - t0);
        const local = gentle(clamp((time - t0) / span));
        const [s0, s1, x0, x1, y0, y1] = scene.motion;
        const sc = s0 + (s1 - s0) * local;
        const tx = x0 + (x1 - x0) * local;
        const ty = y0 + (y1 - y0) * local;

        write(layer, "opacity", opacity.toFixed(3));
        write(
          layer,
          "transform",
          `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${sc.toFixed(4)})`
        );
      });

      write(dark, "opacity", curve(EXPOSURE, p).toFixed(3));
      write(
        fuss,
        "opacity",
        gentle(clamp((travel - (range - high * 0.55)) / (high * 0.55))).toFixed(3)
      );

      for (const name of Object.keys(BEATS) as Name[]) setBeat(name, p);
      ambient.current?.setProgress(p);
    };

    let inView = false;
    const syncAudioVisibility = () => ambient.current?.setVisible(inView && !document.hidden);

    const start = () => {
      if (running) return;
      running = true;
      lastTime = 0;
      frame = requestAnimationFrame(tick);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = !!entry?.isIntersecting;
        if (inView) start();
        else pause();
        syncAudioVisibility();
      },
      { rootMargin: "30% 0px" }
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", syncAudioVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncAudioVisibility);
      pause();
    };
  }, [calm]);

  const navigateSmooth = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  };

  const circularCta = (
    <div
      className="pou-cta"
      data-beat="cta"
      style={calm ? undefined : { opacity: 0, visibility: "hidden" }}
    >
      <a
        href={`#${ANCHOR_PROPERTIES}`}
        aria-label="Explore Available Properties"
        onClick={(e) => navigateSmooth(e, ANCHOR_PROPERTIES)}
      >
        <svg className="pou-ring" viewBox="0 0 100 100" aria-hidden>
          <defs>
            <path id={ringId} d="M 50,50 m -39,0 a 39,39 0 1,1 78,0 a 39,39 0 1,1 -78,0" />
          </defs>
          <text>
            <textPath href={`#${ringId}`} textLength={240} lengthAdjust="spacing">
              Explore Properties · Explore Properties ·
            </textPath>
          </text>
        </svg>
        <ArrowDownRight className="pou-arrow" size={22} strokeWidth={1.5} aria-hidden />
      </a>
    </div>
  );

  return (
    <section
      id={id}
      className={`pou-hero-root${calm ? " pou-calm" : ""}${className ? ` ${className}` : ""}`}
      aria-label="Peter O.U Real Estate Introduction"
    >
      <style>{STYLES}</style>

      <div className="pou-segment" ref={segment}>
        <div className="pou-frame" ref={frameBox}>
          {calm ? (
            <div className="pou-scene-layer">
              <Image
                src={IMAGES.heroMansion}
                alt="Contemporary luxury mansion in Lekki Phase 1, Lagos"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ) : (
            SCENES.map((scene, idx) => (
              <div
                key={scene.id}
                data-scene={idx}
                className="pou-scene-layer"
                style={{ opacity: idx === 0 ? 1 : 0 }}
              >
                <Image
                  src={scene.src}
                  alt={scene.alt}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            ))
          )}

          <div className="pou-exposure" ref={exposure} aria-hidden />
          <div className="pou-handover" ref={handover} aria-hidden />
          <div className="pou-grain" ref={grain} aria-hidden />

          {/* Top HUD: Brand badge + optional ambient audio toggle (off by default) */}
          {!calm && (
            <div className="pou-hud">
              <span className="pou-hud-badge">Lagos &amp; Owerri · Curated Luxury</span>
              <button
                type="button"
                className="pou-sound"
                aria-pressed={soundOn}
                onClick={toggleSound}
              >
                {soundOn ? (
                  <Volume2 size={14} strokeWidth={1.6} aria-hidden />
                ) : (
                  <VolumeX size={14} strokeWidth={1.6} aria-hidden />
                )}
                <span>{soundOn ? "Ambient On" : "Ambient Off"}</span>
              </button>
            </div>
          )}

          {/* Opening Frame: Headline, Supporting Copy, Action CTAs & Property Search */}
          <div className="pou-part pou-opening" data-beat="opening">
            <div className="pou-opening-inner">
              <h1 className="pou-opening-title">
                Discover Exceptional Properties. Experience Better Living.
              </h1>
              <p className="pou-opening-sub">
                Explore premium residential properties and real estate opportunities with{" "}
                {siteConfig.name}.
              </p>

              <div className="pou-opening-ctas">
                <a
                  href={`#${ANCHOR_PROPERTIES}`}
                  onClick={(e) => navigateSmooth(e, ANCHOR_PROPERTIES)}
                  className="pou-btn-primary"
                >
                  Explore Properties
                </a>
                <a
                  href={`#${ANCHOR_CONTACT}`}
                  onClick={(e) => navigateSmooth(e, ANCHOR_CONTACT)}
                  className="pou-btn-outline"
                >
                  Book a Property Inspection
                </a>
              </div>

              {searchSlot && <div className="pou-search-wrap pou-interactive">{searchSlot}</div>}

              {!calm && (
                <a
                  href={`#${ANCHOR_DETAILS}`}
                  onClick={(e) => navigateSmooth(e, ANCHOR_DETAILS)}
                  className="pou-scroll-cue pou-interactive"
                >
                  Scroll to tour collection <ArrowDownRight size={14} aria-hidden />
                </a>
              )}
            </div>
          </div>

          {!calm && (
            <>
              {/* Scene 01: Lekki Phase 1 Detached Duplex */}
              <div
                className="pou-part pou-beat-left"
                data-beat="scene1"
                style={{ opacity: 0 }}
              >
                <span className="pou-small pou-gold">01 / Residential Collection</span>
                <p className="pou-beat-title">
                  <Rows rows={["Modern architecture,", "built for lasting value."]} />
                </p>
                <span className="pou-small pou-beat-note">Lekki Phase 1 · Lagos</span>
              </div>

              {/* Scene 02: Three-word architectural composition over Ikoyi Penthouse */}
              <div className="pou-part pou-pillars-wrap">
                <div data-beat="pillarHead" style={{ opacity: 0 }}>
                  <span className="pou-small pou-gold">02 / Our Standard</span>
                </div>
                <div className="pou-pillars-row">
                  <div className="pou-pillar-word" data-beat="pillar1" style={{ opacity: 0 }}>
                    <strong>
                      <Rows rows={["Verified"]} />
                    </strong>
                    <span className="pou-small">Clean Title Diligence</span>
                  </div>
                  <div className="pou-pillar-word" data-beat="pillar2" style={{ opacity: 0 }}>
                    <strong>
                      <Rows rows={["Refined"]} />
                    </strong>
                    <span className="pou-small">Lagos &amp; Owerri Estates</span>
                  </div>
                  <div className="pou-pillar-word" data-beat="pillar3" style={{ opacity: 0 }}>
                    <strong>
                      <Rows rows={["Enduring"]} />
                    </strong>
                    <span className="pou-small">Long-Term Capital Growth</span>
                  </div>
                </div>
              </div>

              {/* Scene 03: New Owerri Gated Duplex */}
              <div
                className="pou-part pou-beat-left"
                data-beat="scene3"
                style={{ opacity: 0 }}
              >
                <span className="pou-small pou-gold">03 / Regional Presence</span>
                <p className="pou-beat-title">
                  <Rows rows={["From Ikoyi & Lekki", "to New Owerri."]} />
                </p>
                <span className="pou-small pou-beat-note">Lagos &amp; Imo State</span>
              </div>

              {/* Finale Beat */}
              <div className="pou-part pou-finale">
                <div className="pou-finale-copy">
                  <span
                    className="pou-small pou-gold"
                    data-beat="endKicker"
                    style={{ opacity: 0 }}
                  >
                    {siteConfig.name}
                  </span>
                  <p className="pou-finale-title" data-beat="endTitle" style={{ opacity: 0 }}>
                    <Rows rows={["Quality homes.", "Confident decisions."]} />
                  </p>
                  <p className="pou-finale-sub" data-beat="endText" style={{ opacity: 0 }}>
                    Curated residences, verified land, and strategic investment consultancy tailored
                    for families and institutional buyers.
                  </p>
                </div>
                {circularCta}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Editorial Overview & Rising Sheet Portfolio Showcase */}
      <div className="pou-after">
        <div className="pou-grain" ref={grainAfter} aria-hidden />

        <motion.div
          className="pou-next"
          id={ANCHOR_DETAILS}
          tabIndex={-1}
          variants={SEQUENCE}
          initial={calm ? false : "exit"}
          whileInView="shown"
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        >
          <div className="pou-next-head">
            <motion.span className="pou-small pou-gold" variants={PIECE}>
              {siteConfig.name}
            </motion.span>
            <motion.h2 className="pou-next-sentence" variants={SEQUENCE}>
              {["Luxury real estate guided", "by clarity and diligence."].map((line) => (
                <span className="pou-z" key={line}>
                  <motion.span className="pou-zi" variants={ROW}>
                    {line}
                  </motion.span>
                </span>
              ))}
            </motion.h2>
            <motion.p className="pou-next-text" variants={PIECE}>
              Whether acquiring a family residence in Lekki, a penthouse in Ikoyi, or titled land in
              Owerri, every property in our portfolio undergoes thorough verification.
            </motion.p>
          </div>

          <motion.dl className="pou-data" variants={SEQUENCE}>
            {OVERVIEW_PILLARS.map(({ title, value, Icon }) => (
              <motion.div className="pou-datum" key={title} variants={PIECE}>
                <Icon size={22} strokeWidth={1.5} aria-hidden />
                <dt className="pou-small">{title}</dt>
                <dd>{value}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>

        {calm ? (
          <ReducedStills onNavigate={navigateSmooth} />
        ) : (
          <ResidenceShowcase onNavigate={navigateSmooth} />
        )}

        <div className="pou-surface-bridge">
          <div className="pou-bridge-bar">
            <p>Ready to inspect our active portfolio in Lagos or Owerri?</p>
            <div className="pou-bridge-links">
              <a
                href={`#${ANCHOR_PROPERTIES}`}
                onClick={(e) => navigateSmooth(e, ANCHOR_PROPERTIES)}
                className="pou-request"
              >
                Explore Properties <ArrowRight size={15} aria-hidden />
              </a>
              <a
                href={`#${ANCHOR_CONTACT}`}
                onClick={(e) => navigateSmooth(e, ANCHOR_CONTACT)}
                className="pou-request-secondary"
              >
                Contact Peter O.U Real Estate
              </a>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="pou-wa-link"
              >
                <MessageCircle size={15} aria-hidden />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
