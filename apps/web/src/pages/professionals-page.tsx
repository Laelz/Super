import { EntityPage } from "@/components/entity-page";

type ProfessionalRow = {
  id: string;
  name: string;
  specialty: string;
  active: boolean;
};

export function ProfessionalsPage() {
  return (
    <EntityPage<ProfessionalRow>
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
