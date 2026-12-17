import { useState, useEffect } from "react";

export function useApiData(apiFn, storageFn) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const result = await apiFn();
        if (cancelled) return;
        if (Array.isArray(result)) {
          setData(result);
          setError(null);
        } else {
          setData(storageFn() || []);
        }
      } catch (err) {
        if (cancelled) return;
        setError(err);
        setData(storageFn() || []);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [apiFn, storageFn]);

  return { data, setData, loading, error };
}
