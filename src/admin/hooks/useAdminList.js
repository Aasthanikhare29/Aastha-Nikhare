import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../../services/api";
import { addActivity } from "../services/adminDataService";
import { useToast } from "../context/ToastContext";

/**
 * Loads one kind of content for an admin list.
 * `save` runs a change, then shows the success message or the reason it failed.
 * It resolves to whether the change was stored.
 */
export function useAdminList(service) {
  const { addToast } = useToast();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    try {
      setData(await service.load());
      setError("");
      return true;
    } catch (err) {
      setError(errorMessage(err));
      return false;
    } finally {
      setLoading(false);
    }
  }, [service]);

  useEffect(() => { reload(); }, [reload]);

  const save = useCallback(async (action, message, activity) => {
    try {
      await action();
      if (message) addToast(message, "success");
      if (activity) addActivity(...activity);
      return true;
    } catch (err) {
      addToast(`Not saved. ${errorMessage(err)}`, "error", 8000);
      return false;
    } finally {
      setData(service.rows());
    }
  }, [service, addToast]);

  return { data, loading, error, reload, save };
}
