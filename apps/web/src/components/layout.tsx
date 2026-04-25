import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { authClient } from "@/lib/auth-client";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/patients", label: "Pacientes" },
  { to: "/professionals", label: "Profissionais" },
  { to: "/appointments", label: "Agenda" },
  { to: "/records", label: "Atendimentos" },
  { to: "/finance", label: "Financeiro" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <span className="eyebrow">Clinic SaaS MVP</span>
          <h2>Painel da Clínica</h2>
        </div>
        <nav className="nav-list">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          className="ghost-button"
          onClick={async () => {
            await authClient.signOut();
            window.location.href = "/login";
          }}
        >
          Sair
        </button>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
