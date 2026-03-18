import React from 'react';

const Home = () => {
  return (
    <div className="page-container" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto', padding: '40px 0' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>
        Next-Gen <span style={{ color: 'var(--accent)' }}>SPA Routing</span>
      </h1>
      <p style={{ fontSize: '1.125rem', marginBottom: '2.5rem' }}>
        Experience the future of web navigation. This demo showcases seamless
        transitions, protected environments, and robust state management.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button className="btn-primary">Explore Products</button>
        <button className="btn-logout" style={{ border: '1px solid var(--border)' }}>Documentation</button>
      </div>
    </div>
  );
};

export default Home;
