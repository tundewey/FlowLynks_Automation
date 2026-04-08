import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import { absoluteUrl } from "@/lib/site";

const description =
  "Pricing, timelines, data handling, and how to engage FlowLynks—answers to common questions about our AI automation work.";

export const metadata: Metadata = {
  title: "FAQ",
  description,
  alternates: { canonical: absoluteUrl("/faq") },
  openGraph: {
    title: "FAQ · FlowLynks",
    description,
    url: absoluteUrl("/faq"),
  },
  twitter: {
    title: "FAQ · FlowLynks",
    description,
  },
};

const faqs = [
  {
    q: "How do you price projects?",
    a: "Placeholder—describe fixed phases, time & materials, or retainers based on how FlowLynks actually quotes.",
  },
  {
    q: "How long does a typical engagement take?",
    a: "Placeholder—give ranges for discovery-only, pilot automations, and larger multi-system programs.",
  },
  {
    q: "What do you need from us to get started?",
    a: "Placeholder—access to tools, a process owner, examples of inputs/outputs, and clarity on success metrics.",
  },
  {
    q: "How do you handle data and security?",
    a: "Placeholder—high-level stance on PII, vendor subprocessors, and optional NDAs / DPA language.",
  },
];

export default function FaqPage() {
  return (
    <PageContainer>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
        Frequently asked questions
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Draft answers for the site; tighten with legal/commercial review before
        launch.
      </p>
      <dl className="mt-10 space-y-8">
        {faqs.map((item) => (
          <div key={item.q}>
            <dt className="text-lg font-semibold text-zinc-900 dark:text-white">
              {item.q}
            </dt>
            <dd className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {item.a}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-12 text-zinc-600 dark:text-zinc-400">
        Still have questions?{" "}
        <Link
          href="/contact"
          className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
        >
          Contact us
        </Link>
        .
      </p>
    </PageContainer>
  );
}
