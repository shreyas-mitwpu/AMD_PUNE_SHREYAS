import React, { useState } from 'react';
import { signInWithGoogle } from '../services/firebaseAuth';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    const user = await signInWithGoogle();
    if (user) {
      navigate('/lunch');
    }
    setLoading(false);
  };

  return (
    <section className="login-section animate-fade">
      <div className="glass-panel login-card">
        <h2>Welcome to Lumina Bites</h2>
        <p>Your proactive, context-aware nutritional concierge.</p>
        <button 
          className="btn-primary btn-large" 
          onClick={handleLogin}
          disabled={loading}
          aria-label="Log in with Google"
        >
          {loading ? "Authenticating..." : "Sign In with Google"}
        </button>
      </div>
    </section>
  );
};

export default Login;
