// features/vendor/VendorChart.jsx
// Pure SVG sparkline — no chart library dependency needed for this size

function Sparkline({ data, color = "#6366f1", height = 36, width = 80 }) {
  if (!data || data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);

  const points = data
    .map((v, i) => `${i * step},${height - ((v - min) / range) * height}`)
    .join(" ");

  // Fill path: close the polygon at the bottom
  const fillPoints =
    `0,${height} ` + points + ` ${(data.length - 1) * step},${height}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <polygon points={fillPoints} fill={color} fillOpacity="0.12" />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Last point dot */}
      {(() => {
        const last = data[data.length - 1];
        const lx = (data.length - 1) * step;
        const ly = height - ((last - min) / range) * height;
        return <circle cx={lx} cy={ly} r="2.5" fill={color} />;
      })()}
    </svg>
  );
}

export default function VendorChart({ vendor }) {
  const trend = vendor.trend;
  const color =
    trend === "up" ? "#22c55e" : trend === "down" ? "#ef4444" : "#6366f1";

  return (
    <div className="flex items-center gap-2">
      <Sparkline data={vendor.history} color={color} />
      <span
        className={`text-xs font-medium ${
          trend === "up"
            ? "text-green-500"
            : trend === "down"
            ? "text-red-500"
            : "text-zinc-400"
        }`}
      >
        {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}
      </span>
    </div>
  );
}