// features/inbox/EmailList.jsx
import EmailRow from "./EmailRow";

export default function EmailList({ emails, selectedId, onSelect, loading }) {
  if (loading) {
    return (
      <div className="divide-y divide-zinc-50">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="px-4 py-3 animate-pulse flex gap-3">
            <div className="w-9 h-9 rounded-full bg-zinc-100" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-3 bg-zinc-100 rounded w-1/3" />
              <div className="h-3 bg-zinc-100 rounded w-2/3" />
              <div className="h-2 bg-zinc-50 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!emails?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-zinc-400">
        <svg className="w-10 h-10 mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <p className="text-sm">No emails match this filter</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-zinc-50">
      {emails.map((email) => (
        <EmailRow
          key={email.id}
          email={email}
          selected={email.id === selectedId}
          onClick={onSelect}
        />
      ))}
    </div>
  );
}