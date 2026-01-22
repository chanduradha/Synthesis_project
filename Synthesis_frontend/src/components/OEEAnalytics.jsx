// components/OEEAnalytics.js
import React from 'react';

const OEEAnalytics = () => {
  return (
    <div style={{ padding: '32px' }}>
      <h1 style={{ 
        fontSize: '28px', 
        fontWeight: 'bold', 
        marginBottom: '24px',
        color: '#246679'
      }}>
      Analytics
      </h1>
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        padding: '24px'
      }}>
        <p style={{ color: '#6b7280' }}>
         Analytics dashboard content will be displayed here.
        </p>
      </div>
    </div>
  );
};

export default OEEAnalytics;