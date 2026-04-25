import { EntityPage } from "@/components/entity-page";

type PaymentRow = {
  id: string;
  patientId: string;
  amount: string;
  status: string;
  method: string | null;
};

export function FinancePage() {
  return (
    <EntityPage<PaymentRow>
      title="Financeiro básico"
      path="/api/v1/payments"
      defaultValues={{
        appointmentId: "",
        patientId: "",
        amount: 0,
        status: "pending",
        method: "",
        dueDate: "",
        paidAt: "",
        notes: "",
      }}
      fields={[
        { name: "appointmentId", label: "ID da consulta" },
        { name: "patientId", label: "ID do paciente", required: true },
        { name: "amount", label: "Valor", type: "number", required: true },
        { name: "status", label: "Status" },
        { name: "method", label: "Método" },
        { name: "dueDate", label: "Vencimento", type: "date" },
        { name: "paidAt", label: "Pago em", type: "datetime-local" },
        { name: "notes", label: "Observações", type: "textarea" },
      ]}
      columns={[
        { key: "patientId", label: "Paciente" },
        { key: "amount", label: "Valor" },
        { key: "status", label: "Status" },
        { key: "method", label: "Método" },
      ]}
    />
  );
}
