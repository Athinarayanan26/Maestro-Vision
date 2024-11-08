import React, { useEffect, useState, useCallback, useMemo } from "react";
import Loader from "../../Components/Common/Loader";
import { useDispatch, useSelector } from "react-redux";
import { getNodesData, getEdgesData } from "../../store/TopologyViewer/action";
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  getBezierPath,
  MarkerType
} from '@xyflow/react';
import dagre from 'dagre';
import ImageNode from './ImageNode';
import Router from '../../assets/images/Router_icon.png'
import { useNavigate } from "react-router-dom";
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';


const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 172;
const nodeHeight = 170;

const getLayoutedElements = (nodes, edges,direction) => {
  console.log("getLayoutedElements called");
  console.log("Nodes before layout:", nodes);
  console.log("Edges before layout:", edges);

  // Set the graph direction to 'TB' for top-to-bottom layout
const getLayoutedElements = (nodes, edges,direction) => {
  console.log("getLayoutedElements called");
  console.log("Nodes before layout:", nodes);
  console.log("Edges before layout:", edges);

  // Set the graph direction to 'TB' for top-to-bottom layout
  dagreGraph.setGraph({ rankdir: direction });

  // Set node dimensions in the graph
  // Set node dimensions in the graph
  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  // Filter out edges where either the source or target node does not exist
  const validEdges = edges.filter(edge => 
    nodes.some(node => node.id === edge.source) && 
    nodes.some(node => node.id === edge.target)
  );

  // Set edge connections in the graph
  validEdges.forEach((edge) => {
  // Filter out edges where either the source or target node does not exist
  const validEdges = edges.filter(edge => 
    nodes.some(node => node.id === edge.source) && 
    nodes.some(node => node.id === edge.target)
  );

  // Set edge connections in the graph
  validEdges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  // Apply the layout
  // Apply the layout
  dagre.layout(dagreGraph);

  // Map the nodes to their new positions calculated by Dagre
  const layoutedNodes = nodes.map((node) => {
  // Map the nodes to their new positions calculated by Dagre
  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      position: {
        x: nodeWithPosition.x - nodeWidth / 2, // Center the node
        y: nodeWithPosition.y - nodeHeight / 2, // Center the node
        x: nodeWithPosition.x - nodeWidth / 2, // Center the node
        y: nodeWithPosition.y - nodeHeight / 2, // Center the node
      },
    };
  });

  console.log("Nodes after layout:", layoutedNodes);
  console.log("Nodes after layout:", layoutedNodes);

  return { nodes: layoutedNodes, edges: validEdges };
  return { nodes: layoutedNodes, edges: validEdges };
};

const nodeTypes = {
  imageNode: ImageNode,
};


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



const TopologyViewer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [popup, setPopup] = useState({ visible: false, content: '', position: { x: 0, y: 0 } });
  const [direction, setDirection] = useState('BT'); // Default direction

  useEffect(() => {
    dispatch(getNodesData());
    dispatch(getEdgesData());
  }, [dispatch]);

  const nodedata= useSelector((state) => state.TopologyViewerData?.getNodesData);

  const edgedata = useSelector((state) => state.TopologyViewerData?.getEdgesData);
  const edgedata23 = useMemo(() => [
    {
      "id": "2661001",
      "from": "nodes/10.200.10.200",
      "to": "nodes/10.200.10.185",
      "_from": "10.200.10.200",
      "_to": "10.200.10.185",
      "fromLinkName": "eth1",
      "toLinkName": "eth1",
      "arrows": "to",
      "title": "eth1 | eth1",
      "smooth": {
        "enabled": false,
        "type": null,
        "roundness": null
      }
    },
    {
      "id": "2661002",
      "from": "nodes/10.200.10.210",
      "to": "nodes/10.200.10.130",
      "_from": "10.200.10.210",
      "_to": "10.200.10.130",
      "fromLinkName": "eth2",
      "toLinkName": "eth2",
      "arrows": "to",
      "title": "eth2 | eth2",
      "smooth": {
        "enabled": true,
        "type": "curvedCCW",
        "roundness": "0.3"
      }
    },
    {
      "id": "2661003",
      "from": "nodes/10.200.10.210",
      "to": "nodes/10.200.10.117",
      "_from": "10.200.10.210",
      "_to": "10.200.10.117",
      "fromLinkName": "eth3",
      "toLinkName": "eth3",
      "arrows": "to",
      "title": "eth3 | eth3",
      "smooth": {
        "enabled": false,
        "type": null,
        "roundness": null
      }
    },

    {

        "id": "2661254",

        "to": "nodes/10.200.10.185",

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

   

],[])
 

  console.log(nodedata)
  function checkValue(value) {
    if (Array.isArray(value)) {
        console.log("It's an array.");
    } else if (value !== null && typeof value === 'object') {
        console.log("It's an object.");
    } else {
        console.log("It's neither an object nor an array.");
    }
}

checkValue(edgedata)

console.log(typeof edgedata)
console.log( edgedata)

  const transformData = (nodes) => {
    const triangleHeight = 100; // Height between each row
    const triangleWidth = 80;    // Width between nodes

    return nodes?.map((node, index) => {
      const row = Math.floor((Math.sqrt(1 + 8 * index) - 1) / 2);
      const indexInRow = index - (row * (row + 1)) / 2;

      return {
        id: node.id,
        data: {
          image: node.image,
          title: node.title,
          label: node.title?.match(/Vendor:\s*(.+)/) ? node.title.match(/Vendor:\s*(.+)/)[1].trim() : node.label,
        },
        type: "imageNode",
        position: {
          x: indexInRow * triangleWidth - (row * triangleWidth) / 2,
          y: row * triangleHeight,
        },
        measured: {
          width: 80,
          height: 50
        }
      };
    });
  };
function isString(value) {
  return typeof value === 'string';
}
  const convertedConnections =((!isString(edgedata)) ? edgedata : []).map(connection => ({
    id: connection.id,
    source: connection.from,
    target: connection.to,
    arrowHeadType: "arrowclosed",
    animated: false,
  }));



  const memoizedNodes = useMemo(() => {
    if (!nodedata) return [];
    return (!isString(nodedata)) ? nodedata : [].map((node) => ({
      id: node.id,
      data: {
        image: Router,
        label: node.data?.label,
        title: node.data?.title,
      },
      type: 'imageNode',
    }));
  }, [nodedata]);
  const valuesArray = Object.values(edgedata);

  const memoizedEdges = useMemo(() => {
    if (!edgedata) return [];
    return ((!isString(edgedata)) ? edgedata : []).map(edge => ({
      id: edge.id,
      source: edge.from,
      target: edge.to,
      title: edge.title,
      type:'straight',
      data: {
        fromLinkName: edge.fromLinkName,
        toLinkName: edge.toLinkName,
      },
      animated: false,
      markerEnd: {
        type: MarkerType.ArrowClosed,
        width: 10,
        height: 20,
        color: '#000000',
      },
    })) || [];
  }, [edgedata]);



  const selfConnectingEdge = useCallback(
    ({ source, target, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, style = {} }) => {
      const xOffset = 50;
      const centerY = (sourceY + targetY) / 2;
      const centerX = sourceX + xOffset;

      const path = `M ${sourceX} ${sourceY} C ${centerX} ${sourceY} ${centerX} ${targetY} ${targetX} ${targetY}`;

      return (
        <>
          <path
            className="react-flow__edge-path"
            d={path}
            style={style}
          />
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="11"
            refY="5"
            markerWidth="2"
            markerHeight="3"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#000000" />
          </marker>
          <path
            d={path}
            style={{
              ...style,
              fill: 'none',
              strokeWidth: 4,
            }}
            markerEnd="url(#arrow)"
          />
        </>
      );
    },
    []
  );

  const edgeTypes = useMemo(() => ({
    custom: EdgeWrapper,
    selfConnecting: selfConnectingEdge
  }), [selfConnectingEdge]);




  // Use another useEffect to update the layout when memoized data changes
  useEffect(() => {
    if (memoizedNodes.length > 0 && memoizedEdges.length > 0) {
      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(memoizedNodes, memoizedEdges, direction);
      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
    }
  }, [memoizedNodes, memoizedEdges, direction]);





  const handleNodeMouseEnter = (event, node) => {
    const { clientX, clientY } = event;
    
    setPopup({
      visible: true,
      content: node.data.title,
      position: { x: clientX + 5, y: clientY + 5 },
    });
  };

  const handleNodeMouseLeave = () => {
    setPopup({ visible: false, content: '', position: { x: 0, y: 0 } });
  };

  const handleEdgeMouseEnter = useCallback((event, edge) => {
    const { clientX, clientY } = event;
    const fromLinkName = edge.data?.fromLinkName || "Unknown";
  const toLinkName = edge.data?.toLinkName || "Unknown";
    setPopup({
      visible: true,
      content: `From: ${fromLinkName}\nTo: ${toLinkName}`,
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

  // const handleNodeClick = useCallback((event, node) => {
  //   event.preventDefault();
  //   const currid = node.id.replace("nodes/", "");
  //   navigate(`/device/${currid}/sonic`);
  // }, [navigate]);
  

  const onLayout = useCallback(
    (direction) => {
      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
        nodes,
        edges,
        direction
      );
      setNodes([...layoutedNodes]);
      setEdges([...layoutedEdges]);
    },
    [nodes, edges]
  );

  if (!nodedata || !edgedata) {
    return <Loader />;
  }

  const handleDirectionChange = (event) => {
    setDirection(event.target.value);
  };

  const handleNodeClick = (event, node) => {
    const id = node.id;
    const currid = id.replace("nodes/", "");
    const newUrl = `/device/${currid}/sonic`; // Adjust this URL as needed
    window.location.href = newUrl; // Redirect to the new URL
  };

  return (
    <div style={{ height: '90vh', position: 'relative' }}>
<div style={{ 
  display: 'flex', 
  position: 'absolute',
  right: '0',
  justifyContent: 'flex-end', // Aligns the buttons to the right
  marginTop: '-10px', 
  padding: '8px', 
  backgroundColor: '#fff',
  zIndex: 10,
 
}}>
  <button 
    onClick={() => setDirection('BT')}
    style={{ 
      padding: '4px 8px', 
      backgroundColor: direction === 'BT' ? '#cce5ff' : '#f9f9f9', // Subtle blue for highlight
        color: direction === 'BT' ? '#004085' : '#333', // Darker blue for text
        border: 'none', 
      border: 'none', 
      cursor: 'pointer', 
      transition: 'background-color 0.2s ease-in-out',
      fontWeight: '500',
      outline: 'none',
      borderRadius: '4px'
    }}
  >
    <FaArrowUp size={16} />
  </button>
  <button 
    onClick={() => setDirection('TB')}
    style={{ 
      padding: '4px 8px', 
      backgroundColor: direction === 'TB' ? '#cce5ff' : '#f9f9f9', // Subtle blue for highlight
      color: direction === 'TB' ? '#004085' : '#333', // Darker blue for text
      border: 'none', 
      cursor: 'pointer', 
      transition: 'background-color 0.2s ease-in-out',
      fontWeight: '500',
      outline: 'none',
      borderRadius: '4px'
    }}
  >
     <FaArrowDown size={16} />
  </button>
</div>
      <ReactFlow
        nodes={nodes}
        edges={edges} // edges
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={{ ...edgeTypes, selfConnecting: selfConnectingEdge }}
        onNodeMouseEnter={handleNodeMouseEnter}
        onNodeMouseLeave={handleNodeMouseLeave}
        onEdgeMouseEnter={handleEdgeMouseEnter}
        onEdgeMouseLeave={handleEdgeMouseLeave}
        onNodeClick={handleNodeClick} // Add this line
        fitView
      >

        <Controls
          style={{ marginLeft: '20px' }}
        />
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
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: '0px',
          }}>
          </div>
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