// features/thread/ThreadDetail.jsx
import { useThreadIntel } from "../../hooks/useThreads";
import Card from "../../components/Card";

// ── Sentiment Timeline ──────────────────────────────
function SentimentBar({ score }) {
  // score: -1 (very negative) to +1 (very positive)
  const pct = ((score + 1) / 2) * 100;
  const color =
    score < -0.5
      ? "bg-red-400"
      : score < 0
      ? "bg-orange-400"
      : score < 0.3
      ? "bg-yellow-400"
      : "bg-green-400";

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-[10px] font-mono text-zinc-400 w-10 text-right">
        {score > 0 ? "+" : ""}{score.toFixed(1)}
      </span>
    </div>
  );
}

function SentimentTimeline({ timeline }) {
  return (
    <div className="space-y-2.5">
      {timeline.map((point, i) => (
        <div key={i} className="flex items-start gap-3">
          <div className="text-center flex-shrink-0 w-12">
            <span className="text-[10px] font-mono text-zinc-400">{point.time}</span>
          </div>
          <div className="flex-1">
            <p className="text-xs text-zinc-600 mb-1">{point.label}</p>
            <SentimentBar score={point.score} />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Action Items ────────────────────────────────────
function ActionItem({ item, onToggle }) {
  return (
    <label className="flex items-start gap-2.5 py-1.5 cursor-pointer group">
      <div
        className={`flex-shrink-0 w-4 h-4 mt-0.5 rounded border flex items-center justify-center transition-colors
          ${item.done ? "bg-indigo-500 border-indigo-500" : "border-zinc-300 group-hover:border-indigo-400"}`}
        onClick={() => onToggle(item.id)}
      >
        {item.done && (
          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm ${item.done ? "line-through text-zinc-400" : "text-zinc-700"}`}>
          {item.text}
        </p>
        <p className="text-[11px] text-zinc-400">{item.owner}</p>
      </div>
    </label>
  );
}

// ── Main Component ──────────────────────────────────
export default function ThreadDetail({ thread }) {
  const { data: intel, isLoading } = useThreadIntel(thread?.id);

  if (!thread) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-zinc-300 gap-2">
        <svg className="w-10 h-10 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
        <p className="text-sm">Select a thread to see intel</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="p-5 space-y-4 animate-pulse">
        <div className="h-4 bg-zinc-100 rounded w-2/3" />
        <div className="h-20 bg-zinc-50 rounded-xl" />
        <div className="h-4 bg-zinc-100 rounded w-1/3" />
        <div className="space-y-2">
          {[1,2,3].map(i => <div key={i} className="h-3 bg-zinc-50 rounded" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 overflow-y-auto space-y-4">
      {/* Thread header */}
      <div>
        <h2 className="text-base font-semibold text-zinc-900 mb-0.5">{thread.title}</h2>
        <p className="text-xs text-zinc-400">
          {thread.messageCount} messages · {thread?.participants?.length || 0} participants · {thread.lastActivity}
        </p>
      </div>

      {/* AI Summary */}
      <Card padding="p-4">
        <p className="text-[11px] font-semibold text-indigo-500 uppercase tracking-wide mb-2">
          AI Summary
        </p>
        <p className="text-sm text-zinc-700 leading-relaxed">{intel?.summary}</p>
      </Card>

      {/* Action Items */}
      <Card padding="p-4">
        <p className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wide mb-3">
          Action Items ({intel?.actionItems?.filter(a => !a.done).length} pending)
        </p>
        <div className="divide-y divide-zinc-50">
          {intel?.actionItems?.map((item) => (
            <ActionItem key={item.id} item={item} onToggle={() => {}} />
          ))}
        </div>
      </Card>

      {/* Sentiment Timeline */}
      <Card padding="p-4">
        <p className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wide mb-3">
          Sentiment Timeline
        </p>
        <SentimentTimeline timeline={intel?.sentimentTimeline || []} />
      </Card>
    </div>
  );
}