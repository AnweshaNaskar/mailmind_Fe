// features/inbox/FilterBar.jsx
const PRIORITIES = ["all", "critical", "high", "medium", "low"];

const PILL = {
  all:      "bg-zinc-100 text-zinc-600",
  critical: "bg-red-100 text-red-700",
  high:     "bg-orange-100 text-orange-700",
  medium:   "bg-yellow-100 text-yellow-700",
  low:      "bg-green-100 text-green-700",
};

export default function FilterBar({ active, onChange, counts = {} }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {PRIORITIES.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`text-xs font-semibold px-3 py-1 rounded-full capitalize transition-all duration-100 ${
            active === p
              ? PILL[p] + " ring-2 ring-offset-1 ring-current opacity-100"
              : "bg-zinc-50 text-zinc-400 hover:bg-zinc-100"
          }`}
        >
          {p}
          {counts[p] !== undefined && (
            <span className="ml-1 opacity-70">({counts[p]})</span>
          )}
        </button>
      ))}
    </div>
  );
}