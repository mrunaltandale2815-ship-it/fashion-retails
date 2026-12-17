
function DashboardTabs({ activeTab, setActiveTab }) {
  const tabs = ["Stock", "Price", "Suppliers", "Exports"];

  return (
    <div className="dashboard-tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`tab-button ${
            activeTab === tab ? "active" : ""
          }`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default DashboardTabs;
