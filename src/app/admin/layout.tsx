import type { Metadata } from "next";
import "../globals.css";
import "./admin.css";

export const metadata: Metadata = {
  title: "Miami Blinds Admin",
  description: "Private content panel for the Miami Blinds team.",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#F5F5F7" }}>
        <div className="ad">{children}</div>
      </body>
    </html>
  );
}
