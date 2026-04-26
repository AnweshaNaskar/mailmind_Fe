import { useEffect, useState } from "react";

const API_KEY = "4ad39a4d83f67487b49ddc42b286798d"; // get from gnews.io

export function useNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        const res = await fetch(
          `https://gnews.io/api/v4/top-headlines?lang=en&country=in&max=5&token=${API_KEY}`
        );
        const data = await res.json();

        const formatted = data.articles.map((a, i) => ({
          id: i,
          type: "news",
          title: a.title,
          body: a.description || "No description available",
          time: new Date(a.publishedAt).toLocaleTimeString(),
        }));

        setNews(formatted);
      } catch (err) {
        console.error("News fetch failed", err);
      } finally {
        setLoading(false);
      }
    }

    fetchNews();
  }, []);

  return { news, loading };
}