import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginPage = () => {
  // Toggle state to switch between Sign In and Create Account modes
  const [isLoginMode, setIsLoginMode] = useState(true);
  
  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  // If the user is already logged in, they shouldn't see this page
  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      navigate('/');
    }
  }, [navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const config = { headers: { 'Content-Type': 'application/json' } };
      let responseData;

      if (isLoginMode) {
        // Hitting the Login API we made in Task 2
        const { data } = await axios.post('/api/users/login', { email, password }, config);
        responseData = data;
      } else {
        // Hitting the Register API we made in Task 2
        const { data } = await axios.post('/api/users/register', { name, email, password }, config);
        responseData = data;
      }
      
      // Save user to local storage
      localStorage.setItem('userInfo', JSON.stringify(responseData));
      
      // We use window.location.href instead of navigate('/') here so the entire React app 
      // does a quick hard-refresh. This ensures the Header instantly updates to show the user's name!
      window.location.href = '/'; 
      
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please try again.');
      setLoading(false);
    }
  };

  // Common styles to keep the JSX clean
  const inputStyle = {
    width: '100%',
    padding: '8px 10px',
    marginTop: '4px',
    marginBottom: '15px',
    border: '1px solid #a6a6a6',
    borderRadius: '3px',
    outline: 'none',
    boxShadow: '0 1px 2px rgba(15,17,17,.15) inset',
    fontSize: '1rem'
  };

  const labelStyle = {
    fontWeight: 'bold',
    fontSize: '0.9rem',
    color: '#111'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '5vh', backgroundColor: '#fff', minHeight: '80vh' }}>
      
      {/* Brand Logo outside the box */}
      <Link to="/" style={{ fontSize: '2rem', fontWeight: 'bold', textDecoration: 'none', color: '#111', marginBottom: '1.5rem' }}>
        ShopSphere<span style={{ color: '#f08804' }}>.</span>
      </Link>

      {/* Main Auth Card */}
      <div style={{ width: '100%', maxWidth: '350px', border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <h1 style={{ fontWeight: '400', fontSize: '1.8rem', marginBottom: '1rem' }}>
          {isLoginMode ? 'Sign in' : 'Create account'}
        </h1>
        
        {error && (
          <div style={{ padding: '10px', border: '1px solid #c40000', borderLeft: '4px solid #c40000', backgroundColor: '#fff', color: '#c40000', marginBottom: '1rem', fontSize: '0.9rem' }}>
            <span style={{ fontWeight: 'bold' }}>! </span> {error}
          </div>
        )}

        <form onSubmit={submitHandler}>
          
          {/* Only show Name field if registering */}
          {!isLoginMode && (
            <div>
              <label style={labelStyle}>Your name</label>
              <input 
                type="text" 
                placeholder="First and last name"
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required={!isLoginMode} 
                style={inputStyle}
              />
            </div>
          )}

          <div>
            <label style={labelStyle}>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              style={inputStyle}
            />
          </div>
          
          <div>
            <label style={labelStyle}>Password</label>
            <input 
              type="password" 
              placeholder={!isLoginMode ? "At least 6 characters" : ""}
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              minLength="6"
              style={inputStyle}
            />
          </div>

          <button 
            type="submit" 
            className="amazon-btn" 
            disabled={loading}
            style={{ width: '100%', padding: '10px', fontSize: '1rem', marginTop: '5px' }}
          >
            {loading ? 'Processing...' : (isLoginMode ? 'Sign in' : 'Verify email and create account')}
          </button>
        </form>

        <p style={{ fontSize: '0.75rem', marginTop: '1.5rem', lineHeight: '1.5', color: '#111' }}>
          By continuing, you agree to ShopSphere's <span style={{ color: '#007185', cursor: 'pointer' }}>Conditions of Use</span> and <span style={{ color: '#007185', cursor: 'pointer' }}>Privacy Notice</span>.
        </p>

        {/* Small link to toggle back to login if they are currently on the register view */}
        {!isLoginMode && (
          <div style={{ marginTop: '1.5rem', fontSize: '0.9rem', borderTop: '1px solid #ddd', paddingTop: '1rem' }}>
            Already have an account? <span onClick={() => setIsLoginMode(true)} style={{ color: '#007185', cursor: 'pointer' }}>Sign in ▸</span>
          </div>
        )}
      </div>

      {/* The Amazon-style "New to Website?" divider section */}
      {isLoginMode && (
        <div style={{ width: '100%', maxWidth: '350px', marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', textAlign: 'center', color: '#767676', fontSize: '0.8rem', marginBottom: '1rem' }}>
            <div style={{ flex: 1, borderBottom: '1px solid #ddd' }}></div>
            <span style={{ padding: '0 10px' }}>New to ShopSphere?</span>
            <div style={{ flex: 1, borderBottom: '1px solid #ddd' }}></div>
          </div>
          
          <button 
            onClick={() => {
              setIsLoginMode(false);
              setError('');
            }}
            style={{ 
              width: '100%', padding: '10px', backgroundColor: '#fff', border: '1px solid #d5d9d9', 
              borderRadius: '8px', boxShadow: '0 2px 5px 0 rgba(213,217,217,.5)', cursor: 'pointer', 
              fontSize: '0.9rem', color: '#111' 
            }}
          >
            Create your ShopSphere account
          </button>
        </div>
      )}

    </div>
  );
};

export default LoginPage;