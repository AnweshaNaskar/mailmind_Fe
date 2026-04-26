import { useMemo } from "react";
import { useDigest } from "../../hooks/useDigest";
import { useNews } from "../../hooks/useNews";
import Stats from "./Stats";
import BriefingList from "./BriefingList";
import FocusList from "./FocusList";
import SectionLabel from "../../components/SectionLabel";

// --- MOCK FALLBACKS ---
const mockStats = {
  totalEmails: 18,
  critical: 3,
  vendorAlerts: 2,
  pendingActions: 7,
};

const mockBriefings = [
  {
    id: 1,
    type: "incident",
    title: "Vendor API latency spike",
    body: "Response times increased by 240% in last 2 hours.",
    time: "09:12 AM",
  },
  {
    id: 2,
    type: "deadline",
    title: "Invoice approvals due",
    body: "Finance batch closes today at 5 PM.",
    time: "08:45 AM",
  },
];

export default function DigestPanel() {
  const { data, loading } = useDigest();

  // -----------------------------
  // STATS (partially real)
  // -----------------------------
  const stats = useMemo(() => {
    if (!data) return mockStats;

    return {
      ...mockStats,
      critical: data.priorityEmails?.length || 0,
      vendorAlerts: data.vendorRisks?.length || 0,
    };
  }, [data]);

  // -----------------------------
  // BRIEFINGS (use highlights)
  // -----------------------------
const { news, loading: newsLoading } = useNews();

const briefings = useMemo(() => {
  if (news.length > 0) return news;

  if (!data) return mockBriefings;

  return data.highlights.map((h, i) => ({
    id: i,
    type: "alert",
    title: h,
    body: "Generated from system digest",
    time: "Now",
  }));
}, [data, news]);

  // -----------------------------
  // FOCUS ITEMS (priority emails)
  // -----------------------------
  const threadMap = {
  1: "Payment issue with invoice #2341",
  2: "Vendor delay escalation",
};
const focusItems = useMemo(() => {
  if (!data) return [];

  return data.priorityEmails.map((id, i) => ({
    id: i,
    text: `Follow up on ${threadMap[id] || "Unknown thread"}`,
    priority: "critical",
  }));
}, [data]);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <SectionLabel>📋 Smart Digest</SectionLabel>
        <p className="text-sm text-zinc-500 mt-1">
          Your daily intelligence brief — what needs attention, what’s pending,
          and what you missed.
        </p>
      </div>

      {/* STATS */}
      <Stats stats={stats} />

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <BriefingList briefings={briefings} loading={loading || newsLoading} />
        </div>

        <div className="lg:col-span-1">
          <FocusList items={focusItems} loading={loading} />
        </div>
      </div>

      {/* FOOTER */}
      <div className="p-4 rounded-xl border border-zinc-200 bg-zinc-50">
        <p className="text-sm text-zinc-600">
          🧠 <span className="font-medium text-zinc-800">Insight:</span>{" "}
          {data
            ? `You have ${data.priorityEmails.length} critical items needing attention.`
            : "Loading insights..."}
        </p>
      </div>
    </div>
  );
}