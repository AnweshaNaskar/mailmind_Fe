// features/thread/ThreadItem.jsx
const SENTIMENT_CONFIG = {
  positive: { label: "Positive", color: "text-green-600 bg-green-50 border-green-200" },
  neutral:  { label: "Neutral",  color: "text-zinc-500 bg-zinc-50 border-zinc-200" },
  negative: { label: "Negative", color: "text-red-600 bg-red-50 border-red-200" },
};

const URGENCY_DOT = {
  critical: "bg-red-500",
  high:     "bg-orange-400",
  low:      "bg-green-400",
};

export default function ThreadItem({ thread, onClick, selected }) {
  const sent = SENTIMENT_CONFIG[thread.sentiment] || SENTIMENT_CONFIG.neutral;
  return (
    <div
      onClick={() => onClick(thread)}
      className={`px-4 py-3.5 cursor-pointer border-b border-zinc-50 transition-all duration-100
        ${selected ? "bg-indigo-50/70" : "hover:bg-zinc-50"}`}
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-0.5 ${URGENCY_DOT[thread.urgency] || "bg-zinc-300"}`} />
          <p className="text-sm font-medium text-zinc-800 truncate">{thread.title}</p>
        </div>
        <span className="text-[11px] text-zinc-400 whitespace-nowrap">{thread.lastActivity}</span>
      </div>

      <p className="text-xs text-zinc-400 truncate mb-2 pl-3.5">{thread.preview}</p>

      <div className="flex items-center gap-2 pl-3.5">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${sent.color}`}>
          {sent.label}
        </span>
        <span className="text-[11px] text-zinc-400">
          {thread.messageCount} messages
        </span>
        <span className="text-[11px] text-zinc-300">·</span>
<span className="text-[11px] text-zinc-400">
  {thread?.participants?.length || 0} participants
</span>
      </div>
    </div>
  );
}