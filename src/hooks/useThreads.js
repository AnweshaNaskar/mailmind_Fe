import { useEffect, useState } from "react";
import { getThreads, getThreadIntel } from "../services/threadService";


// renamed + aligned with ThreadPanel usage
export function useThreadList() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // selection state (used by ThreadPanel)
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function fetchThreads() {
      try {
        setIsLoading(true);
        const res = await getThreads();
        setData(res);
        setError(null);
      } catch (err) {
        console.error("Thread fetch error:", err);
        setError(err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchThreads();
  }, []);

  return {
    data,
    isLoading,
    error,
    selected,
    setSelected,
  };
}



export function useThreadIntel(threadId) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!threadId) return;

    async function fetchIntel() {
      try {
        setIsLoading(true);
        const res = await getThreadIntel(threadId);
        setData(res);
        setError(null);
      } catch (err) {
        console.error("Thread intel error:", err);
        setError(err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchIntel();
  }, [threadId]);

  return { data, isLoading, error };
}