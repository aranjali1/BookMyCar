import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const Login = ({ setShowLogin }) => {
  const [state, setState] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login, register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let response;
      if (state === 'signup') {
        // Registration
        response = await register({ name, email, password });
      } else {
        // Login
        response = await login({ email, password });
      }
      
      if (response.success) {
        setShowLogin(false);
      } else {
        setError(response.message || 'Authentication failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error('Auth error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={() => setShowLogin(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-[#1e293b] rounded-xl p-6 space-y-5 text-gray-200 shadow-lg border border-gray-600"
      >
        <h2 className="text-xl font-semibold text-center">
          {state === 'login' ? 'Login to your account' : 'Create an account'}
        </h2>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md text-red-400 text-sm">
            {error}
          </div>
        )}

        {state === 'signup' && (
          <div>
            <label className="text-sm font-medium">Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
        )}

        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <div className="text-sm text-center">
          {state === 'signup' ? (
            <p>
              Already have an account?{' '}
              <span
                onClick={() => setState('login')}
                className="text-indigo-400 hover:underline cursor-pointer"
              >
                Log in
              </span>
            </p>
          ) : (
            <p>
              Don't have an account?{' '}
              <span
                onClick={() => setState('signup')}
                className="text-indigo-400 hover:underline cursor-pointer"
              >
                Sign up
              </span>
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 mt-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-md transition"
        >
          {loading ? 'Processing...' : (state === 'signup' ? 'Create Account' : 'Login')}
        </button>
      </form>
    </div>
  );
};

export default Login;
