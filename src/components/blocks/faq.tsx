"use client";

import { useId, useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const faqs = [
  {
    question: "Do I need to pay for Obsidian Sync or another cloud service?",
    answer:
      "No. Obsync syncs your vault directly with your own GitHub repository—free or private—so you own your notes with no extra cloud subscription required.",
  },
  {
    question: "Does Obsync drain my battery running in the background?",
    answer:
      "No. It skips constant polling and only checks GitHub when you unlock your phone or open Obsidian, and it won't push anything if you close the app without making changes.",
  },
  {
    question: "What happens if I edit the same note on my phone and my computer?",
    answer:
      "Obsync automatically merges non-overlapping edits and safely protects anything tricky—never overwriting your work or corrupting attachments. If a rare conflict needs your input, you can pick what to keep and undo any merge in one tap.",
  },
  {
    question: "Can I still take notes when I'm offline?",
    answer:
      "Yes. Your vault lives right on your phone, so everything works offline as usual. Obsync waits quietly and syncs your changes the moment you're back online.",
  },
  {
    question: "Do I need to know Git to use Obsync?",
    answer:
      "Not at all. Obsync handles setup, syncing, and safe recovery behind the scenes—just sign in with GitHub, pick your vault, and write normally.",
  },
];

export default function FAQ() {
  const id = useId();
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-labelledby={id}
      className="relative flex w-full items-start overflow-x-clip bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-350">
        <div className="grid grid-cols-1 justify-start gap-12 lg:grid-cols-faq lg:gap-16 xl:gap-20">
          <div className="flex flex-col lg:sticky lg:top-24 lg:self-start">
            <motion.h2
              id={id}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="text-4xl font-medium leading-hero tracking-tight text-neutral-950 sm:text-5xl dark:text-white"
            >
              Questions, answered
            </motion.h2>
          </div>

          <div className="flex flex-col gap-6">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `${id}-answer-${index}`;
              return (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    ease: EASE,
                    delay: 0.06 + index * 0.06,
                  }}
                  className="flex flex-col"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFAQ(index)}
                    className="group flex w-full cursor-pointer items-start gap-3 text-left focus-visible:outline-none"
                  >
                    <span
                      className={`max-w-answer flex-1 rounded-3xl px-5 py-3 text-sm leading-relaxed transition-colors duration-200 group-focus-visible:ring-2 group-focus-visible:ring-neutral-950 sm:max-w-answer-sm sm:text-base dark:group-focus-visible:ring-white ${
                        isOpen
                          ? "bg-neutral-200 text-neutral-950 dark:bg-neutral-700 dark:text-white"
                          : "bg-neutral-100 text-neutral-950 group-hover:bg-neutral-200 dark:bg-neutral-800 dark:text-white dark:group-hover:bg-neutral-700"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`mt-2.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isOpen
                          ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950"
                          : "border-neutral-300 text-neutral-600 group-hover:border-neutral-500 dark:border-neutral-700 dark:text-neutral-400 dark:group-hover:border-neutral-500"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                      ) : (
                        <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: reduce ? 0 : 0.4, ease: EASE },
                          opacity: { duration: reduce ? 0 : 0.3, ease: EASE },
                        }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={{ scale: reduce ? 1 : 0.96, y: reduce ? 0 : -8 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: reduce ? 1 : 0.96, y: reduce ? 0 : -8 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="ml-auto mt-4 max-w-answer origin-top-right sm:max-w-answer-sm"
                        >
                          <div className="rounded-3xl bg-neutral-950 px-5 py-3 dark:bg-white">
                            <p className="text-sm leading-relaxed text-white sm:text-base dark:text-neutral-950">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
