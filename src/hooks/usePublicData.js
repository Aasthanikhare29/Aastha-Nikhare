import { useEffect, useState } from "react";

/**
 * Subscribes to the public data bridge. `select` is re-run whenever the
 * API hydration writes new data (or another tab updates localStorage),
 * so public pages reflect backend content without a reload.
 */
export function usePublicData(select, deps = []) {
  const [value, setValue] = useState(() => select());

  useEffect(() => {
    const update = () => setValue(select());
    update();

    const events = ["portfolio:data", "storage", "profileUpdated"];
    events.forEach((event) => window.addEventListener(event, update));

    return () => {
      events.forEach((event) => window.removeEventListener(event, update));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return value;
}

export default usePublicData;
