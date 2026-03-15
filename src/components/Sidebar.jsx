import React from 'react';
import { Activity, ShieldAlert, Users, Link as LinkIcon, Box } from 'lucide-react';

const Sidebar = ({ stats }) => {
  return (
    <aside className="glass" style={{
      width: '320px',
      margin: '12px 0 12px 12px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      overflowY: 'auto',
      zIndex: 10
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
        <Activity size={24} color="var(--success)" />
        <div>
          <h2 style={{ fontSize: '1.1rem' }}>Engine Status</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>Gemini 3.1 Pro Active</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>THREAT METRICS</h3>
        
        {/* Metric 1 */}
        <div className="glass" style={{ padding: '16px', borderLeft: '3px solid var(--primary)', background: 'rgba(184,46,46,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LinkIcon size={18} color="var(--primary)" />
              <span style={{ fontSize: '0.9rem' }}>Circular Flows</span>
            </div>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary)' }}>{stats.circularFlows || 0}</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass" style={{ padding: '16px', borderLeft: '3px solid var(--warning)', background: 'rgba(255,184,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert size={18} color="var(--warning)" />
              <span style={{ fontSize: '0.9rem' }}>Layering Suspects</span>
            </div>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--warning)' }}>{stats.layeringSuspects || 0}</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass" style={{ padding: '16px', borderLeft: '3px solid #8a2be2', background: 'rgba(138,43,226,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={18} color="#8a2be2" />
              <span style={{ fontSize: '0.9rem' }}>Synthetic Identities</span>
            </div>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#8a2be2' }}>{stats.syntheticIdentities || 0}</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass" style={{ padding: '16px', borderLeft: '3px solid var(--text-secondary)', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Box size={18} color="var(--text-secondary)" />
              <span style={{ fontSize: '0.9rem' }}>Total Entities</span>
            </div>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{stats.totalEntities || 0}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
