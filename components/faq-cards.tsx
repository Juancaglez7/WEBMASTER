"use client";

import { useState } from "react";
import type { ReactNode } from "react";

import { BookOpenText, ClipboardCheck, HelpCircle, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { cn } from "@/lib/cn";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqCardsProps = {
  programFaqs: FaqItem[];
  enrollmentFaqs: FaqItem[];
};

function FaqCard({ item, isOpen, onToggle }: { item: FaqItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <article className="surface-card surface-card-hover overflow-hidden p-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-3 px-5 py-4 text-left"
        aria-expanded={isOpen}
      >
        <span className="inline-flex items-start gap-2">
          <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary/75" aria-hidden="true" />
          <span className="text-sm font-semibold text-text sm:text-base">{item.question}</span>
        </span>
        <Plus
          className={cn("mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-300", isOpen && "rotate-45 text-primary")}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="overflow-hidden border-t border-border/80"
          >
            <p className="px-5 py-4 text-sm text-muted">{item.answer}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

function FaqGroup({ title, icon, items, offset }: { title: string; icon: ReactNode; items: FaqItem[]; offset: number }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
        {icon}
        {title}
      </div>
      <div className="grid gap-3">
        {items.map((item, index) => {
          const absoluteIndex = offset + index;
          return (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: absoluteIndex * 0.03 }}
            >
              <FaqCard
                item={item}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex((prev) => (prev === index ? null : index))}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function FaqCards({ programFaqs, enrollmentFaqs }: FaqCardsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <FaqGroup
        title="Sobre el programa"
        icon={<BookOpenText className="h-3.5 w-3.5 text-primary" aria-hidden="true" />}
        items={programFaqs}
        offset={0}
      />
      <FaqGroup
        title="Sobre inscripción"
        icon={<ClipboardCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />}
        items={enrollmentFaqs}
        offset={programFaqs.length}
      />
    </div>
  );
}
