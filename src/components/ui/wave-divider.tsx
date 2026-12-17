import { cn } from "@/lib/utils";

/**
 * Layered organic wave section dividers inspired by 21st.dev
 * Gradient Wave (@designali-in/components/gradient-wave, id 8614) &
 * Wave Separator (@serafimcloud/components/wave-separator, id 23174).
 * Rendered in dedicated flow containers between sections so waves NEVER overlap text.
 */

interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  accentBack?: string;
  accentMid?: string;
  variant?: "gentle" | "sweeping" | "calm" | "closing";
  flip?: boolean;
  className?: string;
}

const WAVE_PATHS = {
  gentle: {
    back: "M0,48 C260,96 520,8 840,56 C1080,92 1280,28 1440,52 L1440,120 L0,120 Z",
    mid: "M0,68 C320,24 620,98 960,54 C1180,26 1340,70 1440,58 L1440,120 L0,120 Z",
    front: "M0,84 C360,116 740,34 1120,76 C1260,92 1370,80 1440,74 L1440,120 L0,120 Z",
  },
  sweeping: {
    back: "M0,62 C220,14 480,104 780,46 C1060,-8 1280,78 1440,42 L1440,120 L0,120 Z",
    mid: "M0,78 C300,112 580,28 920,66 C1160,92 1320,44 1440,68 L1440,120 L0,120 Z",
    front: "M0,92 C280,52 660,114 1020,72 C1220,48 1360,84 1440,78 L1440,120 L0,120 Z",
  },
  calm: {
    back: "M0,56 C380,104 680,12 1060,64 C1240,88 1360,48 1440,56 L1440,120 L0,120 Z",
    mid: "M0,72 C300,32 680,96 1020,58 C1220,36 1360,76 1440,66 L1440,120 L0,120 Z",
    front: "M0,88 C420,58 780,112 1140,78 C1290,64 1380,82 1440,84 L1440,120 L0,120 Z",
  },
  closing: {
    back: "M0,66 C340,18 680,96 1040,48 C1240,22 1360,64 1440,50 L1440,120 L0,120 Z",
    mid: "M0,80 C280,106 640,34 980,74 C1200,100 1350,62 1440,72 L1440,120 L0,120 Z",
    front: "M0,94 C360,64 740,108 1120,82 C1280,70 1380,86 1440,88 L1440,120 L0,120 Z",
  },
};

export function WaveDivider({
  topColor,
  bottomColor,
  accentBack = "#d2e3f1",
  accentMid = "#dfecf6",
  variant = "gentle",
  flip = false,
  className,
}: WaveDividerProps) {
  const paths = WAVE_PATHS[variant];

  return (
    <div
      aria-hidden="true"
      className={cn("relative -my-px w-full overflow-hidden leading-none select-none", className)}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={cn(
          "block h-12 w-full sm:h-16 lg:h-20",
          flip && "-scale-x-100"
        )}
      >
        <path d={paths.back} fill={accentBack} opacity="0.65" />
        <path d={paths.mid} fill={accentMid} opacity="0.85" />
        <path d={paths.front} fill={bottomColor} />
      </svg>
    </div>
  );
}
