import React, { useCallback, useState, useRef, useEffect } from 'react';
import ReactFlow, {
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Panel,
  ReactFlowProvider,
  Position,
  PanOnScrollMode
} from 'reactflow';
import { Row } from 'react-bootstrap';
import { Modals } from '../DeviceManagement/Modal';
import RightContext from '../DeviceManagement/RightContext';
import PortGroup from '../DeviceManagement/PortGroup';
import 'reactflow/dist/style.css';
import '../DeviceManagement/style.css'
import TextUpdaterNode from '../DeviceManagement/custom-node';
import ParentChildGroupNode from '../DeviceManagement/ParentNode';
import InterfaceJson from '../DeviceManagement/interfaces.json';

const initialNodes = [
  { id: 'e1', type: 'textUpdater', position: { x: 50, y: 50 }, data: { label: 'Ethernet 1', size: "10G SFP+" }, selectable: true },
  { id: 'e2', type: 'textUpdater', position: { x: 50, y: 150 }, data: { label: 'Ethernet 2', size: "10G SFP+" } },
  { id: 'e3', type: 'textUpdater', position: { x: 50, y: 250 }, data: { label: 'Ethernet 3', size: "10G SFP+" } },
  { id: 'e4', type: 'textUpdater', position: { x: 50, y: 350 }, data: { label: 'Ethernet 4', size: "10G SFP+" } },
  { id: 'e5', type: 'textUpdater', position: { x: 50, y: 450 }, data: { label: 'Ethernet 5', size: "10G SFP+" } },
  { id: 'e6', type: 'textUpdater', position: { x: 50, y: 550 }, data: { label: 'Ethernet 6', size: "10G SFP+" } },
  { id: 'e7', type: 'textUpdater', position: { x: 50, y: 650 }, data: { label: 'Ethernet 7', size: "10G SFP+" } },
  { id: 'e8', type: 'textUpdater', position: { x: 50, y: 750 }, data: { label: 'Ethernet 8', size: "10G SFP+" }, },
];

const initialNodes1 = [];

const initialEdges = [];
const nodeTypes = { textUpdater: TextUpdaterNode, parentChildGroupNode: ParentChildGroupNode };

let id = 1;
const getId = () => `f${id++}`;

const getParentNodeId = () => `p${id++}`;

console.log(InterfaceJson["openconfig-interfaces:interfaces"].interface);
InterfaceJson["openconfig-interfaces:interfaces"].interface.map((element, i) => {
  i = i === 0 ? 1 : i
  initialNodes1.push(
    { id: element.name, type: 'textUpdater', position: { x: 50, y: 100 * i }, data: { label: element.name, size: element['openconfig-if-ethernet:ethernet']?.config?.['port-speed'] }, selectable: true })
});

const DeviceManagentSetup = (props) => {

  const connectingNodeId = useRef(null);
  const connectedNodeId = useRef(null);
  const selectingEdgeId = useRef(null);
  const draggedNodeId = useRef(null);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge({ ...params, markerEnd: { type: 'arrow', height: '50', width: "30", color: "blue" } }, eds)
      ),
    []
  );

  const id = getId();
  const newFilterNode = {
    id,
    position: { x: 0, y: 0 },
    data: { label: `Filter Map Id : ${id}` },
    type: "textUpdater",
    connectable: true
  };
  const id1 = getParentNodeId();
  const newParentNode = { id: getParentNodeId(), position: { x: 0, y: 0 }, type: "input", sourcePosition: Position.Right, data: { label: '', childNodes: [], childNodesId: [] }, };


  const onConnectStart = useCallback((_, { nodeId }) => {
    connectingNodeId.current = nodeId;
  }, []);

  const onConnectEnd = useCallback((event) => {
    console.log(event);
    const targetIsPane = event.target.classList.contains('react-flow__pane');
    console.log(event);
    if ((connectingNodeId.current.startsWith('e') || connectingNodeId.current.startsWith('p')) && targetIsPane) {
      newFilterNode.position.x = event.x;
      newFilterNode.position.y = event.y;
      setNodes(nds => nds.concat(newFilterNode));
      setEdges(eds => eds.concat({ id, source: connectingNodeId.current, target: id, markerEnd: { type: 'arrow', height: '50', width: "30", color: "blue" } }));
    }
  }
  );

  const [showModal, setShowModal] = useState(false);
  const [portGroup, setPortGroup] = useState(false);
  const [context, setContext] = useState(false);
  const [xYPosistion, setXyPosistion] = React.useState({ x: 0, y: 0 });
  const [parentXYPosistion, setParentXYPosistion] = React.useState({ x: 0, y: 0 });
  const [ports, setPorts] = useState([]);
  const [groupOperation, setgroupOperation] = useState('');
  const [contextMenuOption, setContextMenuOption] = useState([]);

  const onNodeClick = useCallback((event, node) => {
    console.log(event, node);
    if (node.id.startsWith('f'))
      setShowModal(true);
  });

  const onEdgeContextMenu = useCallback((event, edge) => {
    selectingEdgeId.current = edge.id;
    console.log(selectingEdgeId.current);
    event.preventDefault();
    setContext(false);
    const positionChange = {
      x: event.pageX,
      y: event.pageY,
    };
    setXyPosistion(positionChange);
    setContextMenuOption(['Delete'])
    setContext(true);
  })

  const onPaneClick = useCallback((event) => {
    setContext(false);
    console.log(event);
  })

  const handleClick = (n) => {
    console.log(n);
    setContext(false);
    if (['group', 'ungroup'].includes(n[0])) {
      setgroupOperation(n[0])
      setPortGroup(true);
    }
    setEdges((eds) => eds.filter((e) => e.id !== selectingEdgeId.current));
  };

  const onSelectionContextMenu = (event, nodes) => {
    setPorts([])
    console.log(nodes[0].position);
    setParentXYPosistion({
      x: nodes[0].position.x,
      y: nodes[0].position.y
    })
    setXyPosistion({
      x: event.pageX,
      y: event.pageY
    });
    console.log(event, nodes);
    event.preventDefault();
    nodes.map(node => {
      setPorts(current => [...current, node]);
    });
    console.log(setPorts);
    if (nodes.length > 0) {
      setContextMenuOption(['group'])
      setContext(true)
    }
  };

  const createGroup = (num, g) => {
    let i = 1;
    num.map((element, i) => {
      newParentNode.data.childNodes = [...newParentNode.data.childNodes, element]
      newParentNode.data.childNodesId = [...newParentNode.data.childNodesId, element.id]
    });
    setNodes((nds) => {
      return nds.map((n) => {
        if ([...new Set(newParentNode.data.childNodesId)].includes(n.id)) {
          n.data.oldPosition = {
            x: n.position.x,
            y: n.position.y,
          };
          n.position = {
            x: 10,
            y: (i * 90) - 60,
          };
          n.parentNode = newParentNode.id;
          n.extent = 'parent';
          n.expandParent = true
          i++
        }
        return n;
      });
    });
    newParentNode.position = parentXYPosistion
    newParentNode.data.label = g.target.value;
    let h = ([...new Set(newParentNode.data.childNodesId)].length * 90) + 34
    let w = 330
    newParentNode.style = { backgroundColor: 'rgba(255, 0, 0, 0.2)', width: `${w}px`, height: `${h}px`, zIndex: 'none' }
    setNodes(nds =>
      [...nds, newParentNode]
    );
    setPortGroup(false);
  }

  const onNodeContextMenu = (event, node) => {
    console.log(node);
    setPorts([])
    node.data.childNodes.map(node => {
      setPorts(current => [...current, node]);
    });
    connectedNodeId.current = node
    console.log(event, node);
    setXyPosistion({ x: event.pageX, y: event.pageY })
    event.preventDefault();
    if (node.id.startsWith('p')) {
      setContextMenuOption(['ungroup'])
      setContext(true)
    }
  };

  const removeGroup = (f) => {
    console.log(f);
    console.log(xYPosistion);
    console.log(connectedNodeId.current.id);
    setNodes(nds => {
      return nds.filter(data => data.id != connectedNodeId.current.id)
    }, [setNodes])
    setNodes(nds => {
      let i = 1;
      return nds.map((n) => {
        if ([...new Set(connectedNodeId.current.data.childNodesId)].includes(n.id)) {
          n.parentNode = null;
          n.expandParent = false;
          n.extent = null
          n.position = {
            x: n.data.oldPosition.x,
            y: n.data.oldPosition.y
          }
          i++
        }
        return n;
      },
      );
    }, [setNodes]);
    setPorts([])
    setPortGroup(false)
  };

  const onNodeDragStart = (event, node) => {
    draggedNodeId.current = node
  };

  const onNodeDragStop = (event, node) => {
    console.log(node);
    setNodes(nds => {
      return nds.map((data, index) => {
        if (data.id === draggedNodeId.current.id && draggedNodeId.current.position.x === 50) {
          for (let i = index + 1; i < nds.length; i++) {
            console.log(i);
            console.log(nds[i]);
            nds[i].position.y = nds[i].position.y - 100
          }
        }
        return data
      })
    }, [setNodes])
  };

  return (
    <Row style={{ width: "85vw", height: "100vh", paddingLeft: "50px", paddingRight: "50px", paddingTop: "30px" }}>
      <RightContext context={context} setContext={setContext} xYPosistion={xYPosistion} setXyPosistion={setXyPosistion} handleClick={handleClick} contextMenuOption={contextMenuOption} />
      <PortGroup portGroup={portGroup} setPortGroup={setPortGroup} ports={ports} setPorts={setPorts} createGroup={createGroup} removeGroup={removeGroup} groupOperation={groupOperation} setgroupOperation={setgroupOperation} />
      <ReactFlowProvider style={{ padding: "20px" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onConnectStart={onConnectStart}
          onConnectEnd={onConnectEnd}
          onSelectionContextMenu={onSelectionContextMenu}
          onNodeContextMenu={onNodeContextMenu}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          zoomOnScroll={true}
          onPaneClick={onPaneClick}
          onEdgeContextMenu={onEdgeContextMenu}
          onNodeDragStart={onNodeDragStart}
          onNodeDragStop={onNodeDragStop}
        >
          <Background color="#00000" variant='dots' />
          <Panel className='' position="top-left">Network Ports</Panel>
          <Panel position="top-center">Filters</Panel>
          <Panel position="top-right">Tool Ports</Panel>
        </ReactFlow>
      </ReactFlowProvider>
      <Modals showModal={showModal} setShowModal={setShowModal} />
    </Row>
  )
};

export default DeviceManagentSetup;
