"use client";

import {
  BOOKING_AVAILABILITY_EXPLANATION,
  BOOKING_AVAILABILITY_LEAD,
} from "@/lib/booking-availability";

/**
 * Set NEXT_PUBLIC_BOOKING_IFRAME_SRC to your Cal.com or Calendly embed URL.
 * Cal.com: open event → Embed → Inline embed → copy the iframe src (https://cal.com/...).
 * Calendly: share → add to website → inline → copy src.
 */
export function BookingEmbed() {
  const src = process.env.NEXT_PUBLIC_BOOKING_IFRAME_SRC?.trim();

  if (!src) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/80 p-8 text-center dark:border-zinc-600 dark:bg-zinc-900/30">
        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          Schedule a call
        </p>
        <p className="mt-2 text-left text-sm text-zinc-600 dark:text-zinc-400">
          <span className="font-medium text-zinc-800 dark:text-zinc-200">
            {BOOKING_AVAILABILITY_LEAD}.
          </span>{" "}
          {BOOKING_AVAILABILITY_EXPLANATION} Configure the same availability in
          Cal.com or Calendly.
        </p>
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-500">
          Add{" "}
          <code className="rounded bg-zinc-200 px-1 py-0.5 text-xs dark:bg-zinc-800">
            NEXT_PUBLIC_BOOKING_IFRAME_SRC
          </code>{" "}
          to <code className="rounded bg-zinc-200 px-1 py-0.5 text-xs dark:bg-zinc-800">.env.local</code>{" "}
          with your Cal.com or Calendly iframe URL to show the booking widget here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        <span className="font-medium text-zinc-800 dark:text-zinc-200">
          {BOOKING_AVAILABILITY_LEAD}.
        </span>{" "}
        {BOOKING_AVAILABILITY_EXPLANATION}
      </p>
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <iframe
        title="Book a call with FlowLynks"
        src={src}
        className="h-[600px] w-full border-0"
        loading="lazy"
      />
      </div>
    </div>
  );
}
