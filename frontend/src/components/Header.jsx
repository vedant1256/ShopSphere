import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <header style={{ backgroundColor: '#131921', padding: '10px 0' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1400px', margin: '0 auto', padding: '0 20px', flexWrap: 'wrap', gap: '15px' }}>
        
        {/* Logo */}
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '1.8rem', fontWeight: 'bold' }}>
          ShopSphere
        </Link>

        {/* Dummy Search Bar to look like Amazon/Flipkart */}
        <div style={{ flex: '1', minWidth: '300px', display: 'flex', margin: '0 20px' }}>
          <input 
            type="text" 
            placeholder="Search products..." 
            style={{ width: '100%', padding: '10px', borderRadius: '4px 0 0 4px', border: 'none', outline: 'none' }}
          />
          <button style={{ padding: '10px 20px', backgroundColor: '#febd69', border: 'none', borderRadius: '0 4px 4px 0', cursor: 'pointer', fontWeight: 'bold' }}>
            Search
          </button>
        </div>

        {/* Navigation Links */}
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {userInfo ? (
            <div style={{ color: '#fff', display: 'flex', flexDirection: 'column', fontSize: '14px' }}>
              <span>Hello, {userInfo.name}</span>
              <div style={{ display: 'flex', gap: '15px', marginTop: '2px' }}>
                {userInfo.isAdmin && (
                  <>
                    <Link to="/admin/products" style={{ color: '#febd69', textDecoration: 'none', fontWeight: 'bold' }}>Products</Link>
                    <Link to="/admin/orders" style={{ color: '#febd69', textDecoration: 'none', fontWeight: 'bold' }}>Orders</Link>
                  </>
                )}
                <button onClick={logoutHandler} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', textAlign: 'left', fontWeight: 'bold', padding: 0 }}>Sign Out</button>
              </div>
            </div>
          ) : (
            <Link to="/login" style={{ color: '#fff', textDecoration: 'none', fontSize: '15px', fontWeight: 'bold' }}>
              Hello, Sign in
            </Link>
          )}

          {/* Regular User Order History Link */}
          <Link to="/order-history" style={{ color: '#fff', textDecoration: 'none', fontSize: '15px', fontWeight: 'bold' }}>
            Returns & Orders
          </Link>

          {/* Cart Icon & Counter */}
          <Link to="/cart" style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', fontWeight: 'bold' }}>
            🛒 Cart 
            {cartCount > 0 && (
              <span style={{ color: '#f08804', marginLeft: '5px', fontSize: '1.2rem' }}>
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;