import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  // Shipping State
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');

  // Calculations
  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 10; // Free shipping over $100
  const taxPrice = 0.15 * itemsPrice; // 15% tax
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const placeOrderHandler = async (e) => {
    e.preventDefault();
    
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (!userInfo) {
      setError('You must be logged in to place an order.');
      // Optional: navigate('/login') here if you prefer
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const orderItems = cartItems.map(item => ({
        name: item.name,
        qty: item.qty,
        image: item.image || '/placeholder.jpg',
        price: item.price,
        product: item._id
      }));

      await axios.post('/api/orders', {
        orderItems,
        shippingAddress: { address, city, postalCode, country },
        paymentMethod: 'Credit Card', // Dummy data
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      }, config);

      alert('Order placed successfully! Thank you for shopping.');
      clearCart(); // Empty the cart now that the order is placed!
      navigate('/order-history');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>Your cart is empty!</h2>
        <Link to="/" style={{ color: '#007185', textDecoration: 'none', fontSize: '1.2rem' }}>
          Return to Shop
        </Link>
      </div>
    );
  }

  // Common input styling for a clean look
  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '15px',
    border: '1px solid #a6a6a6',
    borderRadius: '4px',
    outline: 'none',
    boxShadow: '0 1px 2px rgba(15,17,17,.15) inset'
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem', fontWeight: '400' }}>
        Checkout <span style={{ color: '#007185', fontSize: '1.5rem' }}>({totalItems} items)</span>
      </h1>
      
      {error && <div style={{ color: '#c40000', marginBottom: '1rem', fontWeight: 'bold' }}>⚠️ {error}</div>}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'flex-start' }}>
        
        {/* LEFT COLUMN: Shipping & Form */}
        <div style={{ flex: '1 1 60%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Shipping Address Section */}
          <div className="product-card" style={{ padding: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>1. Shipping address</h2>
            <form id="checkout-form" onSubmit={placeOrderHandler}>
              <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Street Address</label>
              <input type="text" placeholder="123 Main St" value={address} onChange={(e) => setAddress(e.target.value)} required style={inputStyle} />
              
              <div style={{ display: 'flex', gap: '15px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>City</label>
                  <input type="text" placeholder="New York" value={city} onChange={(e) => setCity(e.target.value)} required style={inputStyle} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Postal Code</label>
                  <input type="text" placeholder="10001" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required style={inputStyle} />
                </div>
              </div>

              <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Country</label>
              <input type="text" placeholder="United States" value={country} onChange={(e) => setCountry(e.target.value)} required style={inputStyle} />
            </form>
          </div>

          {/* Payment Method Section (Dummy for UI) */}
          <div className="product-card" style={{ padding: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>2. Payment method</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', border: '1px solid #ffd814', padding: '15px', borderRadius: '8px', backgroundColor: '#fcfaf2' }}>
              <input type="radio" checked readOnly style={{ accentColor: '#007185' }}/>
              <span style={{ fontWeight: 'bold' }}>Credit or Debit Card</span>
              <span style={{ marginLeft: 'auto', color: '#555', fontSize: '0.9rem' }}>Standard Gateway</span>
            </div>
          </div>

          {/* Review Items Section */}
          <div className="product-card" style={{ padding: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>3. Review items</h2>
            {cartItems.map((item, index) => (
              <div key={index} style={{ display: 'flex', gap: '15px', marginBottom: '15px', paddingBottom: '15px', borderBottom: index !== cartItems.length - 1 ? '1px solid #ddd' : 'none' }}>
                <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 'bold' }}>{item.name}</h4>
                  <p style={{ color: '#b12704', fontWeight: 'bold' }}>${item.price.toFixed(2)}</p>
                  <p style={{ fontSize: '0.9rem', color: '#555' }}>Quantity: {item.qty}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: Order Summary (Sticky) */}
        <div className="product-card" style={{ flex: '1 1 30%', position: 'sticky', top: '20px', padding: '1.5rem' }}>
          
          <button 
            type="submit" 
            form="checkout-form" // Connects this button to the form in the left column
            className="amazon-btn" 
            style={{ fontSize: '1rem', padding: '12px', marginBottom: '1rem' }}
          >
            Place your order
          </button>
          
          <p style={{ fontSize: '0.8rem', color: '#555', textAlign: 'center', marginBottom: '1.5rem' }}>
            By placing your order, you agree to ShopSphere's privacy notice and conditions of use.
          </p>

          <h3 style={{ fontSize: '1.2rem', borderBottom: '1px solid #ddd', paddingBottom: '10px', marginBottom: '10px' }}>
            Order Summary
          </h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.95rem' }}>
            <span>Items ({totalItems}):</span>
            <span>${itemsPrice.toFixed(2)}</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.95rem' }}>
            <span>Shipping & handling:</span>
            <span>${shippingPrice.toFixed(2)}</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '0.95rem' }}>
            <span>Estimated tax:</span>
            <span>${taxPrice.toFixed(2)}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #ddd', paddingTop: '15px', color: '#b12704', fontSize: '1.4rem', fontWeight: 'bold' }}>
            <span>Order total:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;