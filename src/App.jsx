
import { useState, useEffect } from "react";

import Header from "./components/Header";
import SampleDataBanner from "./components/SampleDataBanner";
import Filter from "./components/Filter";
import KpiCards from "./components/KpiCards";
import DashboardTabs from "./components/DashboardTabs";
import Summary from "./components/Summary";
import WeeksOfCoverChart from "./components/WeekOfCoverChart";
import StoreShareChart from "./components/StoreShareChart";
import TransferTable from "./components/TransferTable";
import LockedPanel from "./components/LockedPanel";

function getInitialFilters() {
  const params = new URLSearchParams(window.location.search);

  return {
    group: params.get("group") || "All",
    store: params.get("store") || "All",
    confidence: params.get("confidence") || "All"
  };
}

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState(getInitialFilters);
  const [activeTab, setActiveTab] = useState("Stock");

  useEffect(() => {
    fetch("/stock_dashboard.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load dashboard data.");
        }

        return response.json();
      })
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  // Keep selected filters in the URL.
  useEffect(() => {
    const params = new URLSearchParams();

    if (filters.group !== "All") {
      params.set("group", filters.group);
    }

    if (filters.store !== "All") {
      params.set("store", filters.store);
    }

    if (filters.confidence !== "All") {
      params.set("confidence", filters.confidence);
    }

    const query = params.toString();

    window.history.replaceState(
      null,
      "",
      query ? `?${query}` : window.location.pathname
    );
  }, [filters]);

  if (loading) {
    return <h2 className="page-message">Loading dashboard...</h2>;
  }

  if (error) {
    return <h2 className="page-message error-message">{error}</h2>;
  }

  // Apply filters to transfers.
  const filteredTransfers = data.transfers.filter((item) => {
    const groupMatch =
      filters.group === "All" ||
      item.productGroup === filters.group;

    const storeMatch =
      filters.store === "All" ||
      item.from === filters.store ||
      item.to === filters.store;

    const confidenceMatch =
      filters.confidence === "All" ||
      item.confidence === filters.confidence;

    return groupMatch && storeMatch && confidenceMatch;
  });

  // Apply product group filter to weeks of cover chart.
  const filteredGroups = data.productGroups.filter((group) =>
    filters.group === "All" || group.name === filters.group
  );

  const clearFilters = () => {
    setFilters({
      group: "All",
      store: "All",
      confidence: "All"
    });
  };

  return (
    <div className="dashboard-container">
      <Header />
      <SampleDataBanner />

      <Filter
        filters={filters}
        setFilters={setFilters}
        productGroups={data.productGroups.map((group) => group.name)}
        stores={data.stores}
      />

      <KpiCards kpis={data.kpis} />

      <DashboardTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {activeTab === "Stock" ? (
        <>
          <Summary transfers={filteredTransfers} />

          <div className="charts-grid">
            <WeeksOfCoverChart
              productGroups={filteredGroups}
              selectedStore={filters.store}
            />

            <StoreShareChart
              storeShares={data.storeShares}
            />
          </div>

          <TransferTable transfers={filteredTransfers} />

          <LockedPanel panel={data.lockedPanel} />
        </>
      ) : (
        <div className="coming-soon">
          <h3>{activeTab} dashboard</h3>
          <p>This section is coming soon.</p>
        </div>
      )}
    </div>
  );
}

export default App;
