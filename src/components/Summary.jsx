
function Summary({ transfers }) {
  const totalTransfers = transfers.length;

  const totalUnits = transfers.reduce(
    (total, item) => total + item.units,
    0
  );

  const moveNowCount = transfers.filter(
    (item) => item.confidence === "Move now"
  ).length;

  return (
    <div className="summary-container">
      <p>
        <strong>{totalTransfers} transfers</strong> cover{" "}
        <strong>{totalUnits} units</strong>, with{" "}
        <strong>{moveNowCount} marked Move now.</strong>
      </p>
    </div>
  );
}

export default Summary;
