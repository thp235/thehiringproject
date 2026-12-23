import type { Metadata } from "next";
import { BookingClient } from "./booking-client";

export const metadata: Metadata = {
  title: "Book Your Free Career Audit",
  description:
    "In 30 minutes we'll show you exactly why Australian recruiters aren't calling back — and whether our system is the right fit to change that.",
  robots: { index: true, follow: true },
};

export default function BookPage() {
  return <BookingClient />;
}
