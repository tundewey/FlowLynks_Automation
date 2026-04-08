import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import { absoluteUrl } from "@/lib/site";

const homeDescription =
  "Automate workflows, integrations, and AI-assisted systems with FlowLynks—an agency focused on dependable delivery, not fragile demos.";

export const metadata: Metadata = {
  title: {
    absolute: "FlowLynks — AI automation for serious operations",
  },
  description: homeDescription,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    title: "FlowLynks — AI automation for serious operations",
    description: homeDescription,
    url: absoluteUrl("/"),
  },
  twitter: {
    title: "FlowLynks — AI automation for serious operations",
    description: homeDescription,
  },
};

export default function Home() {
  return (
    <>
      <section className="border-b border-zinc-200 bg-gradient-to-b from-indigo-50/80 to-white dark:border-zinc-800 dark:from-indigo-950/40 dark:to-zinc-950">
        <PageContainer className="py-16 sm:py-24">
          <p className="text-sm font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
            AI automation agency
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
            Automate the work that slows your team down—without fragile hacks.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            FlowLynks builds workflows, integrations, and AI-assisted systems
            tailored to how you operate. Draft copy—replace with messaging from
            your strategic doc when ready.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
            >
              Get in touch
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              View services
            </Link>
          </div>
        </PageContainer>
      </section>

      <PageContainer>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          What we focus on
        </h2>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Placeholder summary—Step 3 will tune SEO and titles. High-level
          pillars for the MVP site:
        </p>
        <ul className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Workflow automation",
              body: "Connect tools, remove manual handoffs, and keep data in sync.",
            },
            {
              title: "AI assistants",
              body: "Grounded chat and agents where they improve speed and quality.",
            },
            {
              title: "Delivery you can run",
              body: "Documentation, handoff, and support—so the system survives contact with reality.",
            },
          ].map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 dark:border-zinc-800 dark:bg-zinc-900/30"
            >
              <h3 className="font-semibold text-zinc-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {item.body}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-14 rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-900/20">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Proof strip (logos / metrics)
          </p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-500">
            Add client logos or outcome metrics here when available.
          </p>
        </div>

        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-zinc-600 dark:text-zinc-400">
            Ready to scope something real?
          </p>
          <Link
            href="/contact"
            className="inline-flex rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Contact FlowLynks
          </Link>
        </div>
      </PageContainer>
    </>
  );
}
