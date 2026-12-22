"use client";

import { getRegistryComponent } from "@/registry";

export function ComponentPreviewLoader({ slug }: { slug: string }) {
  const Preview = getRegistryComponent(slug);

  if (!Preview) {
    return (
      <div className="text-sm text-zinc-500">
        No preview registered for <code>{slug}</code>. Add one in
        <code className="mx-1 rounded bg-zinc-100 px-1 dark:bg-zinc-800">
          registry/components/{slug}.tsx
        </code>
        and map it in
        <code className="mx-1 rounded bg-zinc-100 px-1 dark:bg-zinc-800">
          registry/index.ts
        </code>
        .
      </div>
    );
  }

  return <Preview />;
}
