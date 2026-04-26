import { useEffect, useState } from "react";
import { getDigest } from "../services/digestService";

export function useDigest() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDigest() {
      try {
        const res = await getDigest();
        setData(res);
      } catch (err) {
        console.error("Digest API failed:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchDigest();
  }, []);

  return { data, loading };
}