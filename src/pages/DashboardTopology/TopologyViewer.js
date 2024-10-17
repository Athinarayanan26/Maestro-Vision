import React, { useEffect, useState } from "react";
import Loader from "../../Components/Common/Loader";
import { useDispatch, useSelector } from "react-redux";
import { getNodesData, getEdgesData } from "../../store/TopologyViewer/action";
import ReactFlow, { MiniMap, Controls, Background ,ConnectionLineType} from 'react-flow-renderer';
import ImageNode from './ImageNode';
import Router from '../../assets/images/Router_icon.png'

const TopologyViewer = () => {
  const dispatch = useDispatch();
  const [popup, setPopup] = useState({ visible: false, content: '', position: { x: 0, y: 0 } });

  useEffect(() => {
    dispatch(getNodesData());
    dispatch(getEdgesData());
  }, [dispatch]);

   const nodedata = useSelector((state) => state.TopologyViewerData?.getNodesData);
   const edgedata = useSelector((state) => state.TopologyViewerData?.getEdgesData);

  // const nodedata = [
  //   { id: '1', label: 'Node 1', title: 'This is node 1' },
  //   { id: '2', label: 'Node 2', title: 'This is node 2' },
  //   { id: '3', label: 'Node 3', title: 'This is node 3' },
  // ];
  
  // const edgedata = [
  //   { id: 'e1-2', from: '1', to: '2', title: 'Edge from Node 1 to Node 2' },
  //   { id: 'e2-3', from: '2', to: '3', title: 'Edge from Node 2 to Node 3' },
  // ];

//   const nodes = [
//     {
//       id: 'nodes/10.200.10.195',
//       data: { label: 'Node 1' },
//       position: { x: 100, y: 100 },
//       type: 'default',
//     },
//     {
//       id: 'nodes/10.200.10.196',
//       data: { label: 'Node 2' },
//       position: { x: 300, y: 100 },
//       type: 'default',
//     },
//   ];
//   const edges =[
//     {
//         "id": "1415440",
//         "source": "nodes/10.200.10.195",
//         "target": "nodes/10.200.10.196",
//         "title": "Ethernet49 | Ethernet88",
//         "arrowHeadType": "arrowclosed",
//         "animated": false
//     },
//     {
//         "id": "1415387",
//         "source": "nodes/10.200.10.196",
//         "target": "nodes/10.200.10.195",
//         "title": "eth0 | eth0",
//         "arrowHeadType": "arrowclosed",
//         "animated": false
//     },
//     {
//         "id": "1415385",
//         "source": "nodes/10.200.10.251",
//         "target": "nodes/10.200.10.195",
//         "title": "eth0 | eth0",
//         "arrowHeadType": "arrowclosed",
//         "animated": false
//     }
// ]






  // Check if nodedata and edgedata are loaded
  if (!nodedata || !edgedata) {
    return <Loader />; // Show a loader while fetching data
  }

  // Function to calculate dynamic position for nodes
  const calculateNodePosition = (index) => {
    const xOffset = 150; // Horizontal spacing between nodes
    const yOffset = 100; // Vertical spacing
    return { x: (index % 3) * xOffset, y: Math.floor(index / 3) * yOffset }; // Adjust as needed
  };

  // Map nodes to the expected format with dynamic positioning
  const nodes = nodedata.map((node, index) => ({
    id: node.id,
    data: {
      // image: node.image,
      image:Router,
      label: node.label,
      title: node.title,
    },
    type: 'imageNode',
    position: calculateNodePosition(index), // Set position dynamically
  }));

  // Map edges to the expected format for React Flow
  const edges = edgedata.map(edge => ({
    id: edge.id,
    source: edge.from,
    target: edge.to,
    title: edge.title,
    arrowHeadType: 'arrowclosed',
    animated: false,
  }));
  console.log(nodes,edges)

const nodeTypes = {
  imageNode: ImageNode,
};
  const handleNodeClick = (event, node) => {
    const { clientX, clientY } = event; // Get click coordinates
    setPopup({
      visible: true,
      content: node.data.title,
      position: { x: clientX + 5, y: clientY + 5 },
    });
  };

  const closePopup = () => {
    setPopup({ visible: false, content: '', position: { x: 0, y: 0 } });
  };

  return (
    <div style={{ height: '90vh', position: 'relative' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeClick={handleNodeClick}
        connectionLineType="bezier"
        fitView
      >
        <MiniMap nodeColor={(node) => '#00ff00'} nodeBorderRadius={2} />
        <Controls />
        <Background />
      </ReactFlow>

      {popup.visible && (
        <div style={{
          position: 'absolute',
          top: popup.position.y-150,
          left: popup.position.x-10,
          padding: '10px',
          background: 'white',
          border: '1px solid #ccc',
          borderRadius: '5px',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
          zIndex: 10,
        }}>
          <h4>Node Details</h4>
          <pre>{popup.content}</pre>
          <button onClick={closePopup}>Close</button>
        </div>
      )}
    </div>
  );
};

export default TopologyViewer;
