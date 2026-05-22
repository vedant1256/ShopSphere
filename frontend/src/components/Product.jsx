import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Product = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const buyNowHandler = () => {
    // 1. Add the specific item to the cart
    addToCart(product);
    // 2. Instantly jump to the checkout page
    navigate('/checkout');
  };

  return (
    <div className="product-card">
      <div style={{ height: '250px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '1rem' }}>
        <img 
          src={product.image} 
          alt={product.title} 
          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} 
        />
      </div>
      
      {/* Title with truncation */}
      <h3 style={{ fontSize: '1rem', fontWeight: '400', marginBottom: '0.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '3em' }}>
        {product.title}
      </h3>
      
      {/* Ratings Placeholder */}
      <div style={{ color: '#ffa41c', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
        ★★★★☆ <span style={{ color: '#007185' }}>{product.rating?.count || 120} ratings</span>
      </div>

      <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', marginTop: 'auto' }}>
        <span style={{ fontSize: '0.8rem', verticalAlign: 'top' }}>$</span>
        {product.price.toFixed(2)}
      </h4>
      
      {/* Button Container */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button 
          onClick={() => addToCart(product)} 
          className="amazon-btn"
        >
          Add to Cart
        </button>
        
        <button 
          onClick={buyNowHandler} 
          style={{ 
            backgroundColor: '#ffa41c', 
            borderColor: '#ff8f00', 
            borderRadius: '100px', 
            boxShadow: '0 2px 5px 0 rgba(213,217,217,.5)',
            color: '#0f1111', 
            cursor: 'pointer', 
            padding: '8px 15px', 
            borderStyle: 'solid', 
            borderWidth: '1px', 
            width: '100%', 
            fontWeight: '500'
          }}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Product;