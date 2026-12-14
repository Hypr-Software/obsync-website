"use client";
import { useId } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Check, Fingerprint, KeyRound, Lock } from "lucide-react";
const shieldPath = "M120 34 L192 60 V118 C192 162 162 192 120 208 C78 192 48 162 48 118 V60 Z";
const innerShieldPath = "M120 58 L172 77 V118 C172 152 150 176 120 188 C90 176 68 152 68 118 V77 Z";
const badges = [
  {
    label: "AES-256-GCM",
    icon: KeyRound,
    className: "left-2.5 top-8.5 translate-z-4.5",
    delay: 0,
  },
  {
    label: "Keystore",
    icon: Fingerprint,
    className: "right-2.5 top-14 translate-z-6.5",
    delay: 1.3,
  },
  {
    label: "No tokens in argv",
    icon: Lock,
    className: "left-5 bottom-11 translate-z-5.5",
    delay: 2.4,
  },
];
const ease = [0.22, 1, 0.36, 1] as const;
export default function SecurityShield() {
  const reduce = !!useReducedMotion();
  const clipId = useId();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tiltX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), {
    stiffness: 160,
    damping: 18,
  });
  const tiltY = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), {
    stiffness: 160,
    damping: 18,
  });
  const rotateX = useTransform(tiltX, value => `${value}deg`);
  const rotateY = useTransform(tiltY, value => `${value}deg`);
  // CSS custom properties keep the pointer-driven tilt out of inline styles.
  const tiltStyle: Record<`--${string}`, MotionValue<string>> = {
    "--tilt-x": rotateX,
    "--tilt-y": rotateY,
  };
  const track = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const release = () => {
    px.set(0);
    py.set(0);
  };
  return (
    <div className="relative flex h-full min-h-95 w-full flex-col">
      <div className="@container relative min-h-55 flex-1 overflow-hidden">
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-0 dark:dot-grid-dark"
        />

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease }}
          onPointerMove={track}
          onPointerLeave={release}
          className="perspective-midrange absolute inset-0 flex items-center justify-center p-4"
        >
          <motion.div
            style={tiltStyle}
            className="shield-tilt origin-center relative size-60 shrink-0 scale-85 @sm:scale-100 @2xl:scale-112"
          >
            <div
              aria-hidden="true"
              className="absolute inset-3.5 rounded-full border border-dashed border-neutral-300 motion-safe:animate-spin-slow dark:border-neutral-700"
            />
            <div
              aria-hidden="true"
              className="absolute inset-8.5 rounded-full bg-neutral-900/[0.04] blur-2xl dark:bg-white/[0.06]"
            />

            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              className="absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <clipPath id={clipId}>
                  <path d={shieldPath} />
                </clipPath>
              </defs>
              <path
                d={shieldPath}
                strokeWidth={1.25}
                className="fill-neutral-100 stroke-neutral-300 dark:fill-neutral-800 dark:stroke-neutral-700"
              />
              <path
                d={innerShieldPath}
                strokeWidth={1}
                className="fill-white stroke-neutral-200 dark:fill-neutral-950 dark:stroke-neutral-800"
              />
              {!reduce && (
                <motion.g clipPath={`url(#${clipId})`}>
                  <motion.rect
                    x={40}
                    width={160}
                    height={28}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: [20, 200], opacity: [0, 0.9, 0.9, 0] }}
                    transition={{
                      duration: 3.4,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      ease: "easeInOut",
                      times: [0, 0.15, 0.85, 1],
                    }}
                    className="fill-neutral-900/[0.08] dark:fill-white/[0.1]"
                  />
                  <motion.line
                    x1={40}
                    x2={200}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: [20, 200], opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 3.4,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      ease: "easeInOut",
                      times: [0, 0.15, 0.85, 1],
                    }}
                    stroke="currentColor"
                    strokeWidth={1.25}
                    className="text-neutral-900 dark:text-white"
                  />
                </motion.g>
              )}
              <g className="fill-neutral-900 dark:fill-white">
                <circle cx={120} cy={116} r={13} />
                <path d="M114 124 h12 l3 22 h-18 z" />
              </g>
              <circle cx={120} cy={116} r={5} className="fill-white dark:fill-neutral-950" />
            </svg>

            {badges.map(badge => {
              const Icon = badge.icon;
              return (
                <motion.span
                  key={badge.label}
                  animate={reduce ? undefined : { y: [0, -5, 0] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: badge.delay,
                  }}
                  className={`absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 shadow-sm will-change-transform dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 ${badge.className}`}
                >
                  <Icon className="h-3 w-3 text-neutral-500 dark:text-neutral-400" />
                  {badge.label}
                </motion.span>
              );
            })}

            <motion.span
              initial={{ scale: reduce ? 1 : 0.6, opacity: reduce ? 1 : 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5, ease }}
              className="translate-z-7.5 absolute bottom-7 right-8 flex h-8 w-8 items-center justify-center rounded-full border-3 border-white bg-neutral-900 text-white shadow-lg dark:border-neutral-900 dark:bg-white dark:text-neutral-900 dark:shadow-none"
            >
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
