import { useEffect, useState } from "react";

/**
 * Shows a loading indicator only when a busy flag lasts longer than `delay`.
 * The timer is cleaned up whenever the flag changes or the component unmounts.
 */
export function useDelayedFlag(flag, delay = 300) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!flag) {
      setShow(false);
      return undefined;
    }

    const timerId = window.setTimeout(() => setShow(true), delay);
    return () => window.clearTimeout(timerId);
  }, [flag, delay]);

  return show;
}