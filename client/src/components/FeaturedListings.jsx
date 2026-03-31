import React from 'react';
import './FeaturedListings.css';

const listings = [
  {
    id: 1,
    title: 'Sunrise Premium Hostel',
    location: 'Downtown, City Center',
    price: '$250/mo',
    type: 'Boys Hostel',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Cozy Living Luxury PG',
    location: 'University Road',
    price: '$300/mo',
    type: 'Co-living',
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Elite Girls PG',
    location: 'Tech Park Avenue',
    price: '$280/mo',
    type: 'Girls Hostel',
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ba2c1de08?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const FeaturedListings = () => {
  return (
    <section className="section listings-section" id="listings">
      <div className="container">
        <h2 className="section-title">Featured Properties</h2>
        <p className="section-subtitle">Explore our handpicked selection of top-rated hostels and PGs with premium amenities.</p>
        
        <div className="listings-grid">
          {listings.map(listing => (
            <div className="listing-card" key={listing.id}>
              <div className="listing-image-wrapper">
                <img src={listing.image} alt={listing.title} className="listing-image" />
                <div className="listing-badge">{listing.type}</div>
              </div>
              <div className="listing-content">
                <div className="listing-header">
                  <h3 className="listing-title">{listing.title}</h3>
                  <div className="listing-rating">⭐ {listing.rating}</div>
                </div>
                <p className="listing-location">📍 {listing.location}</p>
                <div className="listing-footer">
                  <span className="listing-price">{listing.price}</span>
                  <button className="btn btn-outline btn-sm">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="view-all-wrapper">
          <button className="btn btn-primary">View All Listings</button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;
