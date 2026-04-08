import type { Metadata } from "next";
import { BookingEmbed } from "@/components/booking-embed";
import { ContactForm } from "@/components/contact-form";
import { PageContainer } from "@/components/page-container";
import {
  BOOKING_AVAILABILITY_EXPLANATION,
  BOOKING_AVAILABILITY_LEAD,
} from "@/lib/booking-availability";
import { absoluteUrl } from "@/lib/site";

const description =
  "Contact FlowLynks to discuss workflow automation, integrations, or AI systems—tell us what you need to streamline.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: absoluteUrl("/contact") },
  openGraph: {
    title: "Contact · FlowLynks",
    description,
    url: absoluteUrl("/contact"),
  },
  twitter: {
    title: "Contact · FlowLynks",
    description,
  },
};

export default function ContactPage() {
  return (
    <PageContainer>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
        Contact
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Tell us what you’re trying to automate or streamline. We’ll follow up
        with next steps—or grab time on the calendar when the embed is
        configured.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <section aria-labelledby="contact-form-heading">
          <h2
            id="contact-form-heading"
            className="text-lg font-semibold text-zinc-900 dark:text-white"
          >
            Send a message
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Configure{" "}
            <strong className="font-medium text-zinc-800 dark:text-zinc-200">
              Resend
            </strong>{" "}
            or{" "}
            <strong className="font-medium text-zinc-800 dark:text-zinc-200">
              Formspree
            </strong>{" "}
            in <code className="text-xs">.env.local</code>—see{" "}
            <code className="text-xs">.env.example</code>.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </section>

        <section aria-labelledby="contact-book-heading">
          <h2
            id="contact-book-heading"
            className="text-lg font-semibold text-zinc-900 dark:text-white"
          >
            Book a call
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            <span className="font-medium text-zinc-800 dark:text-zinc-200">
              {BOOKING_AVAILABILITY_LEAD}.
            </span>{" "}
            {BOOKING_AVAILABILITY_EXPLANATION} Prefer to pick a slot? Use the
            scheduler below when{" "}
            <code className="text-xs">NEXT_PUBLIC_BOOKING_IFRAME_SRC</code> is
            set.
          </p>
          <div className="mt-6">
            <BookingEmbed />
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
