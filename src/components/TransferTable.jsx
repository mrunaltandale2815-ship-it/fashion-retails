
import { useState } from "react";

function TransferTable({ transfers }) {
  const [sortField, setSortField] = useState("costValueInr");
  const [sortDirection, setSortDirection] = useState("desc");
  const [visibleCount, setVisibleCount] = useState(10);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(
        sortDirection === "asc" ? "desc" : "asc"
      );
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const sortedTransfers = [...transfers].sort((a, b) => {
    const result = a[sortField] - b[sortField];

    return sortDirection === "asc" ? result : -result;
  });

  const exportCSV = () => {
    const headers = [
      "Design",
      "Product Group",
      "From",
      "To",
      "Units",
      "Cost Value",
      "Confidence",
      "Why"
    ];

    const rows = sortedTransfers.map((item) => [
      item.design,
      item.productGroup,
      item.from,
      item.to,
      item.units,
      item.costValueInr,
      item.confidence,
      item.why
    ]);

    const csvContent = [
      headers,
      ...rows
    ].map((row) =>
      row.map((value) =>
        `"${String(value ?? "").replace(/"/g, '""')}"`
      ).join(",")
    ).join("\r\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "stock-transfers.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const visibleTransfers = sortedTransfers.slice(
    0,
    visibleCount
  );

  return (
    <div className="table-card">
      <div className="table-heading">
        <div>
          <h3>Recommended Stock Transfers</h3>
          <p>{transfers.length} matching transfers</p>
        </div>

        <button className="export-btn" onClick={exportCSV}>
          Export CSV
        </button>
      </div>

      {transfers.length === 0 ? (
        <p className="empty-message">
          No transfers match the selected filters.
        </p>
      ) : (
        <>
          <div className="table-scroll">
            <table className="transfer-table">
              <thead>
                <tr>
                  <th>Design</th>
                  <th>Product Group</th>
                  <th>From</th>
                  <th>To</th>

                  <th>
                    <button onClick={() => handleSort("units")}>
                      Units {sortField === "units" &&
                        (sortDirection === "asc" ? "↑" : "↓")}
                    </button>
                  </th>

                  <th>
                    <button onClick={() =>
                      handleSort("costValueInr")
                    }>
                      Cost Value {sortField === "costValueInr" &&
                        (sortDirection === "asc" ? "↑" : "↓")}
                    </button>
                  </th>

                  <th>Confidence</th>
                  <th>Why</th>
                </tr>
              </thead>

              <tbody>
                {visibleTransfers.map((item, index) => (
                  <tr key={`${item.design}-${index}`}>
                    <td>{item.design}</td>
                    <td>{item.productGroup}</td>
                    <td>{item.from}</td>
                    <td>{item.to}</td>
                    <td>{item.units}</td>
                    <td>
                      ₹{item.costValueInr.toLocaleString("en-IN")}
                    </td>
                    <td>
                      <span className={`confidence ${item.confidence
                        .toLowerCase().replace(" ", "-")}`}>
                        {item.confidence}
                      </span>
                    </td>
                    <td>{item.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {visibleCount < transfers.length && (
            <button
              className="show-more-btn"
              onClick={() => setVisibleCount((prev) => prev + 10)}
            >
              Show more
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default TransferTable;
