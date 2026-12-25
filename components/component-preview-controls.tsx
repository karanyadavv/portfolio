"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { FiCheck, FiCopy } from "react-icons/fi";
import { HiOutlineRefresh } from "react-icons/hi";

export type PreviewTab = "preview" | "code";

export function PreviewTabs({
  activeTab,
  onChange,
}: {
  activeTab: PreviewTab;
  onChange: (tab: PreviewTab) => void;
}) {
  const tabRefs = useRef<Record<PreviewTab, HTMLButtonElement | null>>({
    preview: null,
    code: null,
  });
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
  } | null>(null);

  useEffect(() => {
    const update = () => {
      const el = tabRefs.current[activeTab];
      if (!el) return;
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [activeTab]);

  return (
    <div className="relative flex gap-1">
      <button
        ref={(node) => {
          tabRefs.current.preview = node;
        }}
        onClick={() => onChange("preview")}
        className={clsx(
          "px-3 py-2.5 text-sm font-medium transition",
          activeTab === "preview"
            ? "text-zinc-900 dark:text-white"
            : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200",
        )}
      >
        Preview
      </button>
      <button
        ref={(node) => {
          tabRefs.current.code = node;
        }}
        onClick={() => onChange("code")}
        className={clsx(
          "px-3 py-2.5 text-sm font-medium transition",
          activeTab === "code"
            ? "text-zinc-900 dark:text-white"
            : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200",
        )}
      >
        Code
      </button>
      {indicator && (
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-0 h-0.5 bg-zinc-900 transition-[left,width] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none dark:bg-white"
          style={{ left: indicator.left, width: indicator.width }}
        />
      )}
    </div>
  );
}

export function ReplayButton({
  spinCount,
  onClick,
}: {
  spinCount: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label="Replay animation"
      className="rounded-md p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 motion-reduce:transition-none dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
      title="Replay"
    >
      <HiOutlineRefresh
        size={16}
        aria-hidden="true"
        className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none"
        style={{ transform: `rotate(${spinCount * 360}deg)` }}
      />
    </button>
  );
}

export function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={handleCopy}
      aria-label="Copy code"
      className="rounded-md p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 motion-reduce:transition-none dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
      title={copied ? "Copied" : "Copy code"}
    >
      <span className="relative block size-4">
        <FiCopy
          size={16}
          aria-hidden="true"
          className={clsx(
            "absolute inset-0 transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform,filter] motion-reduce:transition-none",
            copied
              ? "scale-75 opacity-0 blur-[2px]"
              : "scale-100 opacity-100 blur-0",
          )}
        />
        <FiCheck
          size={16}
          aria-hidden="true"
          className={clsx(
            "absolute inset-0 transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform,filter] motion-reduce:transition-none",
            copied
              ? "scale-100 opacity-100 blur-0"
              : "scale-75 opacity-0 blur-[2px]",
          )}
        />
      </span>
    </button>
  );
}
