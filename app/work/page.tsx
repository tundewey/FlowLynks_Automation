import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import { absoluteUrl } from "@/lib/site";

const description =
  "Case studies and client outcomes from FlowLynks—automation, integrations, and AI systems shipped to production.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: absoluteUrl("/work") },
  openGraph: {
    title: "Work · FlowLynks",
    description,
    url: absoluteUrl("/work"),
  },
  twitter: {
    title: "Work · FlowLynks",
    description,
  },
};

export default function WorkPage() {
  return (
    <PageContainer>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
        Work
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Case studies and outcomes will live here. For the MVP scaffold, this
        page is a placeholder—swap in real client stories, metrics, and stack
        details when available.
      </p>
      <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/50 p-10 text-center dark:border-zinc-700 dark:bg-zinc-900/20">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Case study cards (coming soon)
        </p>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-500">
          Problem → approach → measurable outcome for each engagement.
        </p>
      </div>
      <Link
        href="/contact"
        className="mt-10 inline-flex rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-900"
      >
        Discuss a similar build
      </Link>
    </PageContainer>
  );
}
