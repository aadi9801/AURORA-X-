import React, { useEffect, useState, useRef, useCallback } from 'react';
import { KnowledgeGraph as GraphType, EntityNode } from '../types';
import { Share2, MapPin, User, FileText, Car, Zap, Filter, Sliders, Check, Crosshair, Move, Shield } from 'lucide-react';

interface KnowledgeGraphProps {
  graph: GraphType;
}

// Extended node type for simulation
interface SimNode extends EntityNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  isDragging?: boolean;
}

const KnowledgeGraph: React.FC<KnowledgeGraphProps> = ({ graph }) => {
  // --- STATE ---
  const [nodes, setNodes] = useState<SimNode[]>([]);
  const [edges, setEdges] = useState<{source: string, target: string}[]>([]);
  const [hoveredNode, setHoveredNode] = useState<SimNode | null>(null);
  
  // Dimensions
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  // Filters
  const [filterTypes, setFilterTypes] = useState<string[]>(['Person', 'Location', 'Evidence', 'Event', 'Vehicle']);
  const [minRisk, setMinRisk] = useState<number>(0);
  const [showFilters, setShowFilters] = useState(false);

  // Simulation Refs (Mutable values for loop)
  const nodesRef = useRef<SimNode[]>([]);
  const edgesRef = useRef<{source: string, target: string}[]>([]);
  const requestIdRef = useRef<number | null>(null);
  const draggingNodeRef = useRef<SimNode | null>(null);
  const isStableRef = useRef(false);

  // --- PHYSICS CONSTANTS ---
  const CONFIG = {
    REPULSION: 1200,       // Pushes nodes apart strongly
    STIFFNESS: 0.03,      // Spring strength
    LENGTH: 150,          // Desired edge length
    DAMPING: 0.75,        // High friction to stop buffering quickly
    CENTER_GRAVITY: 0.03, // Pull to center
    COLLISION_RADIUS: 40, // Collision avoidance radius
    BORDER_PADDING: 40    // Keep away from edges
  };

  // --- RESIZE HANDLER ---
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setDimensions({ width, height });
        // Wake up simulation on resize
        isStableRef.current = false;
      }
    };
    
    // Initial size
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // --- INITIALIZATION & FILTERING ---
  useEffect(() => {
    if (!graph.nodes) return;

    // 1. Filter Nodes
    const activeNodes = graph.nodes.filter(n => 
      filterTypes.includes(n.type) && n.riskLevel >= minRisk
    );
    const activeNodeIds = new Set(activeNodes.map(n => n.id));

    // 2. Filter Edges
    const activeEdges = graph.edges.filter(e => 
      activeNodeIds.has(e.source) && activeNodeIds.has(e.target)
    );

    // 3. Merge with existing positions to prevent jitter
    const newSimNodes: SimNode[] = activeNodes.map((n, i) => {
      const existing = nodesRef.current.find(en => en.id === n.id);
      if (existing) {
        return { ...n, x: existing.x, y: existing.y, vx: existing.vx, vy: existing.vy };
      }
      // Spiral spawn for new nodes
      const angle = i * 0.5;
      const radius = 50 + (i * 15);
      const centerX = dimensions.width / 2;
      const centerY = dimensions.height / 2;
      return {
        ...n,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        vx: 0,
        vy: 0
      };
    });

    // Update Refs
    nodesRef.current = newSimNodes;
    edgesRef.current = activeEdges;
    
    // Wake up simulation
    isStableRef.current = false;
    
    // Update State for render
    setNodes([...nodesRef.current]);
    setEdges(activeEdges);

  }, [graph, filterTypes, minRisk, dimensions.width, dimensions.height]);

  // --- PHYSICS ENGINE LOOP ---
  const runSimulation = useCallback(() => {
    if (isStableRef.current && !draggingNodeRef.current) {
      requestIdRef.current = requestAnimationFrame(runSimulation);
      return;
    }

    const currentNodes = nodesRef.current;
    const currentEdges = edgesRef.current;
    const { width, height } = dimensions;
    let totalEnergy = 0;

    // 1. Repulsion & Collision (O(N^2))
    for (let i = 0; i < currentNodes.length; i++) {
      const nodeA = currentNodes[i];
      for (let j = i + 1; j < currentNodes.length; j++) {
        const nodeB = currentNodes[j];
        let dx = nodeA.x - nodeB.x;
        let dy = nodeA.y - nodeB.y;
        let distSq = dx * dx + dy * dy;
        
        if (distSq === 0) { dx = 0.5; dy = 0.5; distSq = 0.5; }

        const dist = Math.sqrt(distSq);
        
        // Repulsion
        const force = CONFIG.REPULSION / distSq;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;

        if (!nodeA.isDragging) { nodeA.vx += fx; nodeA.vy += fy; }
        if (!nodeB.isDragging) { nodeB.vx -= fx; nodeB.vy -= fy; }

        // Hard Collision Detection
        const minDist = CONFIG.COLLISION_RADIUS;
        if (dist < minDist) {
           const overlap = minDist - dist;
           const ox = (dx / dist) * overlap * 0.5;
           const oy = (dy / dist) * overlap * 0.5;
           
           if (!nodeA.isDragging) { nodeA.x += ox; nodeA.y += oy; }
           if (!nodeB.isDragging) { nodeB.x -= ox; nodeB.y -= oy; }
        }
      }
    }

    // 2. Attraction (Springs)
    currentEdges.forEach(edge => {
      const source = currentNodes.find(n => n.id === edge.source);
      const target = currentNodes.find(n => n.id === edge.target);
      if (!source || !target) return;

      let dx = target.x - source.x;
      let dy = target.y - source.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist === 0) return;

      const force = (dist - CONFIG.LENGTH) * CONFIG.STIFFNESS;
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;

      if (!source.isDragging) { source.vx += fx; source.vy += fy; }
      if (!target.isDragging) { target.vx -= fx; target.vy -= fy; }
    });

    // 3. Gravity, Friction, and Boundary Constraints
    const centerX = width / 2;
    const centerY = height / 2;

    currentNodes.forEach(node => {
      if (node.isDragging) return;

      // Gravity
      node.vx += (centerX - node.x) * CONFIG.CENTER_GRAVITY;
      node.vy += (centerY - node.y) * CONFIG.CENTER_GRAVITY;

      // Friction
      node.vx *= CONFIG.DAMPING;
      node.vy *= CONFIG.DAMPING;

      // Position Update
      node.x += node.vx;
      node.y += node.vy;

      // Hard Boundary Clamping (Keeps nodes visible)
      node.x = Math.max(CONFIG.BORDER_PADDING, Math.min(width - CONFIG.BORDER_PADDING, node.x));
      node.y = Math.max(CONFIG.BORDER_PADDING, Math.min(height - CONFIG.BORDER_PADDING, node.y));

      totalEnergy += Math.abs(node.vx) + Math.abs(node.vy);
    });

    // 4. Update React State
    setNodes([...currentNodes]);

    // 5. Sleep check
    if (totalEnergy < 0.1 && !draggingNodeRef.current) {
      isStableRef.current = true;
    }

    requestIdRef.current = requestAnimationFrame(runSimulation);
  }, [dimensions]);

  useEffect(() => {
    requestIdRef.current = requestAnimationFrame(runSimulation);
    return () => {
      if (requestIdRef.current) cancelAnimationFrame(requestIdRef.current);
    };
  }, [runSimulation]);

  // --- INTERACTION HANDLERS ---
  const handleMouseDown = (e: React.MouseEvent, node: SimNode) => {
    e.stopPropagation(); 
    draggingNodeRef.current = node;
    node.isDragging = true;
    isStableRef.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingNodeRef.current && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      draggingNodeRef.current.x = Math.max(CONFIG.BORDER_PADDING, Math.min(dimensions.width - CONFIG.BORDER_PADDING, e.clientX - rect.left));
      draggingNodeRef.current.y = Math.max(CONFIG.BORDER_PADDING, Math.min(dimensions.height - CONFIG.BORDER_PADDING, e.clientY - rect.top));
      draggingNodeRef.current.vx = 0;
      draggingNodeRef.current.vy = 0;
      isStableRef.current = false; 
    }
  };

  const handleMouseUp = () => {
    if (draggingNodeRef.current) {
      draggingNodeRef.current.isDragging = false;
      draggingNodeRef.current = null;
    }
  };

  const toggleType = (type: string) => {
    setFilterTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'Person': return <User className="w-4 h-4" />;
      case 'Location': return <MapPin className="w-4 h-4" />;
      case 'Vehicle': return <Car className="w-4 h-4" />;
      case 'Evidence': return <FileText className="w-4 h-4" />;
      default: return <Zap className="w-4 h-4" />;
    }
  };

  const getNodeColor = (risk: number) => {
    if (risk > 75) return 'fill-red-600 stroke-red-400';
    if (risk > 40) return 'fill-amber-600 stroke-amber-400';
    return 'fill-indigo-600 stroke-indigo-400';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg h-full flex flex-col relative group">
      {/* Header */}
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-2 text-indigo-400">
          <Share2 className="w-4 h-4" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest">16. Intelligence Knowledge Graph</h3>
        </div>
        <div className="flex items-center gap-4">
            <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`text-[10px] flex items-center gap-1 font-mono uppercase px-2 py-1 rounded transition-colors ${showFilters ? 'bg-indigo-900 text-white' : 'text-slate-500 hover:text-indigo-400'}`}
            >
                <Filter className="w-3 h-3" /> Filters
            </button>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono hidden sm:flex">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500"></span> Entity</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> High Risk</span>
            </div>
        </div>
      </div>
      
      {/* Filter Panel */}
      {showFilters && (
          <div className="bg-slate-900/95 border-b border-slate-800 p-3 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in absolute top-[53px] left-0 w-full z-20 backdrop-blur-sm shadow-xl">
              <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block mb-2">Entity Type Visibility</label>
                  <div className="flex flex-wrap gap-2">
                      {['Person', 'Location', 'Evidence', 'Vehicle', 'Event'].map(type => (
                          <button
                              key={type}
                              onClick={() => toggleType(type)}
                              className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded border transition-all ${
                                  filterTypes.includes(type) 
                                  ? 'bg-indigo-600 border-indigo-500 text-white' 
                                  : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-600'
                              }`}
                          >
                              {filterTypes.includes(type) && <Check className="w-3 h-3" />}
                              {type}
                          </button>
                      ))}
                  </div>
              </div>
              <div>
                   <label className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block mb-2 flex items-center gap-2">
                        <Sliders className="w-3 h-3" /> Min Risk Score: {minRisk}
                   </label>
                   <div className="flex items-center gap-3">
                       <span className="text-[10px] text-slate-500">0</span>
                       <input 
                          type="range" 
                          min="0" 
                          max="90" 
                          step="10" 
                          value={minRisk} 
                          onChange={(e) => setMinRisk(parseInt(e.target.value))}
                          className="flex-grow h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                       />
                       <span className="text-[10px] text-slate-500">100</span>
                   </div>
              </div>
          </div>
      )}

      {/* Visualization Area */}
      <div 
        className="flex-grow bg-slate-950 relative overflow-hidden select-none cursor-move" 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Tactical Grid Background */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[linear-gradient(rgba(79,70,229,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,0.2)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        {/* Scanner Line Effect */}
        <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.5)] animate-scan-line z-0 pointer-events-none"></div>

        {nodes.length > 0 ? (
          <svg width="100%" height="100%" className="absolute inset-0 z-10">
            <defs>
                <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="24" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#475569" />
                </marker>
            </defs>

            {/* Edges */}
            {edges.map((edge, i) => {
                const source = nodes.find(n => n.id === edge.source);
                const target = nodes.find(n => n.id === edge.target);
                if (!source || !target) return null;

                return (
                    <line 
                        key={i}
                        x1={source.x} y1={source.y} 
                        x2={target.x} y2={target.y} 
                        stroke="#334155" 
                        strokeWidth="1.5"
                        markerEnd="url(#arrowhead)"
                        className="opacity-60"
                    />
                );
            })}

            {/* Nodes */}
            {nodes.map((node, i) => (
                <g 
                    key={node.id} 
                    transform={`translate(${node.x},${node.y})`}
                    onMouseDown={(e) => handleMouseDown(e, node)}
                    onMouseEnter={() => setHoveredNode(node)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className="cursor-pointer transition-opacity duration-200"
                    style={{ opacity: draggingNodeRef.current && draggingNodeRef.current.id !== node.id ? 0.6 : 1 }}
                >
                    {/* Interaction Hit Area */}
                    <circle r="30" fill="transparent" />
                    
                    {/* Core Node */}
                    <circle r="18" className={`${getNodeColor(node.riskLevel)} stroke-2 transition-all duration-300`} />
                    
                    {/* Icon */}
                    <foreignObject x="-10" y="-10" width="20" height="20" className="pointer-events-none">
                        <div className="w-full h-full flex items-center justify-center text-white">
                            {getNodeIcon(node.type)}
                        </div>
                    </foreignObject>

                    {/* High Risk Pulse */}
                    {node.riskLevel > 80 && (
                        <circle r="22" className="fill-transparent stroke-red-500/50 stroke-1 animate-ping pointer-events-none" />
                    )}

                    {/* Drag Handle Indicator */}
                    <circle r="22" className="fill-transparent stroke-indigo-400 stroke-1 opacity-0 hover:opacity-50 transition-opacity pointer-events-none" style={{ strokeDasharray: "4 2" }} />
                </g>
            ))}
          </svg>
        ) : (
             <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600 z-10">
                 <Shield className="w-16 h-16 mb-4 opacity-20 text-indigo-500" />
                 <p className="text-sm font-mono uppercase text-indigo-900/50 font-bold tracking-widest">Awaiting Data Ingestion</p>
                 <p className="text-[10px] text-slate-700 mt-2">No active intelligence nodes found in current sector.</p>
             </div>
        )}

        {/* Hover Tooltip (HTML Overlay) */}
        {hoveredNode && !draggingNodeRef.current && (
            <div 
                className="absolute pointer-events-none bg-slate-900/95 backdrop-blur border border-indigo-500/30 p-3 rounded-lg shadow-2xl z-30 min-w-[200px]"
                style={{ 
                    top: Math.min(hoveredNode.y - 80, dimensions.height - 120), 
                    left: Math.min(hoveredNode.x - 100, dimensions.width - 220) 
                }}
            >
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-indigo-900/30">
                    <span className="text-[10px] font-bold uppercase text-indigo-400 flex items-center gap-1">
                        <Crosshair className="w-3 h-3" /> {hoveredNode.type}
                    </span>
                    <span className="text-[9px] font-mono text-slate-500">ID: {hoveredNode.id.substring(0,6)}</span>
                </div>
                
                <h4 className="text-sm font-bold text-white mb-2">{hoveredNode.label}</h4>
                
                <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-slate-400 uppercase">
                        <span>Threat Level</span>
                        <span className={hoveredNode.riskLevel > 50 ? 'text-red-400' : 'text-emerald-400'}>{hoveredNode.riskLevel}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                            className={`h-full ${hoveredNode.riskLevel > 75 ? 'bg-red-500' : hoveredNode.riskLevel > 40 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                            style={{width: `${hoveredNode.riskLevel}%`}}
                        ></div>
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* Drag Hint */}
      <div className="absolute bottom-2 right-2 z-10 text-[9px] text-slate-600 font-mono flex items-center gap-1 opacity-50">
        <Move className="w-3 h-3" /> DRAG NODES TO REARRANGE
      </div>
    </div>
  );
};

export default KnowledgeGraph;