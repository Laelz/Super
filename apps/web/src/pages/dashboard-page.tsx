import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

type DashboardData = {
  totals: {
    patients: number;
    professionals: number;
    appointments: number;
    paidRevenue: number;
  };
};

export function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    apiRequest<DashboardData>("/api/v1/dashboard").then(setData).catch(console.error);
  }, []);

  const totals = data?.totals ?? {
    patients: 0,
    professionals: 0,
    appointments: 0,
    paidRevenue: 0,
  };

  return (
    <section className="stack">
      <div className="hero-card">
        <span className="eyebrow">Dashboard</span>
        <h1>Visão rápida da operação</h1>
        <p>Um painel enxuto para acompanhar agendamentos, cadastros e receita paga.</p>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <span>Pacientes</span>
          <strong>{totals.patients}</strong>
        </article>
        <article className="stat-card">
          <span>Profissionais</span>
          <strong>{totals.professionals}</strong>
        </article>
        <article className="stat-card">
          <span>Consultas</span>
          <strong>{totals.appointments}</strong>
        </article>
        <article className="stat-card">
          <span>Receita paga</span>
          <strong>R$ {totals.paidRevenue.toFixed(2)}</strong>
        </article>
      </div>
    </section>
  );
}
