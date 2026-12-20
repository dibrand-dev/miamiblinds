import type { ReactNode } from "react";

/**
 * Temporary page body used by the skeleton. Each page will be replaced by the
 * pixel-perfect translation of its Claude Design file. One H1 per page.
 */
export function PageShell({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <main id="main" style={{ maxWidth: 1264, margin: "0 auto", padding: "168px 24px 96px" }}>
      <h1>{title}</h1>
      {children ?? <p>This page is under construction.</p>}
    </main>
  );
}
