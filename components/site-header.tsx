"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BOOKING_AVAILABILITY_EXPLANATION,
  BOOKING_AVAILABILITY_LEAD,
  BOOKING_AVAILABILITY_TOOLTIP,
} from "@/lib/booking-availability";
import { mainNav } from "@/lib/nav";

const bookCallAria = `Book a call. ${BOOKING_AVAILABILITY_LEAD}. ${BOOKING_AVAILABILITY_EXPLANATION}`;

function NavLinks({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {mainNav.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                active
                  ? "text-indigo-600 dark:text-indigo-400"
                  : "text-zinc-700 dark:text-zinc-300"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            className="shrink-0 text-lg font-semibold tracking-tight text-zinc-900 dark:text-white"
          >
            FlowLynks
          </Link>
          <nav
            className="hidden md:block"
            aria-label="Main"
          >
            <NavLinks className="flex flex-wrap items-center gap-1" />
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            title={BOOKING_AVAILABILITY_TOOLTIP}
            aria-label={bookCallAria}
            className="hidden rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 sm:inline-flex"
          >
            Book a call
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-zinc-700 hover:bg-zinc-100 md:hidden dark:text-zinc-200 dark:hover:bg-zinc-800"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            {open ? (
              <svg
                className="size-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="size-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-zinc-200 px-4 py-3 md:hidden dark:border-zinc-800"
        >
          <nav aria-label="Mobile main">
            <NavLinks
              className="flex flex-col gap-1"
              onNavigate={() => setOpen(false)}
            />
            <Link
              href="/contact"
              title={BOOKING_AVAILABILITY_TOOLTIP}
              aria-label={bookCallAria}
              onClick={() => setOpen(false)}
              className="mt-3 flex w-full items-center justify-center rounded-full bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Book a call
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
