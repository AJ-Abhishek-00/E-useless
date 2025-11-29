import React, { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';

const Products = () => {
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    minPrice: '',
    maxPrice: ''
  });
  const [products, setProducts] = useState([]);
  const [pageInfo, setPageInfo] = useState({ page: 1, pages: 1 });

  const fetchProducts = async (page = 1) => {
    const params = {
      ...filters,
      page,
      limit: 12
    };
    const res = await api.get('/products', { params });
    setProducts(res.data.products);
    setPageInfo({ page: res.data.page, pages: res.data.pages });
  };

  useEffect(() => {
    fetchProducts(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  return (
    <div className="container">
      <h2>All Products</h2>
      <Filters filters={filters} setFilters={setFilters} />
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
      <div style={{ marginTop: '1rem' }}>
        <button
          className="btn btn-secondary"
          disabled={pageInfo.page === 1}
          onClick={() => fetchProducts(pageInfo.page - 1)}
        >
          Prev
        </button>
        <span style={{ margin: '0 0.75rem' }}>
          Page {pageInfo.page} of {pageInfo.pages}
        </span>
        <button
          className="btn btn-secondary"
          disabled={pageInfo.page === pageInfo.pages}
          onClick={() => fetchProducts(pageInfo.page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Products;
