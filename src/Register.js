import React from 'react';
import { Link } from 'react-router-dom';
import './AuthForm.css';

function Register() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add register logic here
  };
  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Register</h2>
        <input type="text" placeholder="Username" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Register</button>
        <p>
          Already have an account?{' '}
          <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
