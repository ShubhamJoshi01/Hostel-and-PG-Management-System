import React, { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedListings from '../components/FeaturedListings';

const Home = () => {
  const [apiStatus, setApiStatus] = useState(null);

  useEffect(() => {
    // Test integration with Flask Backend
    fetch('http://localhost:5000/api/test')
      .then(res => res.json())
      .then(data => {
        console.log("Backend response:", data);
        setApiStatus(data.message);
      })
      .catch(err => {
        console.error("Backend connection error:", err);
      });
  }, []);

  return (
    <>
       {apiStatus && (
        <div style={{ background: 'var(--primary-color)', color: '#fff', textAlign: 'center', padding: '10px', fontSize: '0.875rem', position: 'relative', zIndex: 9999, marginTop: '80px' }}>
          ✅ Backend Connected: {apiStatus}
        </div>
      )}
      <HeroSection />
      <FeaturedListings />
    </>
  );
};

export default Home;
