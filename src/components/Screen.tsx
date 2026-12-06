import type { ReactNode } from "react";

/**
 * Wraps each screen's content in the padded, fade-up section and prints the
 * small muted section label that opens every view. The fadeUp animation
 * replays on mount, i.e. on every route change.
 */
export function Screen({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <section className="screen">
      <span className="section-label">{label}</span>
      {children}
    </section>
  );
}
