// import React, { useCallback } from 'react';
// import {
//   ReactFlow,
//   addEdge,
//   ConnectionLineType,
//   Panel,
//   useNodesState,
//   useEdgesState,
// } from '@xyflow/react';
// import dagre from '@dagrejs/dagre';

// import '@xyflow/react/dist/style.css';

// const dagreGraph = new dagre.graphlib.Graph().setDefaultEdgeLabel(() => ({}));
// const position = { x: 0, y: 0 };
// const edgeType = 'smoothstep';
// export const initialNodes = [
//     {
//         "id": "nodes/10.200.10.160",
//         "data": {
//             "image": "/static/media/Router_icon.b76ef61e933afaf38924.png",
//             "title": null,
//             "label": "10.200.10.160"
//         },
//         "type": "imageNode",
// 		position
//     },
//     {
//         "id": "nodes/10.200.10.234",
//         "data": {
//             "image": "/static/media/Router_icon.b76ef61e933afaf38924.png",
//             "title": null,
//             "label": "10.200.10.234"
//         },
//         "type": "imageNode",
// 		position
//     },
//     {
//         "id": "nodes/10.200.10.253",
//         "data": {
//             "image": "/static/media/Router_icon.b76ef61e933afaf38924.png",
//             "title": "Device : 10.200.10.253\nOS : 10.200.10.253\nVendor: Micas\nMAC Address: 74:90:1F:00:31:D4\nModel: x86_64-micas_m2-w6510-48v8c-r0",
//             "label": "10.200.10.253"
//         },
//         "type": "imageNode",        
// 		position
//     },
//     {
//         "id": "nodes/10.200.10.251",
//         "data": {
//             "image": "/static/media/Router_icon.b76ef61e933afaf38924.png",
//             "title": "Device : 10.200.10.251\nOS : 10.200.10.251\nVendor: Edgecore\nMAC Address: 3C:2C:99:67:58:C8\nModel: x86_64-accton_as7712_32x-r0",
//             "label": "10.200.10.251"
//         },
//         "type": "imageNode",
// 		position
//     },
//     {
//         "id": "nodes/10.200.10.195",
//         "data": {
//             "image": "/static/media/Router_icon.b76ef61e933afaf38924.png",
//             "title": "Device : 10.200.10.195\nOS : 10.200.10.195\nVendor: Micas\nMAC Address: 74:90:1F:00:31:D4\nModel: x86_64-micas_m2-w6510-48v8c-r0",
//             "label": "10.200.10.195"
//         },
//         "type": "imageNode",        
// 		position
//     }
// ]
  
//   export const initialEdges = [
//     {
//       "id": "1415440",
//       "source": "nodes/10.200.10.195",
//       "target": "nodes/1",
//       "title": "Ethernet49 | Ethernet88",
//       "arrowHeadType": "arrowclosed",
//       "animated": false
//     },
//     {
//       "id": "1478676",
//       "source": "nodes/10.200.10.251",
//       "target": "nodes/10.200.10.253",
//       "title": "10.200.10.253 | 10.200.10.253",
//       "arrowHeadType": "arrowclosed",
//       "animated": false
//     },
//     {
//       "id": "1494837",
//       "source": "nodes/10.200.10.253",
//       "target": "nodes/10.200.10.253",
//       "title": "Ethernet30 | Ethernet30",
//       "arrowHeadType": "arrowclosed",
//       "animated": false
//     },
//     {
//       "id": "1494838",
//       "source": "nodes/10.200.10.253",
//       "target": "nodes/1",
//       "title": "Ethernet49 | Ethernet88",
//       "arrowHeadType": "arrowclosed",
//       "animated": false
//     },
//     {
//       "id": "1494839",
//       "source": "nodes/10.200.10.253",
//       "target": "nodes/10.200.10.253",
//       "title": "Ethernet77 | Ethernet73",
//       "arrowHeadType": "arrowclosed",
//       "animated": false
//     },
//     {
//       "id": "1415387",
//       "source": "nodes/10.200.10.251",
//       "target": "nodes/10.200.10.234",
//       "title": "eth0 | eth0",
//       "arrowHeadType": "arrowclosed",
//       "animated": false
//     },
//     {
//       "id": "1415386",
//       "source": "nodes/10.200.10.251",
//       "target": "nodes/1",
//       "title": "eth0 | eth0",
//       "arrowHeadType": "arrowclosed",
//       "animated": false
//     },
//     {
//       "id": "1494922",
//       "source": "nodes/10.200.10.251",
//       "target": "nodes/10.200.10.253",
//       "title": "Ethernet88 | Ethernet49",
//       "arrowHeadType": "arrowclosed",
//       "animated": false
//     },
//     {
//       "id": "1453402",
//       "source": "nodes/10.200.10.251",
//       "target": "nodes/1",
//       "title": "Ethernet0 | Ethernet25",
//       "arrowHeadType": "arrowclosed",
//       "animated": false
//     },
//     {
//       "id": "1453403",
//       "source": "nodes/10.200.10.251",
//       "target": "nodes/1",
//       "title": "Ethernet8 | Ethernet33",
//       "arrowHeadType": "arrowclosed",
//       "animated": false
//     }
//   ]
  
// const nodeWidth = 172;
// const nodeHeight = 36;

// const getLayoutedElements = (nodes, edges, direction = 'TB') => {
//   const isHorizontal = direction === 'LR';
//   dagreGraph.setGraph({ rankdir: direction });

//   nodes.forEach((node) => {
//     dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
//   });

//   edges.forEach((edge) => {
//     dagreGraph.setEdge(edge.source, edge.target);
//   });

//   dagre.layout(dagreGraph);

//   const newNodes = nodes.map((node) => {
//     const nodeWithPosition = dagreGraph.node(node.id);
//     return {
//       ...node,
//       targetPosition: isHorizontal ? 'left' : 'top',
//       sourcePosition: isHorizontal ? 'right' : 'bottom',
//       position: {
//         x: nodeWithPosition.x - nodeWidth / 2,
//         y: nodeWithPosition.y - nodeHeight / 2,
//       },
//     };
//   });

//   return { nodes: newNodes, edges };
// };

// // Initial layout of nodes and edges
// const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
//   initialNodes,
//   initialEdges,
// );




// const Flow = () => {
//   const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes);
//   const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges);

//   const onConnect = useCallback(
//     (params) =>
//       setEdges((eds) =>
//         addEdge(
//           { ...params, type: ConnectionLineType.SmoothStep, animated: true },
//           eds,
//         ),
//       ),
//     [],
//   );

//   const onLayout = useCallback(
//     (direction) => {
//       const { nodes: layoutedNodes, edges: layoutedEdges } =
//         getLayoutedElements(nodes, edges, direction);
//       setNodes([...layoutedNodes]);
//       setEdges([...layoutedEdges]);
//     },
//     [nodes, edges],
//   );

//   return (
//     <ReactFlow
//       nodes={nodes}
//       edges={edges}
//       onNodesChange={onNodesChange}
//       onEdgesChange={onEdgesChange}
//       onConnect={onConnect}
//       connectionLineType={ConnectionLineType.SmoothStep}
//       fitView
//     >
//     </ReactFlow>
//   );
// };

// export default Flow;


