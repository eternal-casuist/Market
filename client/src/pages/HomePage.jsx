import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom'; // <-- IMPORT useNavigate

function HomePage() {
  const [listings, setListings] = useState([]);
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate(); // <-- INITIALIZE navigate hook

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUserId(decoded.user.id);
      } catch (err) {
        console.error('Invalid token');
      }
    }

    const fetchListings = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/listings');
        setListings(response.data);
      } catch (err) {
        console.error('Error fetching listings:', err);
        alert('Could not fetch listings.');
      }
    };

    fetchListings();
  }, []);

  // --- UPDATED DELETE HANDLER ---
  const handleDelete = async (e, listingId) => {
    e.stopPropagation(); // <-- CRITICAL: Stops the card click
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(
          `http://localhost:5000/api/listings/${listingId}`,
          { headers: { 'x-auth-token': token } }
        );
        setListings(listings.filter(listing => listing._id !== listingId));
        alert('Listing deleted successfully.');
      } catch (err) {
        console.error('Error deleting listing:', err.response?.data);
        alert('Error deleting listing: ' + (err.response?.data?.msg || 'Please try again.'));
      }
    }
  };

  // --- NEW: PURCHASE HANDLER ---
  const handlePurchase = (e, listingId, title) => {
    e.stopPropagation(); // <-- CRITICAL: Stops the card click
    alert(`This is where you would handle the purchase for: ${title}`);
    // In a real app, you might navigate to a checkout page:
    // navigate(`/checkout/${listingId}`);
  };

  // --- NEW: CARD CLICK HANDLER ---
  const handleCardClick = (listingId) => {
    // We don't have a listing detail page yet, but this sets it up!
    alert(`Navigating to details for listing ${listingId}. We'll build this page next!`);
    // navigate(`/listing/${listingId}`);
  };

  return (
    <div>
      <h1>Campus Marketplace</h1>
      <div className="listings-container">
        {listings.length === 0 ? (
          <p>No listings yet! Be the first to post.</p>
        ) : (
          listings.map(listing => (
            // --- UPDATED CARD ---
            // OnClick added to the whole card
            <div key={listing._id} className="listing-card" onClick={() => handleCardClick(listing._id)}> 
              
              {/* --- IMAGE DISPLAY --- */}
              {listing.imageUrl && (
                <img src={listing.imageUrl} alt={listing.title} className="listing-image" />
              )}
              {/* --- --- */}

              {/* --- DELETE BUTTON (UPDATED) --- */}
              {/* Now a small 'X' in the corner */}
              {userId && listing.user === userId && (
                <button 
                  className="delete-button" 
                  onClick={(e) => handleDelete(e, listing._id)}
                >
                  &times;
                </button>
              )}
              {/* --- --- */}
              
              <div className="listing-card-content">
                <h3>{listing.title}</h3>
                <p>{listing.description}</p>
                <h4>${listing.price}</h4>
              </div>

              {/* --- NEW PURCHASE BUTTON --- */}
              <button
                className="purchase-button"
                onClick={(e) => handlePurchase(e, listing._id, listing.title)}
              >
                Purchase Now
              </button>
              {/* --- --- */}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default HomePage;