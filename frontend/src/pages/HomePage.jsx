import { useState, useEffect } from 'react';
import axios from 'axios';
import Product from '../components/Product';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // TEMPORARY: Using FakeStore API to get instant, great-looking dummy data
        // Later, you can change this back to '/api/products' once you add items to your MongoDB
        const { data } = await axios.get('https://fakestoreapi.com/products');
        
        // FakeStore uses "title" instead of "name", so we map it to match our backend structure
        const formattedData = data.map(item => ({
          ...item,
          name: item.title,
          _id: item.id.toString() 
        }));

        setProducts(formattedData);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch products');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '5rem', fontSize: '2rem' }}>Loading amazing products...</div>;
  if (error) return <div style={{ textAlign: 'center', color: 'red', marginTop: '5rem' }}>{error}</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      
      {/* Amazon-style Hero Banner (just a simple gradient for now) */}
      <div style={{ width: '100%', height: '200px', background: 'linear-gradient(to right, #232f3e, #131921)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '-50px', borderRadius: '4px', zIndex: 0 }}>
        <h2>Welcome to the New ShopSphere</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', zIndex: 2, position: 'relative', padding: '0 10px' }}>
        {products.map((product) => (
          <Product key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;