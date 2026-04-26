// features/vendor/VendorTable.jsx
import VendorRow from "./VendorRow";

const HEADERS = ["Vendor", "Score", "7-day Trend", "Response", "Tickets", "SLA", "Last Contact"];

export default function VendorTable({ vendors, loading }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-zinc-100">
            {HEADERS.map((h) => (
              <th key={h} className="px-4 py-2.5 text-[11px] font-semibold text-zinc-400 uppercase tracking-wide whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-zinc-50 animate-pulse">
                  {HEADERS.map((h) => (
                    <td key={h} className="px-4 py-3">
                      <div className="h-3 bg-zinc-100 rounded w-16" />
                    </td>
                  ))}
                </tr>
              ))
            : vendors?.map((v) => <VendorRow key={v.id} vendor={v} />)}
        </tbody>
      </table>
    </div>
  );
}