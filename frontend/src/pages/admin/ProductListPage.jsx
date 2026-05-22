import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const fetchProducts = async () => {
    try {
      // Fetching from YOUR local backend, not FakeStore!
      const { data } = await axios.get('/api/products');
      setProducts(data);
      setLoading(false);
    } catch (err) {
      // We now use the 'err' variable to log it and show a better message
      console.error(err);
      setError(err.response?.data?.message || 'Failed to fetch products from database');
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userInfo && userInfo.isAdmin) {
      fetchProducts();
    } else {
      navigate('/login');
    }
    // Tell the linter to ignore the missing dependency warning for this hook
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        await axios.delete(`/api/products/${id}`, config);
        fetchProducts(); // Refresh the list
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete');
      }
    }
  };

  const createProductHandler = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      // This hits the create function we made in Task 3 to generate a sample product
      await axios.post('/api/products', {}, config);
      fetchProducts(); // Refresh the list so the new sample product appears
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create product');
    }
  };

  if (loading) return <h2 style={{ padding: '2rem' }}>Loading Admin Panel...</h2>;
  if (error) return <h2 style={{ padding: '2rem', color: 'red' }}>{error}</h2>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Product Management</h1>
        <button 
          onClick={createProductHandler}
          style={{ padding: '10px 20px', backgroundColor: '#007185', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          + Create Product
        </button>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', backgroundColor: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <thead>
          <tr style={{ backgroundColor: '#f4f4f4', borderBottom: '2px solid #ddd' }}>
            <th style={{ padding: '1rem' }}>ID</th>
            <th style={{ padding: '1rem' }}>NAME</th>
            <th style={{ padding: '1rem' }}>PRICE</th>
            <th style={{ padding: '1rem' }}>CATEGORY</th>
            <th style={{ padding: '1rem' }}>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '1rem', fontSize: '0.9rem', color: '#555' }}>{product._id}</td>
              <td style={{ padding: '1rem' }}>{product.name}</td>
              <td style={{ padding: '1rem' }}>${product.price}</td>
              <td style={{ padding: '1rem' }}>{product.category}</td>
              <td style={{ padding: '1rem' }}>
                <button 
                  onClick={() => deleteHandler(product._id)}
                  style={{ padding: '5px 10px', backgroundColor: '#c40000', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductListPage;