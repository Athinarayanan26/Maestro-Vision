import React, { useCallback, useState } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
  addEdge,
} from 'reactflow';
import interfaceNode from './Customnodes/interface.js';
import portChannelNode from './Customnodes/portchannel.js';
import filterNode from './Customnodes/filter.js'
import 'reactflow/dist/style.css';
const nodeTypes = {
  interface: interfaceNode,
  portchannel : portChannelNode,
  filter : filterNode
};

const initialNodes = [
  { id: '1', position: { x: 0, y: 0 }, data: { label: '17.27.1.109' }, type: 'interface' },
  { id: '2', position: { x: 0, y: 100 }, data: { label: '17.27.1.109' }, type: 'portchannel' },
  { id: '3', position: { x: 0, y: 100 }, data: { label: '17.27.1.109' }, type: 'filter' },
];
const initialEdges = [{ id: 'e1-2', source: '1', target: '3' } ,
{ id: 'e1-2', source: '3', target: '2' }
] ;
let id = 0;
const getId = () => `dndnode_${id++}`;
function PacketBrokerGraph() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [],
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }
      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });
      const newNode = {
        id: getId(),
        type: "interface",
        position,
        data: { label: `${type} node` },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance],
  );

  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
      >
        <Controls />
      
        <Background variant="lines" />
        <MiniMap zoomable pannable />
      </ReactFlow>
    </div>
  );
}
export default function PacketBrokerIndex(props) {
  return (
    <ReactFlowProvider>
      <PacketBrokerGraph props={props} />
    </ReactFlowProvider>
  );
}
