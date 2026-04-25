import { useState } from "react";
import { apiRequest } from "@/lib/api";
import { useResource } from "@/hooks/use-resource";

type Column<T> = {
  key: Extract<keyof T, string>;
  label: string;
};

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "date" | "datetime-local" | "number" | "textarea" | "checkbox";
  required?: boolean;
};

type Props<T extends { id: string }> = {
  title: string;
  path: string;
  fields: Field[];
  columns: Column<T>[];
  defaultValues: Record<string, unknown>;
};

export function EntityPage<T extends { id: string }>({
  title,
  path,
  fields,
  columns,
  defaultValues,
}: Props<T>) {
  const { data, loading, error, refresh } = useResource<T>(path);
  const [form, setForm] = useState<Record<string, unknown>>(defaultValues);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const reset = () => {
    setForm(defaultValues);
    setEditingId(null);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);

    try {
      await apiRequest(path + (editingId ? `/${editingId}` : ""), {
        method: editingId ? "PUT" : "POST",
        body: form,
      });
      reset();
      await refresh();
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    await apiRequest(`${path}/${id}`, { method: "DELETE" });
    await refresh();
  };

  return (
    <section className="page-grid">
      <div className="card">
        <div className="section-header">
          <div>
            <span className="eyebrow">Cadastro</span>
            <h1>{title}</h1>
          </div>
        </div>

        <form className="form-grid" onSubmit={submit}>
          {fields.map((field) => {
            const value = form[field.name];

            if (field.type === "textarea") {
              return (
                <label key={field.name} className="field full">
                  <span>{field.label}</span>
                  <textarea
                    value={String(value ?? "")}
                    required={field.required}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        [field.name]: event.target.value,
                      }))
                    }
                  />
                </label>
              );
            }

            if (field.type === "checkbox") {
              return (
                <label key={field.name} className="field checkbox">
                  <input
                    type="checkbox"
                    checked={Boolean(value)}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        [field.name]: event.target.checked,
                      }))
                    }
                  />
                  <span>{field.label}</span>
                </label>
              );
            }

            return (
              <label key={field.name} className="field">
                <span>{field.label}</span>
                <input
                  type={field.type ?? "text"}
                  value={String(value ?? "")}
                  required={field.required}
                  step={field.type === "number" ? "0.01" : undefined}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      [field.name]:
                        field.type === "number" ? Number(event.target.value) : event.target.value,
                    }))
                  }
                />
              </label>
            );
          })}

          <div className="actions full">
            <button className="primary-button" disabled={saving}>
              {editingId ? "Salvar alterações" : "Cadastrar"}
            </button>
            {editingId ? (
              <button type="button" className="ghost-button" onClick={reset}>
                Cancelar edição
              </button>
            ) : null}
          </div>
        </form>
      </div>

      <div className="card">
        <div className="section-header">
          <div>
            <span className="eyebrow">Lista</span>
            <h2>Registros</h2>
          </div>
        </div>

        {loading ? <p>Carregando...</p> : null}
        {error ? <p className="error-text">{error}</p> : null}

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={String(column.key)}>{column.label}</th>
                ))}
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  {columns.map((column) => (
                    <td key={column.key}>{String(item[column.key] ?? "-")}</td>
                  ))}
                  <td className="table-actions">
                    <button
                      className="link-button"
                      onClick={() => {
                        setEditingId(item.id);
                        setForm(item as Record<string, unknown>);
                      }}
                    >
                      Editar
                    </button>
                    <button className="link-button danger" onClick={() => void remove(item.id)}>
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
              {data.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1}>Nenhum registro encontrado.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
