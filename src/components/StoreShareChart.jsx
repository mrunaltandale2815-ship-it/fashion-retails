
function StoreShareChart({ storeShares }) {
  return (
    <div className="chart-card">
      <h3>Stock vs Sales Share</h3>
      <p className="chart-description">
        Compare each store's share of stock and sales.
      </p>

      <div className="share-legend">
        <span><i className="share-color stock"></i> Stock share</span>
        <span><i className="share-color sales"></i> Sales share</span>
      </div>

      {storeShares.map((item) => (
        <div className="share-row" key={item.store}>
          <strong>{item.store}</strong>

          <div className="share-bars">
            <div className="share-bar-line">
              <span>Stock</span>
              <div className="share-track">
                <div
                  className="share-fill stock"
                  style={{
                    width: `${item.stockShare * 100}%`
                  }}
                ></div>
              </div>
              <span>{(item.stockShare * 100).toFixed(1)}%</span>
            </div>

            <div className="share-bar-line">
              <span>Sales</span>
              <div className="share-track">
                <div
                  className="share-fill sales"
                  style={{
                    width: `${item.salesShare * 100}%`
                  }}
                ></div>
              </div>
              <span>{(item.salesShare * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StoreShareChart;
