// features/digest/Stats.jsx
import Card from "../../components/Card";

const STAT_CONFIG = [
  { key: "totalEmails",    label: "Emails Today",     color: "text-indigo-600" },
  { key: "critical",       label: "Critical",          color: "text-red-600" },
  { key: "vendorAlerts",   label: "Vendor Alerts",     color: "text-orange-500" },
  { key: "pendingActions", label: "Pending Actions",   color: "text-zinc-700" },
];

export default function Stats({ stats }) {
  if (!stats) return null;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
      {STAT_CONFIG.map((s) => (
        <Card key={s.key} padding="p-3">
          <p className="text-[11px] text-zinc-400 font-medium mb-1">{s.label}</p>
          <p className={`text-2xl font-bold ${s.color}`}>{stats[s.key]}</p>
        </Card>
      ))}
    </div>
  );
}