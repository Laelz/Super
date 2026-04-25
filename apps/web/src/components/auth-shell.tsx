import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function AuthShell({ title, subtitle, children }: Props) {
  return (
    <div className="auth-shell">
      <section className="auth-brand">
        <span className="eyebrow">Clinic SaaS MVP</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </section>
      <section className="auth-card">{children}</section>
    </div>
  );
}
