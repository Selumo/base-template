"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/shared/ui/primitives/badge";
import { siteConfig } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqBlockProps {
  items?: readonly FaqItem[];
}

/** AEO / GEO JSON-LD(FAQPage)와 데이터를 공유하는 FAQ 아코디언 배치 블록 */
export function FaqBlock({ items = siteConfig.faqs }: FaqBlockProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section id="faq" className="space-y-6 rounded-2xl border border-border bg-background p-8">
      <div className="text-center">
        <Badge variant="secondary">FAQ · AEO</Badge>
        <h2 className="mt-3 text-3xl font-bold tracking-tight">자주 묻는 질문</h2>
      </div>

      <div className="mx-auto max-w-2xl divide-y divide-border rounded-xl border border-border bg-card">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="p-5">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-sm font-semibold"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              {isOpen && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
