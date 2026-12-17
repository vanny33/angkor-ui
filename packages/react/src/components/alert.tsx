"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Info, CheckCircle2, AlertTriangle, AlertCircle, X } from "lucide-react";
import { cn } from "../utils/cn";

const alertVariants = cva(
  "relative w-full rounded-xl border p-4 text-sm transition-colors",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-foreground",
        info: "border-info/30 bg-info/10 text-foreground [&>div>svg]:text-info",
        success: "border-success/30 bg-success/10 text-foreground [&>div>svg]:text-success",
        warning: "border-warning/35 bg-warning/10 text-foreground [&>div>svg]:text-amber-500",
        destructive: "border-destructive/35 bg-destructive/10 text-foreground [&>div>svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const alertIconMap = {
  default: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  destructive: AlertCircle,
};

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      className,
      variant = "default",
      title,
      description,
      icon,
      dismissible = false,
      onDismiss,
      children,
      ...props
    },
    ref
  ) => {
    const [dismissed, setDismissed] = React.useState(false);

    if (dismissed) return null;

    const DefaultIcon = alertIconMap[variant || "default"];

    const handleDismiss = () => {
      setDismissed(true);
      onDismiss?.();
    };

    return (
      <div
        ref={ref}
        role={variant === "destructive" || variant === "warning" ? "alert" : "status"}
        className={cn(alertVariants({ variant }), dismissible && "pr-10", className)}
        {...props}
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 shrink-0">
            {icon !== undefined ? icon : <DefaultIcon className="h-5 w-5" />}
          </span>
          <div className="flex-1 min-w-0 space-y-1">
            {title && <h5 className="font-semibold leading-snug tracking-tight">{title}</h5>}
            {description && (
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {description}
              </p>
            )}
            {children}
          </div>
        </div>

        {dismissible && (
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss alert"
            className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = "Alert";

export { Alert, alertVariants };
