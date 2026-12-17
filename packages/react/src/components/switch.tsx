"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../utils/cn";

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  size?: "sm" | "md";
  animated?: boolean;
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      className,
      checked,
      defaultChecked = false,
      onCheckedChange,
      label,
      description,
      size = "md",
      animated = true,
      disabled = false,
      id,
      onClick,
      ...props
    },
    ref
  ) => {
    const [uncontrolledChecked, setUncontrolledChecked] = React.useState(defaultChecked);
    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : uncontrolledChecked;

    const prefersReduced = useReducedMotion();
    const shouldAnimate = animated && !prefersReduced;

    const generatedId = React.useId();
    const switchId = id || `switch-${generatedId}`;
    const descId = `desc-${switchId}`;

    const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      const next = !isChecked;
      if (!isControlled) {
        setUncontrolledChecked(next);
      }
      onCheckedChange?.(next);
      onClick?.(e);
    };

    const trackClasses = size === "sm" ? "h-5 w-9" : "h-6 w-11";
    const thumbSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
    const thumbTranslate = size === "sm" ? 16 : 20;

    return (
      <div className="flex items-start gap-3">
        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-describedby={description ? descId : undefined}
          disabled={disabled}
          onClick={handleToggle}
          data-state={isChecked ? "checked" : "unchecked"}
          className={cn(
            "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
            isChecked ? "bg-primary" : "bg-input",
            trackClasses,
            className
          )}
          {...props}
        >
          {shouldAnimate ? (
            <motion.span
              animate={{ x: isChecked ? thumbTranslate : 0 }}
              transition={{ type: "spring", stiffness: 520, damping: 32 }}
              className={cn(
                "pointer-events-none block rounded-full bg-background shadow-md ring-0",
                thumbSize
              )}
            />
          ) : (
            <span
              className={cn(
                "pointer-events-none block rounded-full bg-background shadow-md ring-0 transition-transform",
                thumbSize,
                isChecked ? (size === "sm" ? "translate-x-4" : "translate-x-5") : "translate-x-0"
              )}
            />
          )}
        </button>

        {(label || description) && (
          <div className="grid gap-1 leading-snug select-none min-w-0">
            {label && (
              <label
                htmlFor={switchId}
                className={cn(
                  "text-sm font-medium cursor-pointer",
                  disabled && "cursor-not-allowed opacity-50"
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <span
                id={descId}
                className={cn("text-xs text-muted-foreground", disabled && "opacity-50")}
              >
                {description}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

Switch.displayName = "Switch";

export { Switch };
