import { EntityPage } from "@/components/entity-page";

type AppointmentRow = {
  id: string;
  patientId: string;
  professionalId: string;
  status: string;
  startsAt: string;
};

export function AppointmentsPage() {
  return (
    <EntityPage<AppointmentRow>
      title="Agenda de consultas"
      path="/api/v1/appointments"
      defaultValues={{
        patientId: "",
        professionalId: "",
        startsAt: "",
        endsAt: "",
        status: "scheduled",
        reason: "",
        price: 0,
        notes: "",
      }}
      fields={[
        { name: "patientId", label: "ID do paciente", required: true },
        { name: "professionalId", label: "ID do profissional", required: true },
        { name: "startsAt", label: "Início", type: "datetime-local", required: true },
        { name: "endsAt", label: "Fim", type: "datetime-local" },
        { name: "status", label: "Status" },
        { name: "reason", label: "Motivo" },
        { name: "price", label: "Valor", type: "number", required: true },
        { name: "notes", label: "Observações", type: "textarea" },
      ]}
      columns={[
        { key: "patientId", label: "Paciente" },
        { key: "professionalId", label: "Profissional" },
        { key: "status", label: "Status" },
        { key: "startsAt", label: "Início" },
      ]}
    />
  );
}
