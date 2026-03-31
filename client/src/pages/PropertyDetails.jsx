import React from 'react';
import { useParams } from 'react-router-dom';

const PropertyDetails = () => {
  const { id } = useParams();

  return (
    <div className="section container animate-fade-in" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <div style={{ padding: '48px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'inline-block', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary-color)', padding: '6px 16px', borderRadius: '100px', fontSize: '0.875rem', fontWeight: '600', marginBottom: '16px' }}>
              Hostel / PG
            </div>
            <h1 className="section-title" style={{ marginBottom: '8px' }}>Property Details</h1>
            <p style={{ color: 'var(--text-muted)' }}>Viewing information for listing ID: {id}</p>
          </div>
          <button className="btn btn-primary" style={{ padding: '16px 32px' }}>Book Now</button>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
