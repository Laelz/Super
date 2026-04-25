import { EntityPage } from "@/components/entity-page";

export function PatientsPage() {
  return (
    <EntityPage
      title="Pacientes"
      path="/api/v1/patients"
      defaultValues={{
        name: "",
        email: "",
        phone: "",
        document: "",
        birthDate: "",
        notes: "",
      }}
      fields={[
        { name: "name", label: "Nome", required: true },
        { name: "email", label: "E-mail", type: "email" },
        { name: "phone", label: "Telefone" },
        { name: "document", label: "Documento" },
        { name: "birthDate", label: "Nascimento", type: "date" },
        { name: "notes", label: "Observações", type: "textarea" },
      ]}
      columns={[
        { key: "name", label: "Nome" },
        { key: "email", label: "E-mail" },
        { key: "phone", label: "Telefone" },
      ]}
    />
  );
}
