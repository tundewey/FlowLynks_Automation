import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import { absoluteUrl } from "@/lib/site";

const description =
  "Workflow automation, API integrations, AI assistants, and document pipelines—FlowLynks services scoped for how your team actually operates.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: absoluteUrl("/services") },
  openGraph: {
    title: "Services · FlowLynks",
    description,
    url: absoluteUrl("/services"),
  },
  twitter: {
    title: "Services · FlowLynks",
    description,
  },
};

const offerings = [
  {
    title: "Workflow & ops automation",
    body: "Reduce manual steps between tools—CRM, email, spreadsheets, ticketing, and internal systems.",
  },
  {
    title: "Integrations & APIs",
    body: "Reliable connections, error handling, and monitoring so data flows don’t break quietly.",
  },
  {
    title: "AI assistants & agents",
    body: "Practical assistants grounded in your processes—not generic chat bolted onto the website.",
  },
  {
    title: "Document & knowledge workflows",
    body: "Classification, extraction, routing, and human-in-the-loop where judgment matters.",
  },
];

export default function ServicesPage() {
  return (
    <PageContainer>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
        Services
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Draft service lines for the MVP. Align final copy with your executive
        and research docs before launch.
      </p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {offerings.map((o) => (
          <li
            key={o.title}
            className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800"
          >
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
              {o.title}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {o.body}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-12 text-zinc-600 dark:text-zinc-400">
        Not sure where to start?{" "}
        <Link
          href="/contact"
          className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
        >
          Tell us about your workflow
        </Link>
        .
      </p>
    </PageContainer>
  );
}
