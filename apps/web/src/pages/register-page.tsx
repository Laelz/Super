import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "@/components/auth-shell";
import { apiRequest } from "@/lib/api";

export function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    clinicName: "",
    clinicDocument: "",
    clinicEmail: "",
    clinicPhone: "",
    adminName: "",
    adminEmail: "",
    adminPassword: "",
  });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await apiRequest("/api/v1/auth/register-clinic", {
        method: "POST",
        body: form,
      });
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao criar conta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Cadastre sua clínica"
      subtitle="Crie a clínica e o primeiro usuário administrador em uma única etapa."
    >
      <form className="form-grid" onSubmit={submit}>
        <label className="field">
          <span>Nome da clínica</span>
          <input
            required
            value={form.clinicName}
            onChange={(event) => setForm({ ...form, clinicName: event.target.value })}
          />
        </label>
        <label className="field">
          <span>Documento</span>
          <input
            value={form.clinicDocument}
            onChange={(event) => setForm({ ...form, clinicDocument: event.target.value })}
          />
        </label>
        <label className="field">
          <span>E-mail da clínica</span>
          <input
            type="email"
            value={form.clinicEmail}
            onChange={(event) => setForm({ ...form, clinicEmail: event.target.value })}
          />
        </label>
        <label className="field">
          <span>Telefone</span>
          <input
            value={form.clinicPhone}
            onChange={(event) => setForm({ ...form, clinicPhone: event.target.value })}
          />
        </label>
        <label className="field">
          <span>Nome do administrador</span>
          <input
            required
            value={form.adminName}
            onChange={(event) => setForm({ ...form, adminName: event.target.value })}
          />
        </label>
        <label className="field">
          <span>E-mail do administrador</span>
          <input
            type="email"
            required
            value={form.adminEmail}
            onChange={(event) => setForm({ ...form, adminEmail: event.target.value })}
          />
        </label>
        <label className="field full">
          <span>Senha</span>
          <input
            type="password"
            required
            minLength={8}
            value={form.adminPassword}
            onChange={(event) => setForm({ ...form, adminPassword: event.target.value })}
          />
        </label>
        {error ? <p className="error-text">{error}</p> : null}
        <button className="primary-button full" disabled={loading}>
          Criar clínica
        </button>
        <p className="helper-text">
          Já possui conta? <Link to="/login">Entrar</Link>
        </p>
      </form>
    </AuthShell>
  );
}
