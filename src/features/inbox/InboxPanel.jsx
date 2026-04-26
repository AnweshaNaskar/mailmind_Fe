// features/inbox/InboxPanel.jsx
import { useState, useMemo, useEffect } from "react";
import { useRankedInbox } from "../../hooks/useEmails"; 
import SectionLabel from "../../components/SectionLabel";
import FilterBar from "./FilterBar";
import EmailList from "./EmailList";

const PRIORITY_CONFIG = {
  critical: { bar: "bg-red-500", badge: "bg-red-50 text-red-700 border-red-200" },
  high:     { bar: "bg-orange-400", badge: "bg-orange-50 text-orange-700 border-orange-200" },
  medium:   { bar: "bg-yellow-400", badge: "bg-yellow-50 text-yellow-700 border-yellow-200" },
  low:      { bar: "bg-green-400",  badge: "bg-green-50 text-green-700 border-green-200" },
};

function EmailDetail({ email, onClose, onArchive, onReply }) {
  if (!email) return null;

  const cfg = PRIORITY_CONFIG[email.priority] || PRIORITY_CONFIG.low;

  return (
    <div className="border-l border-zinc-100 flex flex-col h-full">
      <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-100">
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border capitalize ${cfg.badge}`}>
          {email.priority} · score {email.score}
        </span>
        <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600 transition-colors">
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        <h2 className="text-base font-semibold text-zinc-900 mb-1">{email.subject}</h2>
        <p className="text-sm text-zinc-500 mb-4">
          From <span className="text-zinc-700 font-medium">{email.senderName}</span>{" "}
          <span className="text-zinc-400">&lt;{email.sender}&gt;</span>{" "}
          · {email.time}
        </p>

        <div className="rounded-lg bg-indigo-50 border border-indigo-100 px-3 py-2.5 mb-4">
          <p className="text-[11px] font-semibold text-indigo-500 uppercase tracking-wide mb-1">
            AI Reasoning
          </p>
          <p className="text-xs text-indigo-700 leading-relaxed">{email.reasoning}</p>
        </div>

        <p className="text-sm text-zinc-700 leading-relaxed">{email.snippet}</p>

        <div className="flex gap-2 mt-4 flex-wrap">
          {email.tags?.map((t) => (
            <span key={t} className="text-xs bg-zinc-100 text-zinc-500 px-2 py-0.5 rounded-full">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="px-5 py-3 border-t border-zinc-100 flex gap-2">
        <button
          onClick={() => onReply(email)}
          className="flex-1 text-sm font-medium py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
        >
          Reply
        </button>
        <button
          onClick={() => onArchive(email.id)}
          className="text-sm font-medium py-1.5 px-3 rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-50 transition-colors"
        >
          Archive
        </button>
      </div>
    </div>
  );
}

export default function InboxPanel() {
  const { data: emails, isLoading, error } = useRankedInbox();

  const [localEmails, setLocalEmails] = useState([]);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  // Sync local copy
  useEffect(() => {
    if (emails) setLocalEmails(emails);
  }, [emails]);

  // TEMP: Archive handler (removes from UI)
  const handleArchive = (id) => {
    setLocalEmails((prev) => prev.filter((e) => e.id !== id));
    setSelected(null);
  };

  // TEMP: Reply handler (opens mail client)
  const handleReply = (email) => {
    window.open(`mailto:${email.sender}?subject=Re: ${email.subject}`);
  };

  const counts = useMemo(() => {
    if (!localEmails || localEmails.length === 0) return {};
    return localEmails.reduce((acc, e) => {
      acc[e.priority] = (acc[e.priority] || 0) + 1;
      acc.all = (acc.all || 0) + 1;
      return acc;
    }, {});
  }, [localEmails]);

  const filtered = useMemo(() => {
    if (!localEmails || localEmails.length === 0) return [];
    return filter === "all"
      ? localEmails
      : localEmails.filter((e) => e.priority === filter);
  }, [localEmails, filter]);

  if (error) {
    return <div className="p-6 text-sm text-red-500">Failed to load inbox: {error.message}</div>;
  }

  return (
    <div className="flex h-full min-h-0">
      {/* List pane */}
      <div className={`flex flex-col ${selected ? "w-[380px] flex-shrink-0" : "flex-1"} border-r border-zinc-100`}>
        <div className="px-4 py-3 border-b border-zinc-50">
          <SectionLabel count={filtered.length}>Priority Inbox</SectionLabel>
          <FilterBar active={filter} onChange={setFilter} counts={counts} />
        </div>

        <div className="flex-1 overflow-y-auto">
          <EmailList
            emails={filtered}
            selectedId={selected?.id}
            onSelect={setSelected}
            loading={isLoading}
          />
        </div>
      </div>

      {/* Detail pane */}
      {selected && (
        <div className="flex-1 flex flex-col min-h-0">
          <EmailDetail
            email={selected}
            onClose={() => setSelected(null)}
            onArchive={handleArchive}
            onReply={handleReply}
          />
        </div>
      )}
    </div>
  );
}