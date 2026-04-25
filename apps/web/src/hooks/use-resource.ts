import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

export function useResource<T>(path: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiRequest<T[]>(path);
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, [path]);

  return { data, setData, loading, error, refresh };
}
