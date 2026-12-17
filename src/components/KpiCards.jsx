function formatKpiValue(kpi) {
  if (kpi.format === "percent") {
    return `${(kpi.value * 100).toFixed(1)}%`;
  }

  if (kpi.format === "inr") {
    if (kpi.value >= 10000000) {
      return `₹${(kpi.value / 10000000).toFixed(2)} Cr`;
    }

    if (kpi.value >= 100000) {
      return `₹${(kpi.value / 100000).toFixed(1)} L`;
    }

    return `₹${kpi.value.toLocaleString("en-IN")}`;
  }

  return kpi.value;
}

function formatChange(kpi) {
  if (kpi.changeUnit === "points") {
    return `${Math.abs(kpi.change)} pts`;
  }

  if (kpi.changeUnit === "percent") {
    return `${Math.abs(kpi.change)}%`;
  }

  return Math.abs(kpi.change);
}

function KpiCards({ kpis }) {
  return (
    <div className="kpi-container">
      {kpis.map((kpi, index) => (
        <div className="kpi-card" key={kpi.label}>
          <p className="kpi-label">{kpi.label}</p>

          <h2 className="kpi-value">
            {formatKpiValue(kpi)}
          </h2>

          {kpi.change !== undefined && (
            <p className={`kpi-change ${
              kpi.change < 0 ? "negative" : "positive"
            }`}>
              {kpi.change < 0 ? "↓" : "↑"}{" "}
              {formatChange(kpi)}
            </p>
          )}

          {kpi.note && (
            <p className="kpi-note">{kpi.note}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default KpiCards;
