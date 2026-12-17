
function WeekOfCoverChart({ productGroups, selectedStore }) {
  const stores = ["Store A", "Store B", "Store C"];

  const getStatus = (value, shortLimit, longLimit) => {
    if (value < shortLimit) return "Short";
    if (value > longLimit) return "Long";
    return "Healthy";
  };

  return (
    <div className="chart-card">
      <h3>Weeks of Cover</h3>
      <p className="chart-description">
        Stock availability by product group and store.
      </p>

      <div className="chart-legend">
        <span><i className="dot short"></i> Short</span>
        <span><i className="dot healthy"></i> Healthy</span>
        <span><i className="dot long"></i> Long</span>
      </div>

      <div className="cover-chart">
        {productGroups.map((group) => (
          <div className="cover-row" key={group.name}>
            <div className="cover-group-name">
              {group.name}
            </div>

            <div className="cover-values">
              {stores.map((store) => {
                const value = group.weeksOfCover[store];
                const status = getStatus(
                  value,
                  group.shortLimit,
                  group.longLimit
                );

                const faded =
                  selectedStore !== "All" &&
                  selectedStore !== store;

                return (
                  <div
                    className={`cover-point ${faded ? "faded" : ""}`}
                    key={store}
                    title={`${store}: ${value} weeks - ${status}`}
                  >
                    <span className={`dot ${status.toLowerCase()}`}></span>
                    <span>{store}: {value}w</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="chart-footnote">
        Short and long thresholds are defined for each product group.
        Hover over a value to see its stock status.
      </p>
    </div>
  );
}

export default WeeksOfCoverChart;
