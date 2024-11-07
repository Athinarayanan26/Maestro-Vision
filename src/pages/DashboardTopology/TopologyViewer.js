import React, { useEffect, useState, useCallback, useMemo ,useRef} from "react";
import Loader from "../../Components/Common/Loader";
import { useDispatch, useSelector } from "react-redux";
import { getNodesData, getEdgesData } from "../../store/TopologyViewer/action";
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  getBezierPath,
  MarkerType
} from '@xyflow/react';
import ImageNode from './ImageNode';
import { useNavigate } from "react-router-dom";

// Constants
const LAYOUT_CONFIG = {
  VERTICAL_SPACING: 200,
  HORIZONTAL_SPACING: 200,
  GROUP_SPACING: 400,
  NODE_WIDTH: 172,
  NODE_HEIGHT: 170
};

const STYLES = {
  nodePopup: {
    maxWidth: '400px',
    minWidth: '100px',
    padding: '20px',
    background: 'white',
    border: 'none',
    borderRadius: '8px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
    zIndex: 10,
    fontFamily: 'Arial, sans-serif',
  },
  edgePopup: {
    padding: '8px 12px',
    background: 'white',
    border: 'none',
    borderRadius: '4px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    zIndex: 10,
    fontFamily: 'Arial, sans-serif',
  },
  preText: {
    margin: 0,
    whiteSpace: 'pre-wrap',
    wordWrap: 'break-word',
    fontSize: '13px',
    lineHeight: 1.6,
    color: '#666',
    padding: '5px 0',
  }
};

// Edge wrapper component
const EdgeWrapper = ({ id, sourceX, sourceY, targetX, targetY, style = {} }) => {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  });

  return (
    <path
      id={id}
      style={style}
      className="react-flow__edge-path"
      d={edgePath}
    />
  );
};

const calculateLayout = (nodedata, edgedata) => {
  if (!nodedata?.length || !edgedata?.length) return { nodes: [], edges: [] };

  // Build relationship maps
  const relationshipMaps = edgedata.reduce((acc, edge) => {
    const { to, from } = edge;
    if (!acc.childrenMap[to]) acc.childrenMap[to] = new Set();
    acc.childrenMap[to].add(from);
    acc.parentMap[from] = to;
    acc.incomingConnections[to] = (acc.incomingConnections[to] || 0) + 1;
    return acc;
  }, { childrenMap: {}, parentMap: {}, incomingConnections: {} });

  // Find root node
  const rootNodeId = Object.entries(relationshipMaps.incomingConnections)
    .reduce((max, [nodeId, count]) => 
      count > (relationshipMaps.incomingConnections[max] || 0) ? nodeId : max
    , Object.keys(relationshipMaps.incomingConnections)[0]);

  // Calculate positions
  const nodePositions = {};
  const level1Nodes = Array.from(relationshipMaps.childrenMap[rootNodeId] || []);
  const level1Width = (level1Nodes.length - 1) * LAYOUT_CONFIG.HORIZONTAL_SPACING;

  // Position level 1 nodes
  level1Nodes.forEach((nodeId, index) => {
    nodePositions[nodeId] = {
      x: -level1Width/2 + (index * LAYOUT_CONFIG.HORIZONTAL_SPACING),
      y: LAYOUT_CONFIG.VERTICAL_SPACING
    };
  });

  // Position level 2 nodes
  level1Nodes.forEach((parentId, parentIndex) => {
    const children = Array.from(relationshipMaps.childrenMap[parentId] || []);
    const childrenWidth = (children.length - 1) * LAYOUT_CONFIG.HORIZONTAL_SPACING;
    
    children.forEach((childId, childIndex) => {
      nodePositions[childId] = {
        x: nodePositions[parentId].x - childrenWidth/2 + (childIndex * LAYOUT_CONFIG.HORIZONTAL_SPACING),
        y: LAYOUT_CONFIG.VERTICAL_SPACING * 2
      };
    });

    // Add group spacing for subsequent groups
    if (parentIndex > 0) {
      const groupOffset = parentIndex * LAYOUT_CONFIG.GROUP_SPACING;
      children.forEach(childId => {
        if (nodePositions[childId]) {
          nodePositions[childId].x += groupOffset;
        }
      });
      if (nodePositions[parentId]) {
        nodePositions[parentId].x += groupOffset;
      }
    }
  });

  // Position root node
  const positions = Object.values(nodePositions);
  const minX = Math.min(...positions.map(pos => pos.x));
  const maxX = Math.max(...positions.map(pos => pos.x));
  nodePositions[rootNodeId] = { x: (minX + maxX) / 2, y: 0 };

  return {
    nodes: nodedata.map(node => ({
      id: node.id,
      data: { ...node },
      type: "imageNode",
      position: nodePositions[node.id] || { x: 0, y: 0 },
      sourcePosition: 'bottom',
      targetPosition: 'top'
    })),
    edges: edgedata.map(edge => ({
      id: edge.id,
      source: edge.from,
      target: edge.to,
      type: 'straight',
      data: edge,
      style: { stroke: '#000', strokeWidth: 1 },
      markerEnd: { type: MarkerType.ArrowClosed, width: 20, height: 20 }
    }))
  };
};

const TopologyViewer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [popup, setPopup] = useState({ visible: false, content: '', position: { x: 0, y: 0 } });
  const [edgePopup, setEdgePopup] = useState({ visible: false, content: '', position: { x: 0, y: 0 } });
  const [hoveredElement, setHoveredElement] = useState(null);
  const hoverTimeoutRef = useRef(null);
  const popupRef = useRef(null);
  const nodeRef = useRef(null);
  useEffect(() => {
    dispatch(getNodesData());
    dispatch(getEdgesData());
  }, [dispatch]);


 
  const nodedata = useSelector((state) => state.TopologyViewerData?.getNodesData);
  // const edgedata = useSelector((state) => state.TopologyViewerData?.getEdgesData);
const edgedata =useMemo(() => [

  {

      "id": "2661254",

      "from": "nodes/10.200.10.185",

      "to": "nodes/1",

      "_from": "10.200.10.185",

      "_to": "1",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2661255",

      "from": "nodes/10.200.10.185",

      "to": "nodes/1",

      "_from": "10.200.10.185",

      "_to": "1",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2660552",

      "from": "nodes/10.200.10.185",

      "to": "nodes/1",

      "_from": "10.200.10.185",

      "_to": "1",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2660549",

      "from": "nodes/10.200.10.185",

      "to": "nodes/10.200.10.234",

      "_from": "10.200.10.185",

      "_to": "10.200.10.234",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2660550",

      "from": "nodes/10.200.10.185",

      "to": "nodes/1",

      "_from": "10.200.10.185",

      "_to": "1",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2660551",

      "from": "nodes/10.200.10.185",

      "to": "nodes/10.200.10.118",

      "_from": "10.200.10.185",

      "_to": "10.200.10.118",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2667919",

      "from": "nodes/10.200.10.185",

      "to": "nodes/10.200.10.130",

      "_from": "10.200.10.185",

      "_to": "10.200.10.130",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2660553",

      "from": "nodes/10.200.10.185",

      "to": "nodes/1",

      "_from": "10.200.10.185",

      "_to": "1",

      "fromLinkName": "Ethernet88",

      "toLinkName": "Ethernet89",

      "arrows": "to",

      "title": "Ethernet88 | Ethernet89",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2660554",

      "from": "nodes/10.200.10.185",

      "to": "nodes/1",

      "_from": "10.200.10.185",

      "_to": "1",

      "fromLinkName": "Ethernet8",

      "toLinkName": "Ethernet33",

      "arrows": "to",

      "title": "Ethernet8 | Ethernet33",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2660555",

      "from": "nodes/10.200.10.185",

      "to": "nodes/1",

      "_from": "10.200.10.185",

      "_to": "1",

      "fromLinkName": "Ethernet24",

      "toLinkName": "Ethernet65",

      "arrows": "to",

      "title": "Ethernet24 | Ethernet65",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2667920",

      "from": "nodes/10.200.10.185",

      "to": "nodes/10.200.10.130",

      "_from": "10.200.10.185",

      "_to": "10.200.10.130",

      "fromLinkName": "Ethernet72",

      "toLinkName": "Ethernet76",

      "arrows": "to",

      "title": "Ethernet72 | Ethernet76",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2660473",

      "from": "nodes/10.200.10.117",

      "to": "nodes/10.200.10.234",

      "_from": "10.200.10.117",

      "_to": "10.200.10.234",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2660474",

      "from": "nodes/10.200.10.117",

      "to": "nodes/1",

      "_from": "10.200.10.117",

      "_to": "1",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": true,

          "type": "curvedCW",

          "roundness": "0.25"

      }

  },

  {

      "id": "2660475",

      "from": "nodes/10.200.10.117",

      "to": "nodes/10.200.10.118",

      "_from": "10.200.10.117",

      "_to": "10.200.10.118",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2668165",

      "from": "nodes/10.200.10.117",

      "to": "nodes/10.200.10.130",

      "_from": "10.200.10.117",

      "_to": "10.200.10.130",

      "fromLinkName": "eth0",

      "toLinkName": "eth0",

      "arrows": "to",

      "title": "eth0 | eth0",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  },

  {

      "id": "2660479",

      "from": "nodes/10.200.10.117",

      "to": "nodes/1",

      "_from": "10.200.10.117",

      "_to": "1",

      "fromLinkName": "Ethernet33",

      "toLinkName": "Ethernet8",

      "arrows": "to",

      "title": "Ethernet33 | Ethernet8",

      "smooth": {

          "enabled": true,

          "type": "curvedCW",

          "roundness": "0.27"

      }

  },

  {

      "id": "2660480",

      "from": "nodes/10.200.10.117",

      "to": "nodes/1",

      "_from": "10.200.10.117",

      "_to": "1",

      "fromLinkName": "Ethernet65",

      "toLinkName": "Ethernet24",

      "arrows": "to",

      "title": "Ethernet65 | Ethernet24",

      "smooth": {

          "enabled": true,

          "type": "curvedCW",

          "roundness": "0.28"

      }

  },

  {

      "id": "2660481",

      "from": "nodes/10.200.10.117",

      "to": "nodes/1",

      "_from": "10.200.10.117",

      "_to": "1",

      "fromLinkName": "Ethernet89",

      "toLinkName": "Ethernet88",

      "arrows": "to",

      "title": "Ethernet89 | Ethernet88",

      "smooth": {

          "enabled": false,

          "type": null,

          "roundness": null

      }

  }

],[])

const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(() => 
  calculateLayout(nodedata, edgedata),
  [nodedata, edgedata]
);
  const hoverStateRef = useRef({
    isHovering: false,
    currentNode: null,
    timeoutId: null
  });
// Simplified node handlers
const handleNodeMouseEnter = useCallback((event, node) => {
  const { clientX, clientY } = event;
  setPopup({
    visible: true,
    content: node.data.title,
    position: { x: clientX + 5, y: clientY + 5 },
  });
}, []);

const handleNodeMouseLeave = useCallback(() => {
  setPopup({ 
    visible: false, 
    content: '', 
    position: { x: 0, y: 0 } 
  });
}, []);

// Simplified edge handlers
const handleEdgeMouseEnter = useCallback((event, edge) => {
  const { clientX, clientY } = event;
  setPopup({
    visible: true,
    content: `From: ${edge.data.fromLinkName}\nTo: ${edge.data.toLinkName}`,
    position: { x: clientX + 5, y: clientY + 5 },
  });
}, []);

const handleEdgeMouseLeave = useCallback(() => {
  setPopup({ 
    visible: false, 
    content: '', 
    position: { x: 0, y: 0 } 
  });
}, []);
  // Cleanup effect
  useEffect(() => {
    return () => {
      if (hoverStateRef.current.timeoutId) {
        clearTimeout(hoverStateRef.current.timeoutId);
      }
    };
  }, []);

const handleNodeClick = useCallback((event, node) => {
  event.preventDefault();
  const currid = node.id.replace("nodes/", "");
  navigate(`/device/${currid}/sonic`);
}, [navigate]);

const nodeTypes = useMemo(() => ({ imageNode: ImageNode }), []);
const edgeTypes = useMemo(() => ({ custom: EdgeWrapper }), []);

if (!nodedata || !edgedata) return <Loader />;

return (
  <div style={{ height: '90vh', position: 'relative' }}>
    <ReactFlow
            style={{ cursor: 'default' }}

      nodes={nodedata?.map(node => ({
          id: node.id,
          data: {
            image: node.image,
            title: node.title,
            label: node.title?.match(/Vendor:\s*(.+)/) ? 
              node.title.match(/Vendor:\s*(.+)/)[1].trim() : 
              node.label,
          },
          type: "imageNode",
          // Use the calculated position from layoutedNodes
          position: layoutedNodes.find(n => n.id === node.id)?.position || { x: 0, y: 0 },
          sourcePosition: 'bottom',
          targetPosition: 'top'
        }))}
        edges={edgedata?.map(edge => ({
          id: edge.id,
          source: edge.from,
          target: edge.to,
          data: {
            fromLinkName: edge.fromLinkName,
            toLinkName: edge.toLinkName
          },
          type: 'straight',
          style: { stroke: '#000', strokeWidth: 1 },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 20,
            height: 20
          }
        }))}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      onNodeMouseEnter={handleNodeMouseEnter}
      onNodeMouseLeave={handleNodeMouseLeave}
      onEdgeMouseEnter={handleEdgeMouseEnter}
      onEdgeMouseLeave={handleEdgeMouseLeave}
      onNodeClick={handleNodeClick}
      fitView
      defaultEdgeOptions={{
        type: 'straight',
        animated: false,
        style: { stroke: '#000', strokeWidth: 1 }
      }}
    >
      <Controls style={{ marginLeft: '20px' }} />
      <Background />
    </ReactFlow>

   {popup.visible && (
        <div style={{
          position: 'absolute',
          top: popup.position.y - 150,
          left: popup.position.x - 10,
          maxWidth: '400px',
          minWidth: '100px',
          padding: '20px',
          background: 'white',
          border: 'none',
          borderRadius: '8px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
          zIndex: 10,
          fontFamily: 'Arial, sans-serif',
        }}>
          <pre style={{
            margin: 0,
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            fontSize: '13px',
            lineHeight: 1.6,
            color: '#666',
            padding: '5px 0',
          }}>
            {popup.content || "No data found"}
          </pre>
        </div>
      )}
  </div>
);
};

export default TopologyViewer;

