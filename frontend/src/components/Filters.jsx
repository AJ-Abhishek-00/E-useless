import React from 'react';

const Filters = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div
      className="card"
      style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
    >
      <input
        type="text"
        placeholder="Search"
        name="search"
        value={filters.search}
        onChange={handleChange}
      />
      <select name="category" value={filters.category} onChange={handleChange}>
        <option value="All">All Categories</option>
        <option value="Men">Men</option>
        <option value="Women">Women</option>
        <option value="Unisex">Unisex</option>
        <option value="Accessories">Accessories</option>
      </select>
      <input
        type="number"
        placeholder="Min Price"
        name="minPrice"
        value={filters.minPrice}
        onChange={handleChange}
      />
      <input
        type="number"
        placeholder="Max Price"
        name="maxPrice"
        value={filters.maxPrice}
        onChange={handleChange}
      />
    </div>
  );
};

export default Filters;
