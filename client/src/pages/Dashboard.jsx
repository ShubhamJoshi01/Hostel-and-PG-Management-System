import React from 'react';

const Dashboard = () => {
  return (
    <div className="section container animate-fade-in" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <h1 className="section-title">User Dashboard</h1>
      <p className="section-subtitle">Manage your bookings, payments, and profile.</p>
      
      <div style={{ background: 'var(--bg-surface)', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
        <h3 style={{ marginBottom: '16px' }}>Active Bookings</h3>
        <p style={{ color: 'var(--text-muted)' }}>No active bookings found.</p>
      </div>
    </div>
  );
};

export default Dashboard;
