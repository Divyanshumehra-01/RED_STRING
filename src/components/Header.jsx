import React from 'react';
import { Shield, Sparkles, Zap } from 'lucide-react';

const Header = ({ onExecuteScan, isScanning, onCourtOrderToggle, isCourtOrderActive }) => {
  return (
    <header className="glass" style={{
      height: '64px',
      margin: '12px 12px 0 12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      zIndex: 10
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          background: 'var(--primary)', 
          padding: '8px', 
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px var(--primary-glow)'
        }}>
          <Shield size={24} color="#fff" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.2rem', margin: 0 }}>RED STRING</h1>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>CORE BANKING PORTAL</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          className="btn" 
          onClick={onCourtOrderToggle}
          style={{ 
            borderColor: isCourtOrderActive ? 'var(--secondary)' : 'var(--border)',
            boxShadow: isCourtOrderActive ? '0 0 15px var(--secondary-glow)' : 'none',
            color: isCourtOrderActive ? 'var(--secondary)' : 'var(--text-primary)'
          }}>
          <Sparkles size={16} />
          <span>{isCourtOrderActive ? 'Unfreeze Chain' : 'Court Order Freeze'}</span>
        </button>
        <button 
          className="btn" 
          style={{ 
            borderColor: '#8a2be2', 
            boxShadow: '0 0 15px rgba(138,43,226,0.3)',
            color: '#8a2be2'
          }}>
          <Zap size={16} />
          <span>Connect Gemini Live</span>
        </button>
        <button 
          className="btn btn-primary" 
          onClick={onExecuteScan}
          disabled={isScanning}
          style={{ background: isScanning ? 'var(--text-muted)' : 'var(--primary)' }}>
          <Sparkles size={16} />
          <span>{isScanning ? 'Scanning...' : 'Execute Scan'}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
