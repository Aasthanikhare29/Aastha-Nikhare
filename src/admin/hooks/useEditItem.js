import { useEffect, useRef, useState } from "react";
import { errorMessage } from "../../services/api";

/** Loads the item an edit page is for. `status` is "loading", "ready", "missing" or "error". */
export function useEditItem(service, id, onLoad) {
  const [state, setState] = useState({ status: id ? "loading" : "ready", error: "" });
  const loaded = useRef(onLoad);
  useEffect(() => { loaded.current = onLoad; });

  useEffect(() => {
    if (!id) return undefined;
    let cancelled = false;
    service.get(id).then(
      (item) => {
        if (cancelled) return;
        if (item) loaded.current(item);
        setState({ status: item ? "ready" : "missing", error: item ? "" : "This item doesn't exist any more." });
      },
      (err) => { if (!cancelled) setState({ status: "error", error: errorMessage(err) }); },
    );
    return () => { cancelled = true; };
  }, [service, id]);

  return state;
}
