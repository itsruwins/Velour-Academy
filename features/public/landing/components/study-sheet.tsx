import { cn } from "@/lib/utils";

/*
 * Drawn study sheets in the style of the Velour Team's own notes: graph paper,
 * a chart in ink, the key level in red, and handwritten labels. Illustrations
 * only (aria-hidden); they show the kind of material, not a real lesson. The
 * side-sheet topics come from the library description on this page.
 */

// Handwritten chart labels: larger on phones, where the sheet is drawn small.
const label = "font-hand text-note-lg sm:text-note";

// Volume profile rows: [y, length]. The red row is the point of control (POC).
const PROFILE: [number, number][] = [
  [28, 30],
  [44, 48],
  [60, 72],
  [76, 60],
  [124, 14],
  [140, 10],
  [172, 62],
  [188, 94],
  [204, 78],
  [220, 44],
  [236, 26],
];
const POC_Y = 188;
// The value area high sits above the POC: higher price, smaller y.
const VAH_Y = 132;

function ValueAreaChart() {
  return (
    <svg
      viewBox="0 0 560 290"
      className="block h-auto w-full"
      aria-hidden="true"
    >
      {PROFILE.map(([y, length]) => (
        <rect
          key={y}
          x="8"
          y={y}
          width={length}
          height="12"
          className={y === POC_Y ? "fill-accent" : "fill-current opacity-15"}
        />
      ))}
      <line
        x1="8"
        x2="552"
        y1={VAH_Y}
        y2={VAH_Y}
        className="stroke-current"
        strokeWidth="1.5"
        strokeDasharray="7 6"
      />
      <line
        x1="8"
        x2="552"
        y1={POC_Y + 6}
        y2={POC_Y + 6}
        className="stroke-accent"
        strokeWidth="2"
      />
      {/* Price falls fast through the value area, recovers, and retests the value area high from above. */}
      <path
        d="M120 92 C150 46 168 128 196 84 S236 40 258 66 S290 208 314 226 S350 178 368 200 S404 248 424 206 S460 132 486 132 S520 108 548 96"
        fill="none"
        className="stroke-current"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="486" cy={VAH_Y} r="6" className="fill-accent" />
      <g className={label}>
        <text x="298" y={VAH_Y - 10} className="fill-current">
          [value area high]
        </text>
        <text x="104" y={POC_Y + 30} className="fill-accent">
          point of control
        </text>
        <text x="494" y={VAH_Y + 30} className="fill-accent">
          retest
        </text>
      </g>
      <rect
        x="214"
        y="242"
        width="140"
        height="34"
        rx="7"
        fill="none"
        className="stroke-current"
        strokeWidth="1.5"
      />
      {/* Centred on the box at both label sizes. */}
      <text
        x="284"
        y="259"
        textAnchor="middle"
        dominantBaseline="central"
        className={cn(label, "fill-current")}
      >
        [fast move]
      </text>
    </svg>
  );
}

// Candles: [open, close, high, low] in chart y (smaller is higher).
const CANDLES: [number, number, number, number][] = [
  [200, 170, 160, 214],
  [172, 186, 150, 200],
  [186, 140, 128, 196],
  [142, 120, 104, 154],
  [118, 150, 108, 162],
  [150, 126, 116, 168],
  [124, 88, 70, 136],
  [90, 104, 76, 120],
  [104, 140, 96, 152],
  [140, 118, 108, 158],
  [116, 80, 60, 126],
  [82, 66, 50, 96],
];

function CandlesChart() {
  return (
    <svg
      viewBox="0 0 560 290"
      className="block h-auto w-full"
      aria-hidden="true"
    >
      {CANDLES.map(([open, close, high, low], i) => {
        const x = 30 + i * 42;
        const up = close < open;
        return (
          <g key={i}>
            <line
              x1={x + 9}
              x2={x + 9}
              y1={high}
              y2={low}
              className="stroke-current"
              strokeWidth="1.5"
            />
            <rect
              x={x}
              y={Math.min(open, close)}
              width="18"
              height={Math.max(Math.abs(open - close), 2)}
              className={cn(
                "stroke-current",
                i === 6
                  ? "fill-accent stroke-accent"
                  : up
                    ? "fill-paper"
                    : "fill-current",
              )}
              strokeWidth="1.5"
            />
          </g>
        );
      })}
    </svg>
  );
}

function MacroChart() {
  const bars = [48, 62, 40, 70, 56, 90, 52, 64, 118, 60, 44, 80];
  return (
    <svg
      viewBox="0 0 560 290"
      className="block h-auto w-full"
      aria-hidden="true"
    >
      <line
        x1="8"
        x2="552"
        y1="140"
        y2="140"
        className="stroke-current"
        strokeWidth="1.5"
        strokeDasharray="7 6"
      />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={24 + i * 44}
          y={278 - h}
          width="24"
          height={h}
          className={i === 8 ? "fill-accent" : "fill-current opacity-15"}
        />
      ))}
      <path
        d="M24 120 C70 96 104 150 150 112 S232 52 272 84 S330 150 380 118 S470 60 540 74"
        fill="none"
        className="stroke-current"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

type StudySheetProps = {
  variant: "value-area" | "candles" | "macro";
  className?: string;
};

const shell =
  "bg-graph rounded-xl border border-paper-line px-6 pt-5 pb-6 text-ink shadow-[0_1px_2px_rgb(0_0_0/0.05),0_24px_48px_-24px_rgb(0_0_0/0.28)] sm:px-8 sm:pt-7";

export function StudySheet({ variant, className }: StudySheetProps) {
  if (variant === "value-area") {
    return (
      <div aria-hidden="true" className={cn(shell, className)}>
        <p className="font-hand text-hand-md leading-none sm:text-hand-lg">
          Value area &amp; point of control
        </p>
        <p className="mt-1 font-hand text-note text-accent sm:text-note-lg">
          where most volume traded
        </p>
        <div className="mt-4">
          <ValueAreaChart />
        </div>
      </div>
    );
  }

  // Side sheets: only a strip shows past the front sheet, so each title sits on its visible
  // edge, and is left out on phones, where the strip is too narrow to read.
  const candles = variant === "candles";
  return (
    <div aria-hidden="true" className={cn(shell, className)}>
      <p
        className={cn(
          "hidden font-hand text-hand-md leading-none sm:block",
          candles ? "text-left" : "text-right",
        )}
      >
        {candles ? "Candles" : "CPI & NFP"}
      </p>
      <div className="mt-10">{candles ? <CandlesChart /> : <MacroChart />}</div>
    </div>
  );
}
