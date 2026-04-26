// features/digest/BriefingList.jsx
import SectionLabel from "../../components/SectionLabel";

const TYPE_CONFIG = {
  incident: { icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z", bg: "bg-red-50 border-red-100", accent: "bg-red-500", iconColor: "text-red-500" },
  deadline: { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", bg: "bg-orange-50 border-orange-100", accent: "bg-orange-400", iconColor: "text-orange-500" },
  alert:    { icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9", bg: "bg-amber-50 border-amber-100", accent: "bg-amber-400", iconColor: "text-amber-500" },
  info:     { icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z", bg: "bg-zinc-50 border-zinc-100", accent: "bg-zinc-300", iconColor: "text-zinc-400" },
};

function BriefingCard({ item }) {
  const cfg = TYPE_CONFIG[item.type] || TYPE_CONFIG.info;

  return (
    <div className={`flex gap-3 rounded-xl border p-3.5 ${cfg.bg}`}>
      <div className={`flex-shrink-0 w-1 rounded-full self-stretch ${cfg.accent}`} />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div className="flex items-center gap-1.5">
            <svg className={`w-3.5 h-3.5 ${cfg.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={cfg.icon} />
            </svg>
            <p className="text-sm font-semibold text-zinc-800">{item.title}</p>
          </div>
          <span className="text-[11px] text-zinc-400 whitespace-nowrap flex-shrink-0">{item.time}</span>
        </div>
        <p className="text-xs text-zinc-600 leading-relaxed">{item.body}</p>
      </div>
    </div>
  );
}

export default function BriefingList({ briefings, loading }) {
  return (
    <div className="mb-5">
      <SectionLabel count={briefings?.length}>Morning Briefings</SectionLabel>
      <div className="space-y-2">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-16 bg-zinc-50 rounded-xl animate-pulse" />
            ))
          : briefings?.map((b) => <BriefingCard key={b.id} item={b} />)}
      </div>
    </div>
  );
}