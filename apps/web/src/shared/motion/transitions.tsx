"use client";

import * as React from "react";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/shared/lib/cn";
import {
  duration,
  easing,
  enterTransition,
  staggerContainer,
  variants,
  type MotionPreset,
} from "./presets";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function FadeIn({
  preset = "fadeUp",
  delay = 0,
  inView = false,
  once = true,
  className,
  children,
}: {
  preset?: MotionPreset;
  delay?: number;
  inView?: boolean;
  once?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={variants[preset]}
      initial={reduce ? false : "hidden"}
      animate={inView ? undefined : "visible"}
      whileInView={inView ? "visible" : undefined}
      viewport={{ once, amount: 0.3 }}
      exit="exit"
      transition={{ ...enterTransition, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Reveal(props: Omit<React.ComponentProps<typeof FadeIn>, "inView">) {
  return <FadeIn {...props} inView />;
}

export function Stagger({
  stagger = 0.06,
  delay = 0,
  inView = false,
  className,
  children,
}: {
  stagger?: number;
  delay?: number;
  inView?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={staggerContainer(stagger, delay)}
      initial={reduce ? false : "hidden"}
      animate={inView ? undefined : "visible"}
      whileInView={inView ? "visible" : undefined}
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  preset = "fadeUp",
  className,
  children,
}: {
  preset?: MotionPreset;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div className={className} variants={variants[preset]} transition={enterTransition}>
      {children}
    </motion.div>
  );
}

export function GlowPulse({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("relative", className)}>
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-[10px] ring-primary/15 motion-reduce:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
      />
      {children}
    </div>
  );
}

export function Presence({
  show,
  preset = "fade",
  className,
  children,
}: {
  show: boolean;
  preset?: MotionPreset;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div
          key="presence"
          className={className}
          variants={variants[preset]}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={reduce ? { duration: 0 } : enterTransition}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function HoverLift({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn("rounded-xl transition-shadow hover:shadow-lg", className)}
      whileHover={reduce ? undefined : { y: -4 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      transition={{ duration: duration.fast, ease: easing.standard }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedHeight({
  open,
  className,
  children,
}: {
  open: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="content"
          className="overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: reduce ? 0 : duration.base, ease: easing.standard }}
        >
          <div className={className}>{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SlidingTabs({
  items,
  value,
  onValueChange,
  className,
}: {
  items: { value: string; label: React.ReactNode }[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}) {
  const id = React.useId();
  const reduce = useReducedMotion();

  return (
    <div
      role="tablist"
      className={cn("relative inline-flex gap-1 rounded-lg bg-muted p-1", className)}
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "relative cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId={`sliding-tab-${id}`}
                className="absolute inset-0 rounded-md bg-background shadow-sm"
                transition={{ duration: reduce ? 0 : duration.slow, ease: easing.emphasized }}
              />
            )}
            <span className="relative">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function CountUp({
  to,
  from = 0,
  format = (n) => Math.round(n).toLocaleString("ko-KR"),
  className,
}: {
  to: number;
  from?: number;
  format?: (value: number) => string;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const formatRef = React.useRef(format);

  React.useEffect(() => {
    formatRef.current = format;
  }, [format]);

  React.useEffect(() => {
    const node = ref.current;
    if (!inView || !node) return;
    if (reduce) {
      node.textContent = formatRef.current(to);
      return;
    }
    const controls = animate(from, to, {
      duration: duration.slower * 1.5,
      ease: easing.emphasized,
      onUpdate: (v) => {
        node.textContent = formatRef.current(v);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, from, to]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {format(from)}
    </span>
  );
}
