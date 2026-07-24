"use client";

import { motion } from "framer-motion";

/** Animated orbital system — brand graphic for the hero. */
export function HeroOrbit({ className }: { className?: string }) {
  return (
    <div
      className={className}
      aria-hidden
      style={{
        maskImage:
          "radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 75%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 75%)",
      }}
    >
      <svg
        viewBox="0 0 520 520"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="orbit-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7ee0ff" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#7ee0ff" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#c4a574" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id="orbit-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7ee0ff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#7ee0ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="260" cy="260" r="48" fill="url(#orbit-core)" />
        <circle cx="260" cy="260" r="10" fill="#7ee0ff" fillOpacity="0.85" />

        {[
          { r: 120, ry: 78, dur: 52, dir: 1, tilt: 18 },
          { r: 175, ry: 122, dur: 70, dir: -1, tilt: 46 },
          { r: 230, ry: 172, dur: 90, dir: 1, tilt: 72 },
        ].map((ring) => (
          <motion.g
            key={ring.r}
            style={{ transformOrigin: "260px 260px" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, rotate: 360 * ring.dir }}
            transition={{
              opacity: { duration: 0.9 },
              rotate: {
                duration: ring.dur,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            <ellipse
              cx="260"
              cy="260"
              rx={ring.r}
              ry={ring.ry}
              stroke="url(#orbit-stroke)"
              strokeWidth="1.2"
              transform={`rotate(${ring.tilt} 260 260)`}
            />
          </motion.g>
        ))}

        {[
          { angle: 18, r: 120, delay: 0 },
          { angle: 140, r: 175, delay: 0.35 },
          { angle: 250, r: 230, delay: 0.7 },
          { angle: 310, r: 175, delay: 1 },
        ].map((node) => {
          const rad = (node.angle * Math.PI) / 180;
          const x = 260 + Math.cos(rad) * node.r;
          const y = 260 + Math.sin(rad) * node.r * 0.72;
          return (
            <motion.g
              key={`${node.angle}-${node.r}`}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: [1, 1.15, 1] }}
              transition={{
                opacity: { delay: 0.45 + node.delay, duration: 0.5 },
                scale: {
                  delay: 1 + node.delay,
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            >
              <circle cx={x} cy={y} r="4.5" fill="#7ee0ff" fillOpacity="0.9" />
              <circle
                cx={x}
                cy={y}
                r="12"
                stroke="#7ee0ff"
                strokeOpacity="0.25"
                strokeWidth="1"
              />
            </motion.g>
          );
        })}

        <path
          d="M180 200 C220 140, 300 140, 340 200"
          stroke="#7ee0ff"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path
          d="M170 320 C230 380, 310 370, 360 300"
          stroke="#c4a574"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
      </svg>
    </div>
  );
}
