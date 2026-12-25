import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowBack } from "react-icons/io5";
import { FiLink } from "react-icons/fi";
import { codeToHtml } from "shiki";
import { getAllSlugs, getComponent } from "@/lib/components.server";
import { ComponentPreview } from "@/components/component-preview";
import { ComponentPreviewLoader } from "@/components/component-preview-loader";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs()
    .filter((s) => s !== "_template")
    .map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = getComponent(slug);
  if (!comp) return { title: "Component not found" };
  return { title: `${comp.title} — Components`, description: comp.description };
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = getComponent(slug);
  if (!comp) notFound();

  const highlightedHtml = comp.code
    ? await codeToHtml(comp.code, {
        lang: "tsx",
        themes: {
          light: "github-light",
          dark: "github-dark",
        },
      })
    : "";

  return (
    <div className="px-6 pb-20">
      <Link
        href="/components"
        className="mb-8 flex items-center gap-2 text-sm text-zinc-500 hover:underline hover:underline-offset-4"
      >
        <IoArrowBack size={16} /> Components
      </Link>

      <h1 className="text-3xl font-semibold tracking-tight text-zinc-800 sm:text-4xl dark:text-zinc-200">
        {comp.title}
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-500 dark:text-zinc-400">
        {comp.description}
      </p>

      <div className="mt-6">
        <ComponentPreview
          code={comp.code}
          highlightedHtml={highlightedHtml}
          preview={<ComponentPreviewLoader slug={comp.slug} />}
        />
      </div>

      {comp.credits.length > 0 && (
        <div className="mt-8">
          <h2 className="flex items-center gap-1.5 text-2xl font-medium tracking-tight text-zinc-800 dark:text-zinc-200">
            Inspiration{" "}
            <FiLink size={18} className="text-zinc-400" aria-hidden />
          </h2>
          <ul className="mt-2 list-disc pl-5 marker:text-zinc-300 dark:marker:text-zinc-600">
            {comp.credits.map((c) => (
              <li key={c.url} className="text-sm">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-600 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 hover:decoration-zinc-600 dark:text-zinc-400 dark:decoration-zinc-600 dark:hover:text-zinc-200 dark:hover:decoration-zinc-300"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
