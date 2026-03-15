import React, { useEffect } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  MarkerType,
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  Handle,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

// ── Custom Node ──────────────────────────────────────────────────────────────
const CustomNode = ({ data }) => {
  const isFrozen = data.isFrozen;
  const isHighRisk = data.riskScore > 50;

  let borderColor = 'rgba(255,255,255,0.18)';
  let boxShadow = 'none';
  let labelColor = 'var(--text-primary)';

  if (isFrozen) {
    borderColor = '#00f2ff';
    boxShadow = '0 0 20px rgba(0,242,255,0.5), inset 0 0 10px rgba(0,242,255,0.05)';
    labelColor = '#00f2ff';
  } else if (isHighRisk) {
    borderColor = '#b82e2e';
    boxShadow = '0 0 20px rgba(184,46,46,0.55), inset 0 0 10px rgba(184,46,46,0.05)';
    labelColor = '#ff5c5c';
  }

  const handleStyle = { opacity: 0, width: 6, height: 6 };

  return (
    <div
      style={{
        padding: '9px 14px',
        borderRadius: '10px',
        background: 'rgba(10,10,14,0.97)',
        border: `1.5px solid ${borderColor}`,
        boxShadow,
        color: 'var(--text-primary)',
        fontSize: '11px',
        textAlign: 'center',
        minWidth: '120px',
        backdropFilter: 'blur(10px)',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        position: 'relative',
      }}
    >
      {/* Connection handles — invisible but required by ReactFlow */}
      <Handle type="target" position={Position.Top}    style={handleStyle} />
      <Handle type="target" position={Position.Left}   style={handleStyle} />
      <Handle type="source" position={Position.Bottom} style={handleStyle} />
      <Handle type="source" position={Position.Right}  style={handleStyle} />

      <div style={{ fontWeight: '700', fontSize: '12px', marginBottom: '3px', color: labelColor }}>
        {data.label}
      </div>
      <div style={{ fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '0.5px', fontFamily: 'var(--font-mono)' }}>
        {data.id}
      </div>
      {data.balance !== undefined && (
        <div style={{ fontSize: '10px', marginTop: '4px', color: isHighRisk ? '#ffb800' : 'rgba(255,255,255,0.5)' }}>
          ₹{Number(data.balance).toLocaleString()}
        </div>
      )}
    </div>
  );
};

// ── Custom Edge ───────────────────────────────────────────────────────────────
const CustomEdge = ({
  id, sourceX, sourceY, targetX, targetY,
  sourcePosition, targetPosition,
  data, markerEnd, style,
}) => {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX, sourceY, sourcePosition,
    targetX, targetY, targetPosition,
  });

  return (
    <>
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={style} />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              background: 'rgba(5,5,10,0.85)',
              border: `1px solid ${data.highValue ? 'rgba(184,46,46,0.5)' : 'rgba(0,242,255,0.25)'}`,
              borderRadius: '4px',
              padding: '2px 6px',
              fontSize: 9,
              color: data.highValue ? '#ff7070' : 'rgba(0,242,255,0.8)',
              fontFamily: 'var(--font-mono)',
              pointerEvents: 'none',
              zIndex: 10,
            }}
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};

const nodeTypes = { custom: CustomNode };
const edgeTypes = { custom: CustomEdge };

// ── Layout: golden-angle spiral ───────────────────────────────────────────────
const layoutNodes = (nodes) => {
  const GOLDEN_ANGLE = 137.508;
  const sorted = [...nodes].sort((a, b) => b.riskScore - a.riskScore);
  return sorted.map((n, i) => {
    const r = 90 + i * 28;
    const angle = (i * GOLDEN_ANGLE * Math.PI) / 180;
    return {
      id: n.id,
      type: 'custom',
      position: { x: 620 + r * Math.cos(angle), y: 340 + r * Math.sin(angle) },
      data: {
        label: n.name,
        id: n.id,
        balance: n.balance,
        riskScore: n.riskScore,
        isFrozen: n.isFrozen,
      },
    };
  });
};

// ── Main Component ────────────────────────────────────────────────────────────
const GraphView = ({ data }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    if (!data?.nodes?.length) {
      setNodes([]);
      setEdges([]);
      return;
    }

    const newNodes = layoutNodes(data.nodes);

    const newEdges = data.links.map((l) => {
      const sourceId = typeof l.source === 'object' ? l.source.id : l.source;
      const targetId = typeof l.target === 'object' ? l.target.id : l.target;
      const isHighValue = l.amount > 15000;

      return {
        id: l.id,
        source: sourceId,
        target: targetId,
        type: 'custom',
        data: {
          label: `₹${Number(l.amount).toLocaleString()}`,
          highValue: isHighValue,
        },
        style: {
          stroke: isHighValue ? '#b82e2e' : '#00f2ff',
          strokeWidth: isHighValue ? 2 : 1.2,
          strokeDasharray: isHighValue ? '6,3' : undefined,
          opacity: isHighValue ? 0.85 : 0.45,
        },
        animated: isHighValue,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: isHighValue ? '#b82e2e' : '#00f2ff',
          width: 14,
          height: 14,
        },
      };
    });

    setNodes(newNodes);
    setEdges(newEdges);
  }, [data, setNodes, setEdges]);

  const isEmpty = nodes.length === 0;

  return (
    <div
      className="glass"
      style={{
        flex: 1,
        margin: '12px 0 12px 12px',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView={!isEmpty}
        colorMode="dark"
        proOptions={{ hideAttribution: false }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          color="rgba(255,255,255,0.06)"
          gap={24}
          size={1.5}
        />
        <Controls
          style={{
            background: 'rgba(10,10,15,0.85)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
          }}
        />
        {!isEmpty && (
          <MiniMap
            nodeColor={(n) => {
              if (n.data?.isFrozen) return '#00f2ff';
              if (n.data?.riskScore > 50) return '#b82e2e';
              return '#2a2a35';
            }}
            maskColor="rgba(0,0,0,0.78)"
            style={{
              backgroundColor: 'rgba(5,5,8,0.95)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
            }}
          />
        )}
      </ReactFlow>

      {/* Legend */}
      {!isEmpty && (
        <div
          style={{
            position: 'absolute',
            bottom: 16,
            left: 16,
            display: 'flex',
            gap: '16px',
            background: 'rgba(5,5,10,0.85)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '8px 14px',
            fontSize: '11px',
            color: 'var(--text-muted)',
            pointerEvents: 'none',
            zIndex: 20,
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 24, height: 2, background: '#00f2ff', display: 'inline-block', borderRadius: 2, opacity: 0.7 }} />
            Standard Flow
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 24, height: 2, background: '#b82e2e', display: 'inline-block', borderRadius: 2, borderTop: '2px dashed #b82e2e' }} />
            High-Value / Suspicious
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: 'transparent', border: '1.5px solid #b82e2e', display: 'inline-block', boxShadow: '0 0 6px rgba(184,46,46,0.6)' }} />
            High Risk Node
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: 'transparent', border: '1.5px solid #00f2ff', display: 'inline-block', boxShadow: '0 0 6px rgba(0,242,255,0.6)' }} />
            Frozen
          </span>
        </div>
      )}

      {/* Empty state */}
      {isEmpty && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            gap: '14px',
            pointerEvents: 'none',
          }}
        >
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" opacity="0.12">
            <circle cx="12" cy="32" r="6" stroke="#fff" strokeWidth="2"/>
            <circle cx="52" cy="14" r="6" stroke="#fff" strokeWidth="2"/>
            <circle cx="52" cy="50" r="6" stroke="#fff" strokeWidth="2"/>
            <line x1="18" y1="30" x2="46" y2="18" stroke="#fff" strokeWidth="1.5"/>
            <line x1="18" y1="34" x2="46" y2="46" stroke="#fff" strokeWidth="1.5"/>
          </svg>
          <div style={{ fontSize: '0.85rem', letterSpacing: '2px', fontFamily: 'var(--font-mono)' }}>
            AWAITING SCAN INITIATION
          </div>
          <div style={{ fontSize: '0.75rem', opacity: 0.55 }}>
            Press Execute Scan to populate the transaction network
          </div>
        </div>
      )}
    </div>
  );
};

export default GraphView;
