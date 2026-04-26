// features/inbox/EmailRow.jsx
const PRIORITY_CONFIG = {
  critical: { bar: "bg-red-500",    badge: "bg-red-50 text-red-700 border-red-200",    dot: "bg-red-500" },
  high:     { bar: "bg-orange-400", badge: "bg-orange-50 text-orange-700 border-orange-200", dot: "bg-orange-400" },
  medium:   { bar: "bg-yellow-400", badge: "bg-yellow-50 text-yellow-700 border-yellow-200", dot: "bg-yellow-400" },
  low:      { bar: "bg-green-400",  badge: "bg-green-50 text-green-700 border-green-200",  dot: "bg-green-400" },
};

export default function EmailRow({ email, onClick, selected }) {
  const cfg = PRIORITY_CONFIG[email.priority] || PRIORITY_CONFIG.low;

  return (
    <div
      onClick={() => {
  console.log("ROW CLICKED", email.id);
  onClick(email);
}}
      className={`relative flex gap-3 px-4 py-3 cursor-pointer transition-all duration-100 border-b border-zinc-50 group
        ${selected ? "bg-indigo-50/70" : "hover:bg-zinc-50"}
        ${!email.read ? "bg-white" : "bg-zinc-50/40"}`}
    >
      {/* Priority colour bar */}
      <div className={`absolute left-0 top-2 bottom-2 w-0.5 rounded-r ${cfg.bar}`} />

      {/* Score ring */}
      <div className="flex-shrink-0 w-9 h-9 rounded-full border-2 border-zinc-100 flex items-center justify-center mt-0.5">
        <span className="text-[10px] font-bold text-zinc-600">{email.score}</span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <span className={`text-sm truncate ${!email.read ? "font-semibold text-zinc-900" : "font-medium text-zinc-600"}`}>
            {email.senderName}
          </span>
          <span className="text-[11px] text-zinc-400 whitespace-nowrap">{email.time}</span>
        </div>

        <p className={`text-sm truncate mb-1 ${!email.read ? "text-zinc-800" : "text-zinc-500"}`}>
          {email.subject}
        </p>

        <p className="text-xs text-zinc-400 truncate mb-1.5">{email.snippet}</p>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize ${cfg.badge}`}>
            {email.priority}
          </span>
          {email.tags?.map((tag) => (
            <span key={tag} className="text-[10px] text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {!email.read && (
        <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${cfg.dot}`} />
      )}
    </div>
  );
}