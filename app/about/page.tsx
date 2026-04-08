import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import { absoluteUrl } from "@/lib/site";

const description =
  "About FlowLynks—an AI automation agency focused on practical workflows, integrations, and systems you can run in production.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: absoluteUrl("/about") },
  openGraph: {
    title: "About · FlowLynks",
    description,
    url: absoluteUrl("/about"),
  },
  twitter: {
    title: "About · FlowLynks",
    description,
  },
};

export default function AboutPage() {
  return (
    <PageContainer>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
        About FlowLynks
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        FlowLynks is an AI automation agency focused on practical systems:
        fewer repetitive tasks, cleaner handoffs between tools, and AI where it
        actually improves quality and speed—not slide decks.
      </p>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        <strong className="text-zinc-800 dark:text-zinc-200">Placeholder:</strong>{" "}
        Add founder story, leadership structure, and geography here using your
        internal strategy and leadership PDFs.
      </p>
      <Link
        href="/contact"
        className="mt-10 inline-flex rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
      >
        Work with us
      </Link>
    </PageContainer>
  );
}
