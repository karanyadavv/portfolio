"use client";
import { useState } from "react";
import {
  CopyButton,
  PreviewTab,
  PreviewTabs,
  ReplayButton,
} from "./component-preview-controls";

type Props = {
  preview: React.ReactNode;
  code: string;
  highlightedHtml?: string;
  onReplay?: () => void;
};

export function ComponentPreview({
  preview,
  code,
  highlightedHtml,
  onReplay,
}: Props) {
  const [tab, setTab] = useState<PreviewTab>("preview");
  const [replayKey, setReplayKey] = useState(0);

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
    onReplay?.();
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white dark:bg-zinc-900">
      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-border px-2">
        <PreviewTabs activeTab={tab} onChange={setTab} />

        <div className="flex items-center gap-1">
          {tab === "preview" && (
            <ReplayButton spinCount={replayKey} onClick={handleReplay} />
          )}
          <CopyButton code={code} />
        </div>
      </div>

      {/* Body */}
      <div className="p-1">
        {tab === "preview" ? (
          <div
            key={replayKey}
            className="flex min-h-[380px] items-center justify-center rounded-lg bg-zinc-50 p-8 dark:bg-black"
          >
            {preview}
          </div>
        ) : (
          <CodeBlock code={code} highlightedHtml={highlightedHtml} />
        )}
      </div>
    </div>
  );
}

function CodeBlock({
  code,
  highlightedHtml,
}: {
  code: string;
  highlightedHtml?: string;
}) {
  if (!code) {
    return (
      <div className="relative max-h-[480px] overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <pre className="no-scrollbar max-h-[480px] overflow-auto p-4 text-sm leading-relaxed text-zinc-800 dark:text-zinc-100">
          <code className="whitespace-pre">{"// No code found"}</code>
        </pre>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent dark:from-zinc-950" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent dark:from-zinc-950" />
      </div>
    );
  }

  if (highlightedHtml) {
    return (
      <div className="relative max-h-[480px] overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div
          className="no-scrollbar max-h-[480px] overflow-auto p-4 text-sm leading-relaxed [&_pre]:!m-0 [&_pre]:!bg-transparent [&_pre]:p-0 [&_pre]:text-sm [&_pre]:leading-relaxed [&_code]:block"
          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white via-white/70 to-transparent dark:from-zinc-950 dark:via-zinc-950/70" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/70 to-transparent dark:from-zinc-950 dark:via-zinc-950/70" />
        {/* corner to avoid hard cut where gradients meet */}
        <div className="pointer-events-none absolute bottom-0 right-0 h-10 w-10 bg-gradient-to-tl from-white to-transparent dark:from-zinc-950" />
      </div>
    );
  }

  // Fallback: plain text (e.g. during dev if highlighting fails)
  return (
    <div className="relative max-h-[480px] overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <pre className="no-scrollbar max-h-[480px] overflow-auto p-4 text-sm leading-relaxed text-zinc-800 dark:text-zinc-100">
        <code className="whitespace-pre">{code}</code>
      </pre>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent dark:from-zinc-950" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent dark:from-zinc-950" />
    </div>
  );
}
