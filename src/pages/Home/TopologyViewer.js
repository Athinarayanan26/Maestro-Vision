import React from 'react';
import ReactFlow, { MiniMap, Controls, Background } from 'react-flow-renderer';
import ImageNode from './ImageNode';
//import Router from "../../assets/images/users/Router_icon.PNG";
import logoDark from "../../assets/images/logo-sm-ECI-Networks.png";





// Define nodes and edges
const initialNodes = [
  { id: '1', data: { label: '10.200.10.184', image:  'https://w7.pngwing.com/pngs/252/1006/png-transparent-computer-mouse-optical-mouse-computer-icons-gateway-business-computer-mouse-blue-computer-network-electronics.png'}, type: 'imageNode' ,position: { x: 250, y: 0 } },
  { id: '2', data: { label: '10.200.10.195' , image: 'https://w7.pngwing.com/pngs/252/1006/png-transparent-computer-mouse-optical-mouse-computer-icons-gateway-business-computer-mouse-blue-computer-network-electronics.png'}, type: 'imageNode' , position: { x: 100, y: 100 }},
  { id: '3', data: { label: '172.27.1.121', image: 'https://w7.pngwing.com/pngs/252/1006/png-transparent-computer-mouse-optical-mouse-computer-icons-gateway-business-computer-mouse-blue-computer-network-electronics.png' }, type: 'imageNode' , position: { x: 400, y: 100 }},
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e1-3', source: '1', target: '3', animated: true },
];
const nodeTypes = {
    imageNode: ImageNode,
  };
  const initialTransform = { 
    zoom: 1.5,  // Default zoom level
    x: 0,       // Default x-coordinate
    y: 0        // Default y-coordinate
  };
const TopologyViewer = () => {
  return (
    <div style={{ height: '60vh' }}>
      <ReactFlow
        nodes={initialNodes}
        edges={initialEdges}
        nodeTypes={nodeTypes}
        defaultZoom={1.5}
        fitView
      >
        <MiniMap
          nodeColor={(node) => '#00ff00'}
          nodeBorderRadius={2}
        />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
};

export default TopologyViewer;