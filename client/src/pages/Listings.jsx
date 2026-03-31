import React from 'react';

const Listings = () => {
  return (
    <div className="section container animate-fade-in" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <h1 className="section-title">All Accommodations</h1>
      <p className="section-subtitle">Search, filter, and find your next stay.</p>
      
      <div style={{ background: 'var(--bg-surface)', padding: '48px', borderRadius: 'var(--radius-lg)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
        <p style={{ color: 'var(--text-muted)' }}>Listings grid and filters will be implemented here.</p>
      </div>
    </div>
  );
};

export default Listings;
