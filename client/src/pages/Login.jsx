import React from 'react';

const Login = () => {
  return (
    <div className="section container animate-fade-in" style={{ paddingTop: '120px', minHeight: '80vh', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
      <div style={{ maxWidth: '400px', width: '100%', padding: '40px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-lg)' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px', textAlign: 'center', fontWeight: '700' }}>Welcome Back</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '32px' }}>Sign in to manage your bookings</p>
        
        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email Address</label>
            <input type="email" placeholder="you@example.com" style={{ width: '100%', padding: '14px', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-light)', outline: 'none', fontFamily: 'inherit' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Password</label>
            <input type="password" placeholder="••••••••" style={{ width: '100%', padding: '14px', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-light)', outline: 'none', fontFamily: 'inherit' }} />
          </div>
          <button type="button" className="btn btn-primary" style={{ width: '100%', marginTop: '8px', padding: '14px' }}>Login to Account</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
