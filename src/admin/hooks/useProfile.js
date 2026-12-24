import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../../services/api";
import { addActivity, loadProfile, saveProfile } from "../services/adminDataService";
import { useToast } from "../context/ToastContext";

/**
 * The profile row also holds the resume and the social links, so three screens share this.
 * `save` sends only the given fields, and resolves to whether they were stored.
 */
export function useProfile() {
  const { addToast } = useToast();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    try {
      setProfile(await loadProfile());
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const save = useCallback(async (changes, message, activity) => {
    try {
      setProfile(await saveProfile(changes));
      addToast(message, "success");
      if (activity) addActivity(...activity);
      return true;
    } catch (err) {
      addToast(`Not saved. ${errorMessage(err)}`, "error", 8000);
      return false;
    }
  }, [addToast]);

  return { profile, error, reload, save };
}
