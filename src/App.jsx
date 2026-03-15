import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import GraphView from './components/GraphView';
import { generateMockTransactions, buildGraphData } from './utils/dataGenerator';

function App() {
  const [rawData, setRawData] = useState({ accounts: [], transactions: [] });
  const [isScanning, setIsScanning] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);
  const [isCourtOrderActive, setIsCourtOrderActive] = useState(false);

  const handleExecuteScan = () => {
    if (hasScanned) return;
    setIsScanning(true);
    setTimeout(() => {
      // Generate some interesting data payload
      const data = generateMockTransactions(40);
      setRawData(data);
      setIsScanning(false);
      setHasScanned(true);
    }, 2500); 
  };

  const graphData = useMemo(() => {
    if (rawData.accounts.length === 0) return { nodes: [], links: [] };
    const builtData = buildGraphData(rawData.accounts, rawData.transactions);
    
    // Apply Court Order Freeze toggle globally to suspicious nodes
    if (isCourtOrderActive) {
      builtData.nodes.forEach(node => {
        if (node.riskScore > 50 || node.flags.includes('High Volume') || node.flags.includes('Cycle Detected')) {
          node.isFrozen = true;
          node.freezeType = 'temporary';
        }
      });
    }

    return builtData;
  }, [rawData, isCourtOrderActive]);

  const stats = useMemo(() => {
    if (!hasScanned) return { circularFlows: 0, layeringSuspects: 0, syntheticIdentities: 0, totalEntities: 0 };
    return {
      circularFlows: graphData.nodes.filter(n => n.flags.includes('Cycle Detected')).length,
      layeringSuspects: graphData.nodes.filter(n => n.flags.includes('High Volume') || n.flags.includes('Large Transfers')).length,
      syntheticIdentities: graphData.nodes.filter(n => n.flags.includes('Hub Account')).length,
      totalEntities: graphData.nodes.length
    };
  }, [graphData, hasScanned]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <Header 
        onExecuteScan={handleExecuteScan} 
        isScanning={isScanning}
        onCourtOrderToggle={() => setIsCourtOrderActive(!isCourtOrderActive)}
        isCourtOrderActive={isCourtOrderActive}
      />
      
      <main style={{ flex: 1, display: 'flex', overflow: 'hidden', padding: '0 12px' }}>
        <Sidebar stats={stats} />
        <GraphView data={graphData} />
      </main>

      {/* Background scanline effect */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '4px',
        background: 'linear-gradient(to bottom, transparent, var(--primary-glow), transparent)',
        opacity: 0.1,
        pointerEvents: 'none',
        zIndex: 100,
        animation: 'scanline 8s linear infinite'
      }}></div>
    </div>
  );
}

export default App;
