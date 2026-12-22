"use client";

import { useState } from "react";
import clsx from "clsx";
import { CgWorkAlt } from "react-icons/cg";
import { FiChevronDown } from "react-icons/fi";
import SectionHeading from "./section-heading";
import { experiencesData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Experience() {
  const { ref } = useSectionInView("Experience");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="experience"
      ref={ref}
      className="mb-16 w-full scroll-mt-28 sm:mb-24"
    >
      <SectionHeading>My experience</SectionHeading>
      <div className="mx-auto w-full max-w-[53rem] px-2">
        <div className="flex flex-col border-2 border-dashed border-border">
          {experiencesData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="flex flex-col border-b-2 border-dashed border-border last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`experience-panel-${index}`}
                  className="group flex w-full cursor-pointer select-none flex-row justify-between gap-4 p-3 text-left transition-colors duration-300 hover:bg-gray-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-400 dark:hover:bg-white/[0.05] dark:focus-visible:ring-zinc-500"
                >
                  <span className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-[10px] border border-border bg-white p-[2px] dark:bg-transparent sm:size-12">
                      <span className="flex h-full w-full items-center justify-center rounded-[8px] border border-border bg-white text-xl text-gray-700 dark:bg-white/[0.04] dark:text-zinc-200">
                        <CgWorkAlt aria-hidden="true" />
                      </span>
                    </span>
                    <span className="flex min-w-0 flex-col items-start">
                      <span className="max-w-full truncate text-[1.05rem] font-semibold leading-[1.05] tracking-tight text-gray-800 dark:text-zinc-100 sm:text-[1.2rem]">
                        {item.title}
                      </span>
                    </span>
                  </span>
                  <span className="flex shrink-0 items-start gap-3">
                    <span className="flex flex-col items-end gap-1">
                      <span className="whitespace-nowrap text-xs font-medium text-gray-800 dark:text-zinc-200 sm:text-sm">
                        {item.date}
                      </span>
                      <span className="whitespace-nowrap text-xs text-gray-500 dark:text-zinc-400 sm:text-sm">
                        {item.location}
                      </span>
                    </span>
                    <span className="hidden sm:block">
                      <FiChevronDown
                        aria-hidden="true"
                        className={clsx(
                          "size-[18px] text-gray-400 transition-[transform,color] duration-300 group-hover:text-gray-700 dark:text-zinc-500 dark:group-hover:text-zinc-200",
                          isOpen && "rotate-180",
                        )}
                      />
                    </span>
                  </span>
                </button>
                <div
                  id={`experience-panel-${index}`}
                  className={clsx(
                    "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <ul
                      className={clsx(
                        "ml-4 mr-3 flex flex-col gap-2 pb-3 pt-1 transition-opacity duration-300 motion-reduce:transition-none",
                        isOpen ? "opacity-100" : "opacity-0",
                      )}
                    >
                      {item.responsibilities.map((responsibility, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-gray-400 dark:text-zinc-500"
                          >
                            •
                          </span>
                          <p className="text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                            {responsibility}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
