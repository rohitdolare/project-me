"use client";

import { motion } from "framer-motion";

type NodeMeshProps = {
  className?: string;
  variant?: "about" | "contact";
};

/** Subtle connected-node mesh — engineering graphic accent. */
export function NodeMesh({ className, variant = "about" }: NodeMeshProps) {
  const warm = variant === "contact";

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={`mesh-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop
            offset="0%"
            stopColor={warm ? "#c4a574" : "#7ee0ff"}
            stopOpacity="0.45"
          />
          <stop
            offset="100%"
            stopColor={warm ? "#7ee0ff" : "#c4a574"}
            stopOpacity="0.15"
          />
        </linearGradient>
      </defs>

      {[
        [40, 60],
        [120, 40],
        [210, 70],
        [300, 45],
        [360, 90],
        [80, 140],
        [180, 160],
        [270, 130],
        [340, 170],
        [60, 220],
        [150, 240],
        [250, 210],
        [330, 240],
      ].map(([x, y], i) => (
        <motion.circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 3.5 : 2.2}
          fill={warm ? "#c4a574" : "#7ee0ff"}
          fillOpacity={0.55}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04 }}
        />
      ))}

      <path
        d="M40 60 L120 40 L210 70 L300 45 L360 90 M120 40 L80 140 L180 160 L270 130 L340 170 M80 140 L60 220 L150 240 L250 210 L330 240 M180 160 L150 240 M270 130 L250 210 M210 70 L180 160"
        stroke={`url(#mesh-${variant})`}
        strokeWidth="1"
        strokeOpacity="0.7"
      />

      <motion.rect
        x="175"
        y="155"
        width="10"
        height="10"
        rx="1"
        stroke={warm ? "#c4a574" : "#7ee0ff"}
        strokeOpacity="0.5"
        transform="rotate(45 180 160)"
        animate={{ opacity: [0.35, 0.85, 0.35] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}
