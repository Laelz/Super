import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "@/components/auth-shell";
import { authClient } from "@/lib/auth-client";

export function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const { error: authError } = await authClient.signIn.email(
      {
        email: form.email,
        password: form.password,
      },
      {
        onSuccess() {
          navigate("/");
        },
      },
    );

    if (authError) {
      setError(authError.message ?? "Nao foi possivel entrar");
    }

    setLoading(false);
  };

  return (
    <AuthShell
      title="Acesse sua clínica"
      subtitle="Login com sessão segura por cookie e isolamento por tenant."
    >
      <form className="form-grid" onSubmit={submit}>
        <label className="field full">
          <span>E-mail</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </label>
        <label className="field full">
          <span>Senha</span>
          <input
            type="password"
            required
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
          />
        </label>
        {error ? <p className="error-text">{error}</p> : null}
        <button className="primary-button full" disabled={loading}>
          Entrar
        </button>
        <p className="helper-text">
          Ainda não tem clínica? <Link to="/register">Criar conta</Link>
        </p>
      </form>
    </AuthShell>
  );
}
