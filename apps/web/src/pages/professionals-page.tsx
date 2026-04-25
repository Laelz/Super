import { EntityPage } from "@/components/entity-page";

export function ProfessionalsPage() {
  return (
    <EntityPage
      title="Profissionais"
      path="/api/v1/professionals"
      defaultValues={{
        name: "",
        specialty: "",
        email: "",
        phone: "",
        active: true,
      }}
      fields={[
        { name: "name", label: "Nome", required: true },
        { name: "specialty", label: "Especialidade", required: true },
        { name: "email", label: "E-mail", type: "email" },
        { name: "phone", label: "Telefone" },
        { name: "active", label: "Ativo", type: "checkbox" },
      ]}
      columns={[
        { key: "name", label: "Nome" },
        { key: "specialty", label: "Especialidade" },
        { key: "active", label: "Ativo" },
      ]}
    />
  );
}
