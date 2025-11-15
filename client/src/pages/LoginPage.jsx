import React, { useState } from 'react';
import axios from 'axios';

function LoginPage() {
  // 1. Create state for email and password
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 2. Create the submit handler
  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop browser refresh

    try {
      // 3. Send data to the *login* endpoint
      const response = await axios.post(
        'http://localhost:5000/api/auth/login', // <-- Notice the endpoint is different
        { email, password }
      );

      console.log('Login successful!', response.data);
      alert('Login successful! Check the console for your token.');

      // 4. *** IMPORTANT: Save the token ***
      // This is how your app "remembers" the user is logged in
      localStorage.setItem('token', response.data.token);

      // You would redirect the user here, e.g.:
      // window.location.href = '/'; // Redirect to home page

    } catch (err) {
      console.error('Login failed:', err.response.data);
      alert('Login failed: ' + err.response.data.msg);
    }
  };

  return (
    <div>
      <h1>Login</h1>
      {/* 5. Connect the form to state and submit handler */}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginPage;