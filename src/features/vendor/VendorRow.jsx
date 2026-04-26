// features/vendor/VendorRow.jsx
import VendorChart from "./VendorChart";

function ScoreBadge({ score }) {
  const color =
    score >= 80
      ? "text-green-700 bg-green-50 border-green-200"
      : score >= 60
      ? "text-yellow-700 bg-yellow-50 border-yellow-200"
      : "text-red-700 bg-red-50 border-red-200";

  return (
    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border ${color}`}>
      {score}
    </span>
  );
}

export default function VendorRow({ vendor }) {
  return (
    <tr className="border-b border-zinc-50 hover:bg-zinc-50/60 transition-colors group">
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600 flex-shrink-0">
            {vendor.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-800">{vendor.name}</p>
            <p className="text-[11px] text-zinc-400">{vendor.category}</p>
          </div>
        </div>
      </td>

      <td className="px-4 py-3">
        <ScoreBadge score={vendor.score} />
      </td>

      <td className="px-4 py-3">
        <VendorChart vendor={vendor} />
      </td>

      <td className="px-4 py-3 text-xs text-zinc-500">{vendor.responseTime}</td>

      <td className="px-4 py-3">
        <span className={`text-xs font-medium ${vendor.openTickets > 0 ? "text-orange-600" : "text-zinc-400"}`}>
          {vendor.openTickets} open
        </span>
      </td>

      <td className="px-4 py-3">
        {vendor.slaBreached ? (
          <span className="text-[11px] font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
            SLA BREACH
          </span>
        ) : (
          <span className="text-[11px] text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
            OK
          </span>
        )}
      </td>

      <td className="px-4 py-3 text-[11px] text-zinc-400">{vendor.lastContact}</td>
    </tr>
  );
}