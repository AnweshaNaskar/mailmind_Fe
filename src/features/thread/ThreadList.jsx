// features/thread/ThreadList.jsx
import ThreadItem from "./ThreadItem";

export default function ThreadList({ threads, selectedId, onSelect, loading }) {
  if (loading) {
    return (
      <div>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="px-4 py-3.5 border-b border-zinc-50 animate-pulse space-y-2">
            <div className="h-3 bg-zinc-100 rounded w-3/4" />
            <div className="h-2.5 bg-zinc-50 rounded w-full" />
            <div className="h-2 bg-zinc-50 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {threads?.map((t) => (
        <ThreadItem
          key={t.id}
          thread={t}
          selected={t.id === selectedId}
          onClick={onSelect}
        />
      ))}
    </div>
  );
}