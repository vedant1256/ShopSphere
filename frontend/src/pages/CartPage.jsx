import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/" style={{ color: '#007bff' }}>Go back to shopping</Link></p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #ccc', paddingBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src={item.image || 'https://via.placeholder.com/50'} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover' }} />
                <div>
                  <h4>{item.name}</h4>
                  <p>${item.price.toFixed(2)} x {item.qty}</p>
                </div>
              </div>
              <button 
                onClick={() => removeFromCart(item._id)} 
                style={{ padding: '0.5rem', backgroundColor: 'red', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Remove
              </button>
            </div>
          ))}
          
          <div style={{ marginTop: '2rem', textAlign: 'right' }}>
            <h2>Total: ${cartTotal.toFixed(2)}</h2>
            <button 
              onClick={() => navigate('/checkout')} 
              style={{ padding: '1rem 2rem', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1.1rem', marginTop: '1rem' }}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;