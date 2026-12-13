"use client";

import { useId, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Badge } from "@/features/shared/ui/badge";
import { graphSheet } from "@/features/shared/ui/graph-sheet";
import { cn } from "@/lib/utils";

/*
 * One example session read four ways: the four parts of the library, shown on
 * the same move. Every number here is made up for the illustration and the
 * sheet says so; nothing is live or historical market data.
 */

type LensId = "macro" | "stats" | "orderflow" | "options";

type Lens = {
  id: LensId;
  name: string;
  /** The question this lens answers about the move. */
  question: string;
  sheetTitle: string;
  sheetNote: string;
  tells: string;
  covers: string[];
};

const LENSES: Lens[] = [
  {
    id: "macro",
    name: "Macroeconomics",
    question: "Why did it move?",
    sheetTitle: "The CPI release",
    sheetNote: "inflation came in hot",
    tells:
      "The drop starts at 8:30, when the inflation report comes in above forecast. Hotter inflation means higher rates for longer, so yields and the dollar rise, and gold, which pays no interest, falls.",
    covers: [
      "CPI, PCE and NFP",
      "Interest rates and the Fed",
      "The economic calendar",
    ],
  },
  {
    id: "stats",
    name: "Statistical data",
    question: "How stretched was it?",
    sheetTitle: "Extreme long exposure",
    sheetNote: "COT z-score +2.1 going in",
    tells:
      "Going in, money managers were at extreme long exposure in gold: a COT z-score of +2.1, a COT score of 92 out of 100. When the dollar and 10-year yields jumped on the print, those longs had to sell.",
    covers: [
      "Gold COT score",
      "Z-scores",
      "The dollar index (DXY)",
      "Treasury yields",
    ],
  },
  {
    id: "orderflow",
    name: "Orderflow",
    question: "Who was trading?",
    sheetTitle: "Sellers run out",
    sheetNote: "selling absorbed at the low",
    tells:
      "Delta is market buys minus market sells in each bar. At the low, price holds while delta turns positive: buyers are absorbing every sell order.",
    covers: ["Footprint charts", "Delta and absorption", "Volume profile"],
  },
  {
    id: "options",
    name: "Options flow",
    question: "Where did it go next?",
    sheetTitle: "Drawn to the strike",
    sheetNote: "most open interest at 3,800",
    tells:
      "The 3,800 strike holds the most open gold options. As dealers adjust their hedges through the afternoon, price drifts back to it and settles there.",
    covers: [
      "Open interest and strikes",
      "Gamma and dealer hedging",
      "Unusual options activity",
    ],
  },
];

// The example session: gold (XAU/USD) on a CPI day, 15-minute bars from 8:00
// to 13:45, New York time.
const CLOSES = [
  3838, 3842, 3826, 3810, 3798, 3789, 3781, 3784, 3779, 3786, 3792, 3790, 3795,
  3799, 3796, 3801, 3803, 3800, 3798, 3801, 3802, 3799, 3800, 3801,
];
// Contracts traded per bar, and market buys minus market sells per bar.
const VOLUME = [
  1100, 900, 4200, 3600, 2800, 2300, 1900, 2100, 2600, 2000, 1700, 1300, 1600,
  1400, 1100, 1300, 1200, 1100, 1000, 1050, 950, 900, 850, 800,
];
const DELTA = [
  120, 80, -1800, -1400, -900, -700, -300, 400, 900, 700, 500, -100, 600, 450,
  -200, 380, 300, 250, -150, 200, 120, -90, 60, 40,
];
// The dollar index and the 10-year Treasury yield (%) over the same bars.
const DXY = [
  99.12, 99.1, 99.42, 99.58, 99.66, 99.72, 99.78, 99.76, 99.8, 99.74, 99.7,
  99.71, 99.68, 99.66, 99.67, 99.64, 99.62, 99.63, 99.64, 99.62, 99.61, 99.63,
  99.62, 99.62,
];
const US10Y = [
  4.18, 4.18, 4.26, 4.29, 4.3, 4.31, 4.31, 4.3, 4.31, 4.29, 4.27, 4.27, 4.26,
  4.25, 4.25, 4.24, 4.23, 4.23, 4.23, 4.22, 4.22, 4.22, 4.22, 4.22,
];
// Money managers' net position in gold from the latest COT report, as a
// z-score (standard deviations from its average) and a 0-100 COT score.
const COT_Z = 2.1;

// The terms Velour uses for COT positioning, by z-score band: [from, to, name].
const EXPOSURE_ZONES: [number, number, string][] = [
  [-3, -2, "extreme short exposure"],
  [-2, -1, "short exposure"],
  [-1, 1, "neutral"],
  [1, 2, "long exposure"],
  [2, 3, "extreme long exposure"],
];

function exposureName(z: number) {
  const zone = EXPOSURE_ZONES.find(([from, to]) => z >= from && z < to);
  return zone
    ? zone[2]
    : z >= 3
      ? "extreme long exposure"
      : "extreme short exposure";
}
const RELEASE_BAR = 2;
const STRIKE = 3800;
// Open interest by strike, in the same made-up units.
const OPEN_INTEREST: [number, number][] = [
  [3780, 16],
  [3790, 22],
  [3800, 66],
  [3810, 30],
  [3820, 24],
  [3830, 18],
  [3840, 14],
];

// Chart geometry, in viewBox units.
const W = 640;
const H = 344;
const LEFT = 88;
const RIGHT = 556;
const TOP = 26;
const BOTTOM = 226;
// Headroom above the session high for the chart notes.
const P_MAX = 3860;
const P_MIN = 3770;
const DELTA_MID = 280;
const DELTA_HALF = 28;
const STEP = (RIGHT - LEFT) / (CLOSES.length - 1);

const x = (i: number) => LEFT + i * STEP;
const y = (price: number) =>
  TOP + ((P_MAX - price) / (P_MAX - P_MIN)) * (BOTTOM - TOP);

const pricePath = CLOSES.map(
  (c, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(c).toFixed(1)}`,
).join(" ");

const points = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const signed = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
  signDisplay: "exceptZero",
});

function barTime(i: number) {
  const minutes = 8 * 60 + i * 15;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
}

/** What the readout adds for the bar under the pointer, per lens. */
function lensReading(lens: LensId, i: number) {
  switch (lens) {
    case "macro":
      if (i < RELEASE_BAR) return "Before the CPI release";
      if (i === RELEASE_BAR) return "The CPI release bar";
      return `${(i - RELEASE_BAR) * 15} min after CPI`;
    case "stats":
      return `DXY ${DXY[i].toFixed(2)} · 10Y ${US10Y[i].toFixed(2)}%`;
    case "orderflow":
      return `Delta ${signed.format(DELTA[i]).replace("-", "−")}`;
    case "options": {
      const d = CLOSES[i] - STRIKE;
      return d === 0
        ? "On the 3,800 strike"
        : `$${points.format(Math.abs(d))} ${d < 0 ? "below" : "above"} the strike`;
    }
  }
}

const axisLabel = "fill-current font-mono text-[22px] sm:text-[12px]";
// The chart draws at about half size on phones, so its text is larger there in chart units.
const note = "font-hand text-[36px] sm:text-note";
const draw = "motion-safe:animate-[lens-draw_700ms_var(--ease-out-expo)]";

function LensLayer({ lens }: { lens: LensId }) {
  if (lens === "macro") {
    const rx = x(RELEASE_BAR - 0.5);
    return (
      <g className={draw}>
        <line
          x1={rx}
          x2={rx}
          y1={TOP - 8}
          y2={BOTTOM}
          className="stroke-accent"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <circle
          cx={x(RELEASE_BAR)}
          cy={y(CLOSES[RELEASE_BAR])}
          r="6"
          className="fill-accent"
        />
        <text x={rx + 12} y={TOP + 14} className={cn(note, "fill-accent")}>
          8:30 CPI: 0.4% vs 0.3% expected
        </text>
        <text x={rx + 12} y={TOP + 46} className={cn(note, "fill-current")}>
          yields and the dollar up, gold down
        </text>
      </g>
    );
  }

  if (lens === "stats") {
    // The COT gauge sits in the right margin: z from −3 (bottom) to +3 (top),
    // in five exposure zones. The reading's own zone is in the accent.
    const zx = RIGHT + 34;
    const zy = (z: number) => TOP + ((3 - z) / 6) * (BOTTOM - TOP);
    return (
      <g className={draw}>
        {EXPOSURE_ZONES.map(([from, to]) => {
          const current = COT_Z >= from && COT_Z < to;
          return (
            <rect
              key={from}
              x={zx - 10}
              y={zy(to)}
              width="20"
              height={zy(from) - zy(to)}
              className={
                current
                  ? "fill-accent opacity-20"
                  : Math.abs(from) >= 2 || Math.abs(to) >= 3
                    ? "fill-current opacity-10"
                    : from === -1
                      ? "fill-none"
                      : "fill-current opacity-[0.05]"
              }
            />
          );
        })}
        <line
          x1={zx}
          x2={zx}
          y1={zy(3)}
          y2={zy(-3)}
          className="stroke-current opacity-40"
          strokeWidth="1.5"
        />
        {[1, -1].map((z) => (
          <line
            key={z}
            x1={zx - 4}
            x2={zx + 4}
            y1={zy(z)}
            y2={zy(z)}
            className="stroke-current opacity-30"
            strokeWidth="1.5"
          />
        ))}
        {[2, 0, -2].map((z) => (
          <g key={z}>
            <line
              x1={zx - 6}
              x2={zx + 6}
              y1={zy(z)}
              y2={zy(z)}
              className="stroke-current opacity-40"
              strokeWidth="1.5"
            />
            <text
              x={zx + 12}
              y={zy(z) + 5}
              className={cn(axisLabel, "opacity-55")}
            >
              {z > 0 ? `+${z}` : z < 0 ? `−${-z}` : "0"}
            </text>
          </g>
        ))}
        <text
          x={zx}
          y={zy(3) - 10}
          textAnchor="middle"
          className={cn(axisLabel, "opacity-55")}
        >
          COT z
        </text>
        <circle cx={zx} cy={zy(COT_Z)} r="7" className="fill-accent" />
        <text
          x={zx - 18}
          y={zy(COT_Z) + 8}
          textAnchor="end"
          className={cn(note, "fill-accent")}
        >
          {exposureName(COT_Z)}
        </text>

        <StripLine series={DXY} />
        <StripLine series={US10Y} dashed />
        <text
          x={RIGHT + 10}
          y={stripY(DXY, DXY.length - 1) + 5}
          className={cn(axisLabel, "opacity-70")}
        >
          DXY
        </text>
        <text
          x={RIGHT + 10}
          y={stripY(US10Y, US10Y.length - 1) + 5}
          className={cn(axisLabel, "opacity-70")}
        >
          10Y
        </text>
        <text
          x={x(RELEASE_BAR) + 10}
          y={DELTA_MID - DELTA_HALF - 10}
          className={cn(note, "fill-accent")}
        >
          dollar and yields jump
        </text>
      </g>
    );
  }

  if (lens === "orderflow") {
    const max = Math.max(...DELTA.map(Math.abs));
    return (
      <g className={draw}>
        {DELTA.map((d, i) => {
          const h = Math.max((Math.abs(d) / max) * DELTA_HALF, 1.5);
          const absorbed = i >= 7 && i <= 9;
          return (
            <rect
              key={i}
              x={x(i) - 6}
              y={d >= 0 ? DELTA_MID - h : DELTA_MID}
              width="12"
              height={h}
              strokeWidth="1.5"
              className={cn(
                absorbed
                  ? "fill-accent stroke-accent"
                  : d >= 0
                    ? "fill-paper stroke-current"
                    : "fill-current stroke-current",
              )}
            />
          );
        })}
        <circle
          cx={x(8)}
          cy={y(CLOSES[8])}
          r="14"
          fill="none"
          className="stroke-accent"
          strokeWidth="2"
        />
        <text
          x={x(8) + 22}
          y={y(CLOSES[8]) + 6}
          className={cn(note, "fill-accent")}
        >
          sellers absorbed
        </text>
      </g>
    );
  }

  const max = Math.max(...OPEN_INTEREST.map(([, v]) => v));
  return (
    <g className={draw}>
      <line
        x1={LEFT}
        x2={RIGHT}
        y1={y(STRIKE)}
        y2={y(STRIKE)}
        className="stroke-accent"
        strokeWidth="2"
      />
      {OPEN_INTEREST.map(([strike, v]) => (
        <rect
          key={strike}
          x={RIGHT + 14}
          y={y(strike) - 6}
          width={(v / max) * (W - RIGHT - 22)}
          height="12"
          className={
            strike === STRIKE ? "fill-accent" : "fill-current opacity-20"
          }
        />
      ))}
      <text
        x={RIGHT + 14}
        y={y(3780) + 30}
        className={cn(axisLabel, "opacity-55")}
      >
        OI
      </text>
      {/* Above the line where price has settled on it, clear of the drop. */}
      <text
        x={RIGHT - 4}
        y={y(STRIKE) - 14}
        textAnchor="end"
        className={cn(note, "fill-accent")}
      >
        3,800: biggest strike
      </text>
      <text x={x(13)} y={y(STRIKE) + 40} className={cn(note, "fill-current")}>
        pulled back to it
      </text>
    </g>
  );
}

/** A series scaled to fill the strip under the price. */
function stripY(series: number[], i: number) {
  const min = Math.min(...series);
  const max = Math.max(...series);
  return (
    DELTA_MID + DELTA_HALF - ((series[i] - min) / (max - min)) * 2 * DELTA_HALF
  );
}

function StripLine({ series, dashed }: { series: number[]; dashed?: boolean }) {
  const d = series
    .map(
      (_, i) =>
        `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${stripY(series, i).toFixed(1)}`,
    )
    .join(" ");
  return (
    <path
      d={d}
      fill="none"
      className="stroke-current opacity-70"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeDasharray={dashed ? "6 5" : undefined}
    />
  );
}

/** Faint volume under the price, so the strip reads before orderflow turns it into delta. */
function VolumeStrip() {
  const max = Math.max(...VOLUME);
  return (
    <g>
      {VOLUME.map((v, i) => {
        const h = (v / max) * DELTA_HALF;
        return (
          <rect
            key={i}
            x={x(i) - 6}
            y={DELTA_MID - h / 2}
            width="12"
            height={h}
            className="fill-current opacity-15"
          />
        );
      })}
    </g>
  );
}

function SessionChart({ lens, label }: { lens: Lens; label: string }) {
  const [bar, setBar] = useState<number | null>(null);

  const barFromPointer = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const vx = ((event.clientX - box.left) / box.width) * W;
    const i = Math.round((vx - LEFT) / STEP);
    return Math.min(Math.max(i, 0), CLOSES.length - 1);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = CLOSES.length - 1;
    const keys: Record<string, () => number | null> = {
      ArrowRight: () => (bar === null ? 0 : Math.min(bar + 1, last)),
      ArrowLeft: () => (bar === null ? last : Math.max(bar - 1, 0)),
      Home: () => 0,
      End: () => last,
      Escape: () => null,
    };
    const next = keys[event.key];
    if (!next) return;
    event.preventDefault();
    setBar(next());
  };

  return (
    <div
      tabIndex={0}
      role="group"
      aria-label={label}
      onKeyDown={onKeyDown}
      onBlur={() => setBar(null)}
      className="-mx-2 rounded-lg px-2 outline-offset-4"
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full touch-pan-y select-none"
        aria-hidden="true"
        onPointerMove={(e) => setBar(barFromPointer(e))}
        onPointerDown={(e) => setBar(barFromPointer(e))}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setBar(null);
        }}
      >
        {/* Price axis */}
        {[3780, 3800, 3820, 3840].map((p) => (
          <text
            key={p}
            x={LEFT - 14}
            y={y(p) + 5}
            textAnchor="end"
            className={cn(axisLabel, "opacity-55")}
          >
            {points.format(p)}
          </text>
        ))}
        {/* Time axis */}
        {[0, 8, 16, 23].map((i) => (
          <text
            key={i}
            x={x(i)}
            y={H - 6}
            textAnchor={i === 0 ? "start" : i === 23 ? "end" : "middle"}
            className={cn(axisLabel, "opacity-55")}
          >
            {barTime(i)}
          </text>
        ))}
        <line
          x1={LEFT}
          x2={RIGHT}
          y1={DELTA_MID}
          y2={DELTA_MID}
          className="stroke-current opacity-20"
          strokeWidth="1"
        />
        {lens.id === "macro" || lens.id === "options" ? <VolumeStrip /> : null}
        {lens.id === "stats" ? null : lens.id === "orderflow" ? (
          <text
            x={LEFT - 14}
            y={DELTA_MID + 5}
            textAnchor="end"
            className={cn(axisLabel, "opacity-55")}
          >
            delta
          </text>
        ) : (
          <text
            x={LEFT - 14}
            y={DELTA_MID + 5}
            textAnchor="end"
            className={cn(axisLabel, "opacity-55")}
          >
            vol
          </text>
        )}

        <LensLayer key={lens.id} lens={lens.id} />

        <path
          d={pricePath}
          fill="none"
          className="stroke-current"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {bar !== null ? (
          <g>
            <line
              x1={x(bar)}
              x2={x(bar)}
              y1={TOP - 8}
              y2={DELTA_MID + DELTA_HALF}
              className="stroke-current opacity-35"
              strokeWidth="1"
            />
            <circle
              cx={x(bar)}
              cy={y(CLOSES[bar])}
              r="5.5"
              strokeWidth="2.5"
              className="fill-paper stroke-current"
            />
          </g>
        ) : null}
        {/* The whole plot answers the pointer, not only the line. */}
        <rect x="0" y="0" width={W} height={H} fill="transparent" />
      </svg>

      <p className="mt-3 flex min-h-6 flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-paper-line pt-3 font-mono text-[13px] text-ink-2 tabular-nums">
        {bar === null ? (
          <span className="font-sans text-sm text-muted">
            Move across the chart to read each 15-minute bar.
          </span>
        ) : (
          <>
            <span className="text-ink">{barTime(bar)} ET</span>
            <span>{points.format(CLOSES[bar])}</span>
            <span className="text-accent">{lensReading(lens.id, bar)}</span>
          </>
        )}
      </p>
    </div>
  );
}

export function MarketLenses() {
  const [active, setActive] = useState<LensId>("macro");
  const base = useId();
  const lens = LENSES.find((l) => l.id === active) ?? LENSES[0];
  const tabId = (id: LensId) => `${base}-tab-${id}`;
  const panelId = `${base}-panel`;

  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const order = LENSES.map((l) => l.id);
    const at = order.indexOf(active);
    const moves: Record<string, number> = {
      ArrowRight: at + 1,
      ArrowDown: at + 1,
      ArrowLeft: at - 1,
      ArrowUp: at - 1,
      Home: 0,
      End: order.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = order[(moves[event.key] + order.length) % order.length];
    setActive(next);
    document.getElementById(tabId(next))?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-12">
      <div className="grid content-start gap-6">
        <div className="grid gap-2">
          <h3 className="font-display text-2xl font-extrabold">
            One move, four ways to read it
          </h3>
          <p className="text-base text-ink-2">
            The library covers four subjects. Pick one to see what it tells you
            about the same session.
          </p>
        </div>
        <div
          role="tablist"
          aria-label="Ways to read the move"
          onKeyDown={onTabKey}
          className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-1"
        >
          {LENSES.map((l) => {
            const selected = l.id === active;
            return (
              <button
                key={l.id}
                id={tabId(l.id)}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(l.id)}
                className={cn(
                  "grid gap-0.5 rounded-lg border px-3.5 py-3 text-left transition-[background-color,border-color,color] duration-150 active:scale-[0.99]",
                  selected
                    ? "border-line-strong bg-surface text-ink"
                    : "border-line text-ink-2 hover:bg-raised hover:text-ink lg:border-transparent",
                )}
              >
                <span className="flex items-center gap-2 font-semibold">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 shrink-0 transition-colors duration-150",
                      selected ? "bg-accent" : "bg-line-strong",
                    )}
                  />
                  {l.name}
                </span>
                <span className="pl-3.5 text-sm text-muted">{l.question}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(active)}
        className="min-w-0"
      >
        <div
          className={cn(graphSheet, "px-4 pt-4 pb-4 sm:px-7 sm:pt-6 sm:pb-5")}
        >
          <div className="flex items-start justify-between gap-4">
            <div
              key={lens.id}
              className="motion-safe:animate-[lens-text_450ms_var(--ease-out-expo)]"
            >
              <p className="font-hand text-hand-md leading-none sm:text-hand-lg">
                {lens.sheetTitle}
              </p>
              <p className="mt-1 font-hand text-note text-accent">
                {lens.sheetNote}
              </p>
            </div>
            <Badge className="mt-1 bg-paper">Example data</Badge>
          </div>
          <div className="mt-4">
            <SessionChart
              lens={lens}
              label={`Example session chart, ${lens.name} view. Use the left and right arrow keys to read each bar.`}
            />
          </div>
        </div>

        <div
          key={lens.id}
          className="mt-8 grid gap-6 motion-safe:animate-[lens-text_450ms_var(--ease-out-expo)] sm:grid-cols-[minmax(0,1fr)_13rem] sm:gap-10"
        >
          <p className="max-w-[36rem] text-lg text-ink-2">{lens.tells}</p>
          <div>
            <p className="text-sm font-medium text-ink">In the library</p>
            <ul className="mt-2 divide-y divide-line border-y border-line text-base">
              {lens.covers.map((topic) => (
                <li key={topic} className="py-2">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
