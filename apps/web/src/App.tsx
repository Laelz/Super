import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "@/components/layout";
import { authClient } from "@/lib/auth-client";
import { AppointmentsPage } from "@/pages/appointments-page";
import { DashboardPage } from "@/pages/dashboard-page";
import { FinancePage } from "@/pages/finance-page";
import { LoginPage } from "@/pages/login-page";
import { PatientsPage } from "@/pages/patients-page";
import { ProfessionalsPage } from "@/pages/professionals-page";
import { RecordsPage } from "@/pages/records-page";
import { RegisterPage } from "@/pages/register-page";

function ProtectedRoutes() {
  const { data, isPending } = authClient.useSession();

  if (isPending) {
    return <div className="centered-screen">Carregando sessão...</div>;
  }

  if (!data?.user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/patients" element={<PatientsPage />} />
        <Route path="/professionals" element={<ProfessionalsPage />} />
        <Route path="/appointments" element={<AppointmentsPage />} />
        <Route path="/records" element={<RecordsPage />} />
        <Route path="/finance" element={<FinancePage />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

  return isAuthPage ? (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  ) : (
    <ProtectedRoutes />
  );
}
