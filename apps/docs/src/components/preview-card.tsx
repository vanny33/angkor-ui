"use client";

import React, { useState } from "react";
import { Sun, Moon, Sparkles, RotateCcw, Code2, Eye } from "lucide-react";
import { Button } from "@angkor-ui/react";
import { CodeBlock } from "./code-block";

interface PreviewCardProps {
  children: React.ReactNode;
  locale: "en" | "km";
  code?: string;
}

export function PreviewCard({ children, locale, code }: PreviewCardProps) {
  const [isPreviewDark, setIsPreviewDark] = useState(false);
  const [isAnimated, setIsAnimated] = useState(true);
  const [activeView, setActiveView] = useState<"preview" | "code">("preview");
  const [resetKey, setResetKey] = useState(0);

  // Preview examples are usually wrapped in layout elements. Walk that small tree so
  // the toggle reaches the actual Angkor UI controls instead of leaking an
  // `animated` attribute onto a native div.
  const withPreviewProps = (node: React.ReactNode): React.ReactNode => {
    if (Array.isArray(node)) {
      return node.map(withPreviewProps);
    }

    if (!React.isValidElement(node)) return node;

    const childProps = node.props as { children?: React.ReactNode };
    const nextChildren = childProps.children === undefined
      ? undefined
      : withPreviewProps(childProps.children);

    if (node.type === Button) {
      return React.cloneElement(
        node as React.ReactElement<{ animated?: boolean }>,
        { animated: isAnimated }
      );
    }

    // Passing a single element through unchanged is important for Radix `asChild`.
    return React.cloneElement(node, undefined, nextChildren);
  };

  const childrenWithProps = withPreviewProps(children);

  return (
    <div className="rounded-xl border border-border overflow-hidden bg-background shadow-sm">
      {/* Action Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-border bg-muted/40 select-none">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
          </span>
          {code ? (
            <div className="inline-flex items-center rounded-md border border-border bg-background p-0.5 ml-1">
              <button
                type="button"
                onClick={() => setActiveView("preview")}
                className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  activeView === "preview"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Eye className="h-3 w-3" />
                {locale === "en" ? "Preview" : "មើលផ្ទាល់"}
              </button>
              <button
                type="button"
                onClick={() => setActiveView("code")}
                className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  activeView === "code"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Code2 className="h-3 w-3" />
                {locale === "en" ? "Code" : "កូដ"}
              </button>
            </div>
          ) : (
            <span className="text-xs font-semibold text-muted-foreground ml-1">
              {locale === "en" ? "Interactive Canvas" : "កន្លែងសាកល្បងសមាសភាគ"}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {/* Animated Toggle */}
          <Button
            variant={isAnimated ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setIsAnimated(!isAnimated)}
            leftIcon={<Sparkles className={`h-3.5 w-3.5 ${isAnimated ? "text-amber-500" : "text-muted-foreground"}`} />}
            className="text-xs h-7 px-2.5"
            animated={false}
          >
            {locale === "en" ? "Motion" : "ចលនា"}: {isAnimated ? (locale === "en" ? "On" : "បើក") : (locale === "en" ? "Off" : "បិទ")}
          </Button>

          {/* Reset Preview State */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setResetKey((k) => k + 1)}
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
            animated={false}
            aria-label={locale === "en" ? "Reset preview" : "កំណត់ឡើងវិញ"}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>

          {/* Dark Mode Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsPreviewDark(!isPreviewDark)}
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
            animated={false}
            aria-label="Toggle preview dark mode"
          >
            {isPreviewDark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5" />}
          </Button>
        </div>
      </div>

      {activeView === "code" && code ? (
        <div className="p-4 bg-background">
          <CodeBlock code={code} />
        </div>
      ) : (
        <div
          key={resetKey}
          className={`flex items-center justify-center p-4 sm:p-8 lg:p-12 min-h-[220px] sm:min-h-[240px] transition-colors bg-dot-grid overflow-x-auto ${
            isPreviewDark ? "dark bg-zinc-950 text-zinc-50" : "bg-background text-foreground"
          }`}
        >
          <div className="w-full min-w-0 flex justify-center">{childrenWithProps}</div>
        </div>
      )}
    </div>
  );
}
