import React, { useState, useCallback } from 'react';
import ReactFlow, {
  addEdge,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const fetchPosts = async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
  return response.data;
};

const Task4_ReactFlow = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [nodeId, setNodeId] = useState(1);
  const [selectedType, setSelectedType] = useState('default');

  const { data: posts } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // Better positioning logic to prevent overlapping
  const getNewNodePosition = () => {
    const gridSize = 250;
    const row = Math.floor((nodeId - 1) / 4);
    const col = (nodeId - 1) % 4;
    
    return {
      x: 50 + (col * gridSize),
      y: 50 + (row * gridSize),
    };
  };

  const addNode = () => {
    const position = getNewNodePosition();
    
    const newNode = {
      id: `node-${nodeId}`,
      type: selectedType,
      position: position,
      data: {
        label: `Node ${nodeId}`,
      },
      style: {
        background: getNodeColor(selectedType),
        color: '#fff',
        border: '2px solid #555',
        borderRadius: '8px',
        padding: '10px',
        fontSize: '14px',
        fontWeight: 'bold',
        minWidth: '150px',
        textAlign: 'center',
      },
    };
    setNodes((nds) => [...nds, newNode]);
    setNodeId(nodeId + 1);
  };

  const addNodeWithApiData = () => {
    if (!posts || posts.length === 0) return;
    
    const randomPost = posts[Math.floor(Math.random() * posts.length)];
    const position = getNewNodePosition();
    
    const newNode = {
      id: `node-${nodeId}`,
      type: 'default',
      position: position,
      data: {
        label: `Post #${randomPost.id}: ${randomPost.title.substring(0, 30)}...`,
      },
      style: {
        background: '#6366f1',
        color: '#fff',
        border: '2px solid #4f46e5',
        borderRadius: '8px',
        padding: '12px',
        fontSize: '12px',
        width: '200px',
      },
    };
    setNodes((nds) => [...nds, newNode]);
    setNodeId(nodeId + 1);
  };

  const clearCanvas = () => {
    setNodes([]);
    setEdges([]);
    setNodeId(1);
  };

  const getNodeColor = (type) => {
    const colors = {
      default: '#6366f1',
      input: '#10b981',
      output: '#ef4444',
    };
    return colors[type] || colors.default;
  };

  return (
    <div className="task-container flow-container">
      <div className="task-header">
        <h2>Task 4: Dynamic React Flow</h2>
        <p>Create and connect nodes dynamically</p>
      </div>

      <div className="flow-controls">
        <div className="control-section">
          <label>Node Type:</label>
          <select
            className="node-type-select"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="input">Input</option>
            <option value="output">Output</option>
          </select>
        </div>

        <div className="button-group">
          <button className="flow-button primary" onClick={addNode}>
            ➕ Add Node
          </button>
          <button className="flow-button secondary" onClick={addNodeWithApiData}>
            📊 Add Node with API Data
          </button>
          <button className="flow-button danger" onClick={clearCanvas}>
            🗑️ Clear Canvas
          </button>
        </div>
      </div>

      <div className="flow-stats">
        <span className="stat-badge">Nodes: {nodes.length}</span>
        <span className="stat-badge">Edges: {edges.length}</span>
      </div>

      <div className="reactflow-wrapper">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          fitViewOptions={{
            padding: 0.2,
            includeHiddenNodes: false,
          }}
          minZoom={0.2}
          maxZoom={4}
          defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        >
          <Background 
            color="#aaa" 
            gap={16} 
            variant="dots"
          />
          <Controls />
          <MiniMap
            style={{
              background: '#f8f9fa',
              border: '1px solid #ddd',
            }}
            nodeColor={(node) => node.style?.background || '#6366f1'}
          />
        </ReactFlow>
      </div>
    </div>
  );
};

export default Task4_ReactFlow;