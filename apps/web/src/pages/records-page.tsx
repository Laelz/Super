import { EntityPage } from "@/components/entity-page";

export function RecordsPage() {
  return (
    <EntityPage
      title="Atendimentos"
      path="/api/v1/medical-records"
      defaultValues={{
        appointmentId: "",
        patientId: "",
        professionalId: "",
        summary: "",
        recommendations: "",
      }}
      fields={[
        { name: "appointmentId", label: "ID da consulta", required: true },
        { name: "patientId", label: "ID do paciente", required: true },
        { name: "professionalId", label: "ID do profissional", required: true },
        { name: "summary", label: "Resumo do atendimento", type: "textarea", required: true },
        { name: "recommendations", label: "Recomendações", type: "textarea" },
      ]}
      columns={[
        { key: "appointmentId", label: "Consulta" },
        { key: "patientId", label: "Paciente" },
        { key: "professionalId", label: "Profissional" },
      ]}
    />
  );
}
