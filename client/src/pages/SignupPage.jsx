import React, { useState } from 'react';
import axios from 'axios';

function SignupPage() {
  // 1. Create state to store email and password
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 2. Create the function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents the browser from refreshing

    try {
      // 3. Send the data to the backend API
      const response = await axios.post(
        'http://localhost:5000/api/auth/signup', 
        { email, password }
      );

      console.log('Success!', response.data);
      alert('Signup successful! Check the console for your token.');
      // You would redirect the user or save the token here

    } catch (err) {
      console.error('Signup failed:', err.response.data);
      alert('Signup failed: ' + err.response.data.msg);
    }
  };

  return (
    <div>
      <h1>Sign Up</h1>
      {/* 4. Connect the form to the state and submit function */}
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
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default SignupPage;