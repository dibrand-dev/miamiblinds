import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <PageShell title="Page not found">
      <p>
        The page you are looking for does not exist. <Link href="/">Go to the homepage</Link>.
      </p>
    </PageShell>
  );
}
