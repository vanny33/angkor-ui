"use client";

import * as React from "react";
import Link from "next/link";
import { Terminal, Eye, Code, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { componentsData } from "@/data/components-data";
import { Locale } from "@/components/translation-provider";
import { PreviewCard } from "@/components/preview-card";
import { CodeBlock } from "@/components/code-block";

interface ComponentPageClientProps {
  locale: Locale;
  slug: string;
}

export function ComponentPageClient({ locale, slug }: ComponentPageClientProps) {
  const comp = componentsData[slug];

  if (!comp) {
    return (
      <div className="p-4 border border-destructive bg-destructive/10 rounded-md">
        Component not found: {slug}
      </div>
    );
  }

  const enHeadings = {
    install: "Installation",
    usage: "Usage Example",
    props: "Props Reference",
    propName: "Prop",
    propType: "Type",
    propDefault: "Default",
    propDesc: "Description",
    a11y: "Accessibility (a11y)",
    styling: "Custom Styling Accent",
  };

  const kmHeadings = {
    install: "របៀបដំឡើង",
    usage: "ឧទាហរណ៍នៃការប្រើប្រាស់",
    props: "លក្ខណៈសម្បត្តិ (Props Reference)",
    propName: "ឈ្មោះ Prop",
    propType: "ប្រភេទ",
    propDefault: "តម្លៃលំនាំដើម",
    propDesc: "ការពិពណ៌នា",
    a11y: "លទ្ធភាពប្រើប្រាស់ (Accessibility)",
    styling: "ការកំណត់រចនាប័ទ្មផ្ទាល់ខ្លួន",
  };

  const h = locale === "km" ? kmHeadings : enHeadings;

  const slugs = Object.keys(componentsData);
  const currentIndex = slugs.indexOf(slug);
  const prevSlug = currentIndex > 0 ? slugs[currentIndex - 1] : null;
  const nextSlug = currentIndex >= 0 && currentIndex < slugs.length - 1 ? slugs[currentIndex + 1] : null;

  return (
    <div className="max-w-4xl space-y-10">
      {/* Title Header */}
      <div className="space-y-2.5">
        <div className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
          {locale === "en" ? "Component" : "សមាសភាគ"}
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-snug">{comp.name}</h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          {comp.desc[locale]}
        </p>
      </div>

      <div className="border-t border-border"></div>

      {/* Live Preview Container */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Eye className="h-5 w-5 text-primary" />
          {locale === "en" ? "Live Preview" : "ការបង្ហាញផ្ទាល់"}
        </h2>
        <PreviewCard locale={locale} code={comp.codeExample}>
          {comp.renderPreview(locale)}
        </PreviewCard>
      </section>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Terminal className="h-5 w-5 text-primary" />
          {h.install}
        </h2>
        <CodeBlock code={comp.installCmd} />
      </section>

      {/* Usage Example */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Code className="h-5 w-5 text-primary" />
          {h.usage}
        </h2>
        <CodeBlock code={comp.codeExample} />
      </section>

      {/* Props Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold">{h.props}</h2>
        <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
          <table className="w-full min-w-[600px] divide-y divide-border text-sm">
            <thead className="bg-muted/50 font-semibold text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 w-[18%]">{h.propName}</th>
                <th className="px-4 py-3 w-[32%]">{h.propType}</th>
                <th className="px-4 py-3 w-[14%]">{h.propDefault}</th>
                <th className="px-4 py-3 w-[36%]">{h.propDesc}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {comp.props.map((prop, idx) => (
                <tr key={idx} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3 align-top">
                    <code className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-primary">
                      {prop.name}
                    </code>
                  </td>
                  <td className="px-4 py-3 align-top font-mono text-xs text-muted-foreground break-words">
                    {prop.type}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground/80">
                      {prop.default}
                    </code>
                  </td>
                  <td className="px-4 py-3 align-top text-muted-foreground leading-relaxed">
                    {prop.desc[locale]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Custom Styling Accent */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold">{h.styling}</h2>
        <div className="flex flex-col gap-4 p-6 border border-border bg-card rounded-lg shadow-sm">
          <div className="flex items-center justify-center p-6 border border-dashed border-border rounded-lg bg-muted/20 w-full">
            {comp.renderCustomStyle()}
          </div>
          <div className="w-full">
            <CodeBlock code={comp.customStyleCode} />
          </div>
        </div>
      </section>

      {/* Accessibility Notes */}
      <section className="space-y-3 bg-primary/5 border border-primary/15 p-6 rounded-xl">
        <h2 className="text-lg font-bold flex items-center gap-2 text-primary">
          <Shield className="h-5 w-5" />
          {h.a11y}
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground leading-relaxed">
          {comp.a11yNotes[locale].map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      </section>

      {/* Previous / Next Component Pagination */}
      <nav aria-label="Component pagination" className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-border">
        {prevSlug ? (
          <Link
            href={`/${locale}/docs/components/${prevSlug}`}
            className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/40"
          >
            <ChevronLeft className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-x-0.5" />
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">
                {locale === "en" ? "Previous" : "មុន"}
              </span>
              <span className="text-sm font-semibold text-foreground group-hover:text-primary">
                {componentsData[prevSlug].name}
              </span>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextSlug && (
          <Link
            href={`/${locale}/docs/components/${nextSlug}`}
            className="group flex items-center justify-end gap-3 rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-primary/40 hover:bg-accent/40"
          >
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">
                {locale === "en" ? "Next" : "បន្ទាប់"}
              </span>
              <span className="text-sm font-semibold text-foreground group-hover:text-primary">
                {componentsData[nextSlug].name}
              </span>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </nav>
    </div>
  );
}
