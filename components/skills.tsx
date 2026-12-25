"use client";

import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import SectionHeading from "./section-heading";
import { skillsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Skills() {
  const { ref } = useSectionInView("Skills");
  const listRef = useRef<HTMLUListElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const timeoutId = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(timeoutId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={ref}
      className="mb-16 max-w-[53rem] scroll-mt-28 text-center sm:mb-24"
    >
      <SectionHeading>My skills</SectionHeading>
      <ul
        ref={listRef}
        className="flex flex-wrap justify-center gap-2 text-lg text-gray-800"
      >
        {skillsData.map((skill, index) => (
          <li
            className={clsx(
              "borderBlack rounded-xl bg-white px-5 py-3 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none dark:bg-white/10 dark:text-white/80",
              inView
                ? "translate-y-0 opacity-100"
                : "translate-y-[100px] opacity-0",
            )}
            style={{ transitionDelay: inView ? `${index * 50}ms` : "0ms" }}
            key={index}
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
