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


const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 172;
const nodeHeight = 170;

const getLayoutedElements = (nodes, edges, direction = 'TB') => {
  const isHorizontal = direction === 'LR';
  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes?.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    };
  });

  // Find unconnected nodes
  const connectedNodeIds = new Set(edges.flatMap(e => [e.source, e.target]));
  const unconnectedNodes = layoutedNodes.filter(node => !connectedNodeIds.has(node.id));

  // Position unconnected nodes at the bottom
  const maxY = Math.max(...layoutedNodes.map(n => n.position.y));
  unconnectedNodes.forEach((node, index) => {
    node.position = {
      x: index * (nodeWidth + 50),
      y: maxY + 100
    };
  });

  return { nodes: layoutedNodes, edges };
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

  useEffect(() => {
    dispatch(getNodesData());
    dispatch(getEdgesData());
  }, [dispatch]);

  const nodedata = useSelector((state) => state.TopologyViewerData?.getNodesData);
  const edgedata = useSelector((state) => state.TopologyViewerData?.getEdgesData);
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

  const memoizedEdges = useMemo(() => {
    if (!edgedata) return [];
    return ((!isString(edgedata)) ? edgedata : []).map(edge => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      title: edge.title,
      // arrowHeadType: 'arrowclosed',
      animated: false,
      type: edge.source === edge.target ? 'selfConnecting' : 'default',
      markerEnd: {
        type: MarkerType.ArrowClosed,
        width: 10,
        height: 20,
        color: '#000000',
      },
    }));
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
      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(memoizedNodes, memoizedEdges);
      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
    }
  }, [memoizedNodes, memoizedEdges]);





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

  const handleNodeClick = (event, node) => {
    const id = node.id;
    const currid = id.replace("nodes/", "");
    const newUrl = `/device/${currid}/sonic`; // Adjust this URL as needed
    window.location.href = newUrl; // Redirect to the new URL
  };

  return (
    <div style={{ height: '90vh', position: 'relative' }}>
      <ReactFlow
        nodes={transformData(nodedata)}
        edges={convertedConnections} // edges
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={{ ...edgeTypes, selfConnecting: selfConnectingEdge }}
        onNodeMouseEnter={handleNodeMouseEnter}
        onNodeMouseLeave={handleNodeMouseLeave}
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