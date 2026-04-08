import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import { absoluteUrl } from "@/lib/site";

const description =
  "Discovery, proposal, build, and handoff—how FlowLynks runs AI automation and workflow projects with clear milestones and ownership.";

export const metadata: Metadata = {
  title: "Process",
  description,
  alternates: { canonical: absoluteUrl("/process") },
  openGraph: {
    title: "Process · FlowLynks",
    description,
    url: absoluteUrl("/process"),
  },
  twitter: {
    title: "Process · FlowLynks",
    description,
  },
};

const steps = [
  {
    phase: "1. Discovery",
    detail:
      "We map current tools, pain points, constraints, and what “done” looks like for your team.",
  },
  {
    phase: "2. Proposal",
    detail:
      "Clear scope, milestones, and pricing model—fixed phases or ongoing partnership, as fits.",
  },
  {
    phase: "3. Build",
    detail:
      "Iterative delivery with checkpoints; you see working increments, not a black box.",
  },
  {
    phase: "4. Handoff & support",
    detail:
      "Runbooks, ownership, and optional retainers so the automation keeps working in production.",
  },
];

export default function ProcessPage() {
  return (
    <PageContainer>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
        How we work
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        A simple, client-friendly process outline—refine language to match how
        FlowLynks actually sells and delivers.
      </p>
      <ol className="mt-10 space-y-8 border-l-2 border-indigo-200 pl-6 dark:border-indigo-900">
        {steps.map((s) => (
          <li key={s.phase} className="relative">
            <span className="absolute -left-[calc(0.5rem+2px)] top-1.5 size-3 -translate-x-1/2 rounded-full bg-indigo-600 dark:bg-indigo-500" />
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
              {s.phase}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              {s.detail}
            </p>
          </li>
        ))}
      </ol>
      <Link
        href="/contact"
        className="mt-12 inline-flex rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
      >
        Start a conversation
      </Link>
    </PageContainer>
  );
}
