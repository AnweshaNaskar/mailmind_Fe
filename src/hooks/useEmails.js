// hooks/useRankedInbox.js
import { useEffect, useState } from "react";
import { getEmails } from "../services/emailService";

export function useRankedInbox() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; // prevent state update after unmount

    async function fetchEmails() {
      try {
        const res = await getEmails();

        if (isMounted) {
          setData(res);
        }
      } catch (err) {
        console.error("Email fetch error:", err);

        if (isMounted) {
          setError(err);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchEmails();

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, isLoading, error };
}