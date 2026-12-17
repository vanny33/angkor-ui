"use client";

import * as React from "react";
import { CheckCircle2, AlertCircle, Info, Loader2, X, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { cn } from "../utils/cn";
import { useToast, type ToastItem, type ToastVariant } from "../hooks/use-toast";

export interface ToasterProps {
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  animated?: boolean;
  locale?: "km" | "en";
}

const toastIcons: Record<ToastVariant, React.ComponentType<any> | null> = {
  default: null,
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
  loading: Loader2,
};

export function Toaster({
  position = "bottom-right",
  animated = true,
  locale = "km",
}: ToasterProps) {
  const { toasts, dismiss, remove } = useToast();

  const viewportClasses = {
    "top-right": "top-0 right-0 flex-col-reverse",
    "top-left": "top-0 left-0 flex-col-reverse",
    "bottom-right": "bottom-0 right-0 flex-col",
    "bottom-left": "bottom-0 left-0 flex-col",
  };

  return (
    <div
      aria-live="polite"
      className={cn(
        "fixed z-50 flex max-h-screen w-full md:max-w-[420px] p-4 pointer-events-none gap-3 overflow-visible",
        viewportClasses[position]
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {toasts
          .filter((t) => t.open !== false)
          .map((toast) => (
            <ToastItemComponent
              key={toast.id}
              toast={toast}
              position={position}
              animated={animated}
              locale={locale}
              onClose={() => dismiss(toast.id)}
              onRemoveComplete={() => remove(toast.id)}
            />
          ))}
      </AnimatePresence>
    </div>
  );
}

interface ToastItemProps {
  toast: ToastItem;
  position: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  animated: boolean;
  locale: "km" | "en";
  onClose: () => void;
  onRemoveComplete: () => void;
}

const ToastItemComponent = React.forwardRef<HTMLDivElement, ToastItemProps>(function ToastItemComponent(
  {
    toast,
    position,
    animated,
    locale,
    onClose,
    onRemoveComplete,
  },
  ref
) {
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated && !prefersReduced;

  const { id, variant = "default", title, description, action, duration = 5000 } = toast;
  const Icon = toastIcons[variant];

  // Pause on hover timer logic
  const timerRef = React.useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = React.useRef<number>(0);
  const remainingTimeRef = React.useRef<number>(duration);
  const [isPaused, setIsPaused] = React.useState(false);

  const startTimer = React.useCallback(() => {
    if (variant === "loading") return;
    if (timerRef.current || remainingTimeRef.current <= 0) return;
    startTimeRef.current = Date.now();
    timerRef.current = setTimeout(() => {
      onClose();
    }, remainingTimeRef.current);
  }, [onClose, variant]);

  const pauseTimer = React.useCallback(() => {
    setIsPaused(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
      remainingTimeRef.current = Math.max(
        0,
        remainingTimeRef.current - (Date.now() - startTimeRef.current)
      );
    }
  }, []);

  const resumeTimer = React.useCallback(() => {
    setIsPaused(false);
    startTimer();
  }, [startTimer]);

  React.useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    remainingTimeRef.current = duration;
    if (variant !== "loading") {
      startTimer();
    }
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [id, duration, variant, startTimer]);

  // Translate default messages if needed
  const displayTitle = React.useMemo(() => {
    if (title) return title;
    if (variant === "success") return locale === "km" ? "រក្សាទុកដោយជោគជ័យ" : "Saved successfully";
    if (variant === "error") return locale === "km" ? "មិនអាចរក្សាទុកបានទេ" : "Unable to save";
    if (variant === "loading") return locale === "km" ? "កំពុងដំណើរការ..." : "Loading...";
    return "";
  }, [title, variant, locale]);

  // Motion animation presets matching position
  const isTop = position.startsWith("top");
  const isLeft = position.endsWith("left");

  const variants = {
    initial: {
      opacity: 0,
      x: shouldAnimate ? (isLeft ? -80 : 80) : 0,
      y: shouldAnimate ? (isTop ? -16 : 16) : 0,
      scale: shouldAnimate ? 0.94 : 1,
    },
    animate: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: shouldAnimate
        ? { type: "spring" as const, stiffness: 420, damping: 28, mass: 0.9 }
        : { duration: 0 },
    },
    exit: {
      opacity: 0,
      x: shouldAnimate ? (isLeft ? -100 : 100) : 0,
      scale: shouldAnimate ? 0.92 : 1,
      transition: shouldAnimate
        ? { duration: 0.2, ease: [0.4, 0, 1, 1] as const }
        : { duration: 0 },
    },
  };

  // Toast variant colors
  const variantStyles = {
    default: "bg-background text-foreground border-border",
    success: "bg-background border-success/50 text-foreground",
    error: "bg-background border-destructive/50 text-foreground",
    warning: "bg-background border-warning/60 text-foreground",
    info: "bg-background border-info/50 text-foreground",
    loading: "bg-background border-border text-foreground",
  };

  const progressColors = {
    default: "bg-primary/60",
    success: "bg-success",
    error: "bg-destructive",
    warning: "bg-amber-500",
    info: "bg-info",
    loading: "bg-primary",
  };

  const iconColors = {
    default: "text-muted-foreground",
    success: "text-success",
    error: "text-destructive",
    warning: "text-amber-500",
    info: "text-info",
    loading: "text-primary animate-spin",
  };

  return (
    <motion.div
      ref={ref}
      layout
      variants={variants}
      initial={shouldAnimate ? "initial" : false}
      animate="animate"
      exit="exit"
      drag={shouldAnimate ? "x" : false}
      dragDirectionLock
      dragConstraints={{ left: isLeft ? -160 : 0, right: isLeft ? 0 : 160 }}
      dragElastic={0.2}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 400) {
          onClose();
        }
      }}
      onAnimationComplete={(definition) => {
        if (definition === "exit") onRemoveComplete();
      }}
      onMouseEnter={pauseTimer}
      onMouseLeave={resumeTimer}
      role={variant === "error" || variant === "warning" ? "alert" : "status"}
      className={cn(
        "pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-lg border p-4 pr-9 shadow-lg backdrop-blur-md",
        variantStyles[variant]
      )}
    >
      <div className="flex items-start gap-3 min-w-0">
        {Icon && (
          <span className={cn("mt-0.5 shrink-0", iconColors[variant])}>
            <Icon className="h-5 w-5" />
          </span>
        )}
        <div className="grid gap-1 min-w-0">
          {displayTitle && <h3 className="text-sm font-semibold leading-snug break-words">{displayTitle}</h3>}
          {description && <div className="text-xs opacity-90 leading-relaxed break-words">{description}</div>}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {action && <div className="pointer-events-auto">{action}</div>}
        <button
          type="button"
          onClick={onClose}
          aria-label={locale === "km" ? "បិទដំណឹង" : "Dismiss notification"}
          className="absolute right-2 top-2 rounded-md p-1 text-foreground/60 transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Smooth countdown progress bar */}
      {variant !== "loading" && duration > 0 && duration < 60000 && (
        <motion.div
          key={`${id}-${variant}-${duration}`}
          initial={{ scaleX: 1 }}
          animate={{ scaleX: isPaused ? undefined : 0 }}
          transition={{ duration: duration / 1000, ease: "linear" }}
          style={{ transformOrigin: "left" }}
          className={cn("absolute bottom-0 left-0 right-0 h-0.5 opacity-80", progressColors[variant])}
        />
      )}
    </motion.div>
  );
});
