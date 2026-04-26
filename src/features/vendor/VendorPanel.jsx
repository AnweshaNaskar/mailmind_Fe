// features/vendor/VendorPanel.jsx
import SectionLabel from "../../components/SectionLabel";
import Card from "../../components/Card";
import VendorTable from "./VendorTable";
import { useVendorHealth, useSlaAlerts } from "../../hooks/useVendors";

// import { useVendorHealth, useSlaAlerts } from "../../hooks/useVendors";

/* ---------------- MOCK DATA (temporary) ---------------- */

const MOCK_VENDORS = [
  {
    id: 1,
    name: "Vendor A",
    score: 85,
    slaBreached: false,
    openTickets: 3,
  },
  {
    id: 2,
    name: "Vendor B",
    score: 62,
    slaBreached: true,
    openTickets: 7,
  },
  {
    id: 3,
    name: "Vendor C",
    score: 91,
    slaBreached: false,
    openTickets: 1,
  },
];

const MOCK_ALERTS = [
  { id: 1, name: "Vendor B", responseTime: "SLA +2h" },
  { id: 2, name: "Vendor D", responseTime: "SLA +1.5h" },
];

/* ------------------------------------------------------ */

function AlertBanner({ alerts }) {
  if (!alerts?.length) return null;

  return (
    <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
      <div className="flex items-center gap-2 mb-2">
        <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>

        <span className="text-xs font-semibold text-red-700 uppercase tracking-wide">
          SLA Breach Alerts — {alerts.length} vendor{alerts.length > 1 ? "s" : ""}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {alerts.map((a) => (
          <span
            key={a.id}
            className="text-xs text-red-700 bg-white border border-red-200 px-2.5 py-1 rounded-full font-medium"
          >
            {a.name} · {a.responseTime}
          </span>
        ))}
      </div>
    </div>
  );
}

function SummaryCards({ vendors }) {
  if (!vendors) return null;

  const avg = Math.round(vendors.reduce((s, v) => s + v.score, 0) / vendors.length);
  const breached = vendors.filter((v) => v.slaBreached).length;
  const healthy = vendors.filter((v) => v.score >= 80).length;

  const cards = [
    {
      label: "Avg Health Score",
      value: avg,
      color:
        avg >= 80
          ? "text-green-600"
          : avg >= 60
          ? "text-yellow-600"
          : "text-red-600",
    },
    {
      label: "SLA Breaches",
      value: breached,
      color: breached > 0 ? "text-red-600" : "text-green-600",
    },
    { label: "Healthy Vendors", value: `${healthy}/${vendors.length}`, color: "text-indigo-600" },
    {
      label: "Open Tickets",
      value: vendors.reduce((s, v) => s + v.openTickets, 0),
      color: "text-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
      {cards.map((c) => (
        <Card key={c.label} padding="p-3">
          <p className="text-[11px] text-zinc-400 font-medium mb-1">{c.label}</p>
          <p className={`text-xl font-bold ${c.color}`}>{c.value}</p>
        </Card>
      ))}
    </div>
  );
}

export default function VendorPanel() {
  const { data: vendors, isLoading, error } = useVendorHealth();
  const { data: alerts } = useSlaAlerts();

  if (error) {
    return (
      <div className="p-6 text-sm text-red-500">
        Failed to load vendors: {error.message}
      </div>
    );
  }

  return (
    <div className="p-5 overflow-y-auto">
      <SectionLabel count={vendors?.length}>Vendor Health</SectionLabel>

      <SummaryCards vendors={vendors} />
      <AlertBanner alerts={alerts} />

      <Card padding="p-0">
        <VendorTable vendors={vendors} loading={isLoading} />
      </Card>
    </div>
  );
}