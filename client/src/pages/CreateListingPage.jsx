import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateListingPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null); // <-- ADD STATE FOR IMAGE FILE
  const [loading, setLoading] = useState(false); // <-- ADD LOADING STATE
  const navigate = useNavigate(); // To redirect user after submit

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 1. Get the token from local storage
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You must be logged in to post a listing.');
        navigate('/login');
        return;
      }
      
      setLoading(true); // Start loading

      // 1. --- UPLOAD IMAGE FIRST ---
      let imageUrl = '';
      if (image) {
        const formData = new FormData();
        formData.append('image', image);

        try {
          const uploadRes = await axios.post(
            'http://localhost:5000/api/upload',
            formData,
            {
              headers: {
                'Content-Type': 'multipart/form-data',
                'x-auth-token': token
              }
            }
          );
          imageUrl = uploadRes.data.imageUrl; // Get URL from server
        } catch (err) {
          console.error('Image upload failed:', err);
          alert('Image upload failed. Please try again.');
          setLoading(false);
          return;
        }
      }

      // 2. --- CREATE LISTING WITH IMAGE URL ---
      const newListing = { 
        title, 
        description, 
        price: Number(price),
        imageUrl: imageUrl // <-- ADD IMAGE URL
      };

      // 3. Send the request, including the token in the headers
      await axios.post(
        'http://localhost:5000/api/listings', // The protected endpoint
        newListing,
        {
          headers: {
            'x-auth-token': token // This is how the server knows who you are
          }
        }
      );

      setLoading(false); // Stop loading
      alert('Listing created successfully!');
      navigate('/'); // Redirect to home page to see the new listing
      
    } catch (err) {
      console.error('Error creating listing:', err.response?.data);
      alert('Error creating listing: ' + (err.response?.data?.msg || 'Please try again.'));
      setLoading(false); // Stop loading on error
    }
  };

  return (
    <div>
      <h1>Post a New Ad</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Price ($):</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            min="0"
          />
        </div>

        {/* --- ADD IMAGE INPUT --- */}
        <div>
          <label>Image:</label>
          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            accept="image/png, image/jpeg, image/jpg"
          />
        </div>
        {/* --- --- */}

        <button type="submit" disabled={loading}>
          {loading ? 'Posting...' : 'Post Ad'}
        </button>
      </form>
    </div>
  );
}

export default CreateListingPage;