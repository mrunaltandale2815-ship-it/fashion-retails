
function Filter({ filters, setFilters, productGroups, stores }) {

  // Handle dropdown changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Reset all filters
  const clearFilters = () => {
    setFilters({
      group: "All",
      store: "All",
      confidence: "All"
    });
  };

  return (
    <div className="filter-container">

      <div className="filter-heading">
        <h3>Filters</h3>

        <button
          className="clear-btn"
          onClick={clearFilters}
        >
          Clear filters
        </button>
      </div>

      <div className="filter-fields">

        {/* Product Group */}
        <div className="filter-group">
          <label htmlFor="group">Product Group</label>

          <select
            id="group"
            name="group"
            value={filters.group}
            onChange={handleChange}
          >
            <option value="All">All product groups</option>

            {productGroups.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </div>

        {/* Store */}
        <div className="filter-group">
          <label htmlFor="store">Store</label>

          <select
            id="store"
            name="store"
            value={filters.store}
            onChange={handleChange}
          >
            <option value="All">All stores</option>

            {stores.map((store) => (
              <option key={store} value={store}>
                {store}
              </option>
            ))}
          </select>
        </div>

        {/* Confidence */}
        <div className="filter-group">
          <label htmlFor="confidence">Confidence</label>

          <select
            id="confidence"
            name="confidence"
            value={filters.confidence}
            onChange={handleChange}
          >
            <option value="All">All confidence levels</option>
            <option value="Move now">Move now</option>
            <option value="Small trial">Small trial</option>
            <option value="Watch">Watch</option>
          </select>
        </div>

      </div>
    </div>
  );
}

export default Filter;
