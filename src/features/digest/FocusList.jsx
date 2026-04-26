// features/digest/FocusList.jsx
import { useState } from "react";
import SectionLabel from "../../components/SectionLabel";

const PRIORITY_DOT = {
  critical: "bg-red-500",
  high:     "bg-orange-400",
  medium:   "bg-yellow-400",
  low:      "bg-green-400",
};

export default function FocusList({ items, loading }) {
  const [done, setDone] = useState(new Set());

  const toggle = (id) => {
    setDone((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div>
      <SectionLabel count={items?.filter(i => !done.has(i.id)).length} action={{ label: "Clear done", onClick: () => setDone(new Set()) }}>
        Today's Focus
      </SectionLabel>
      <div className="space-y-1.5">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-9 bg-zinc-50 rounded-lg animate-pulse" />
            ))
          : items?.map((item) => {
              const isDone = done.has(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => toggle(item.id)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-150 group
                    ${isDone ? "opacity-50" : "hover:bg-zinc-50"}`}
                >
                  <div className={`flex-shrink-0 w-4 h-4 rounded border flex items-center justify-center transition-colors
                    ${isDone ? "bg-indigo-500 border-indigo-500" : "border-zinc-300 group-hover:border-indigo-400"}`}>
                    {isDone && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full ${PRIORITY_DOT[item.priority]}`} />
                  <p className={`text-sm ${isDone ? "line-through text-zinc-400" : "text-zinc-700"}`}>
                    {item.text}
                  </p>
                </div>
              );
            })}
      </div>
    </div>
  );
}