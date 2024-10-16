import React, {
  useCallback,
  useState,
  useRef,
  useEffect,
  useMemo,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAdvancedPacketBroker } from "../Context/Context";
import { ReactFlow, useReactFlow, useNodesState, useEdgesState, ReactFlowProvider, ConnectionMode, Background, Panel, useStore, getIncomers, getOutgoers, addEdge, applyEdgeChanges, applyNodeChanges } from "@xyflow/react"
import { Row, CardBody, Card, Spinner } from "reactstrap";
import { getMapByDeviceIDData } from "../../../../../store/actions";
import { getDeviceStatsInfoAction } from "../../../../../store/actions";
import DraggedEthernet from "./CustomNodes/draggedEthernet";
import DraggedPortchannel from "./CustomNodes/draggedPortchannel";
import ExistingFilter from "./CustomNodes/ExistingFilter";
import NewFilter from "./CustomNodes/NewFilter";
import ExistingEthernet from "./CustomNodes/ExistingEthernet";
import ExistingPortchannel from "./CustomNodes/ExistingPortchannel";
import ExistingBezierEdge from "./CustomEdge/ExistingbezierEdge";
import ExistingStraightEdge from "./CustomEdge/ExistingstraightEdge";
import NewBezierEdge from "./CustomEdge/NewEdge";
import AnnotationNode from "./CustomNodes/Annotation";
import NodeInspector from "./utils/sidebar";
import { getAclConfigData } from "../../../../../store/actions";
import '../styles/reactflow.css';
import dagre from 'dagre';
import { toast } from 'react-toastify';
import ConnectionLine from './CustomConnectionLine/connectionLine';
let id = 0;
const getFId = () => `f${id++}`;
const getEID = () => `e${id++}`;
const getId = () => `dndnode_${id++}`;

const nodeTypes = {
  draggedPortchannel: DraggedPortchannel,
  draggedEthernet: DraggedEthernet,
  existingEthernet: ExistingEthernet,
  existingFilter: ExistingFilter,
  newFilter: NewFilter,
  existingPortchannel: ExistingPortchannel,
  annotation: AnnotationNode,
};

const edgeTypes = {
  existingBezierEdge: ExistingBezierEdge,
  existingStraightEdge: ExistingStraightEdge,
  newBezierEdge: NewBezierEdge,
};

const DeviceManagentSetupFlow = ({ shouldFitView, onFitViewComplete, shouldIncreaseWidth, onIncreaseWidthComplete, shouldDecreaseWidth, onDecreaseWidthComplete, refreshDND, onRefreshDND }) => {
  const { events, setEvents, setAllNodes, setAllEdges, setDroppedNode, deletenode, setDeleteNode, EditMap, deviceId, selectedDeviceOSVersion, setIndexTab, setEditMap, MapNodeINandOut, NewMapNodeINandOut } = useAdvancedPacketBroker();
  const mapList = useSelector((state) => state.PacketProker_reducer?.mapList || []);
  const { acldata } = useSelector((state) => ({
    acldata: state.AdvancedPP_reducer.pro_getacldata['Groups'],
  }));
  const devicestatsdata = useSelector(
    (state) => state.DevicesListData.devicestatsdata?.interfaceStatistics
  );
  const loading = useSelector((state) => state.PacketProker_reducer.mapListLoading);
  const reactFlowWrapper = useRef(null);
  const nodeHeight = 75; //15 : 15
  const [nodeWidth, setNodeWidth] = useState(370);
  const [edgeLength, setEdgeLength] = useState(200); const { screenToFlowPosition, fitView, setViewport, setCenter } = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [hoveredNodeId, setHoveredNodeId] = useState(null);
  const [hoveredEdgeId, setHoveredEdgeId] = useState(null);
  const [networkPortCount, setNetworkPortCount] = useState(0);
  const [dynamicFilterCount, setDynamicFilterCount] = useState(0);
  const [toolPortCount, setToolPortCount] = useState(0);
  const panOnScrollMode = 'vertical';
  const panOnDrag = false;
  const panOnScroll = true;
  const dispatch = useDispatch();
  const onError = (code, message) => {
    console.error(`Error ${code}: ${message}`);
  };

  const clearGraphData = () => {
    setNodes([]);
    setEdges([]);
  };

  const getLayoutedElements = useCallback((nodes, edges, direction = 'LR') => {
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));
    dagreGraph.setGraph({ rankdir: direction });

    nodes?.forEach((node) => {
      dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
    });

    edges?.forEach((edge) => {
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
        targetPosition: 'left',
        sourcePosition: 'right',
      };
    });

    return { nodes: layoutedNodes, edges };
  }, [nodeWidth, nodeHeight]);

  const onConnect = useCallback(
    (params) => {
      const sourceNode = nodes.find(node => node.id === params.source);
      const targetNode = nodes.find(node => node.id === params.target);

      if (sourceNode.data.label === targetNode.data.label) {
        toast.error('Cannot connect nodes with same nodes.', {
          toastId: 'same-label-connection-error',
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: false,
        });
        return;
      }
      const isRestricted = (node, otherNodeLabel) => {
        if (node.type === 'existingFilter' && MapNodeINandOut[node.data.label]) {
          const nodeData = MapNodeINandOut[node.data.label];
          return nodeData.incomers.includes(otherNodeLabel) || nodeData.outgoers.includes(otherNodeLabel);
        }
        if (node.type === 'newFilter' || otherNodeLabel === 'New Filter') {
          const nodeData = NewMapNodeINandOut[node.id];
          return nodeData?.incomers?.includes(otherNodeLabel) || nodeData?.outgoers?.includes(otherNodeLabel);
        }
        return false;
      };

      if (isRestricted(sourceNode, targetNode.data.label) || isRestricted(targetNode, sourceNode.data.label)) {
        toast.error('This connection is not allowed as it already exists in the filter.', {
          toastId: 'filter-connection-error',
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: false,
        });
        return; // Prevent the connection
      }
      const sourceNodeIncomers = getIncomers(sourceNode, nodes, edges);
      const sourceNodeOutgoers = getOutgoers(sourceNode, nodes, edges);
      const targetNodeIncomers = getIncomers(targetNode, nodes, edges);
      const targetNodeOutgoers = getOutgoers(targetNode, nodes, edges);
      const validTargetTypes = ['draggedEthernet', 'draggedPortchannel'];

      if (sourceNode.type === 'newFilter' && (targetNode.type === 'newFilter' || targetNode.type === 'existingFilter')) {
        return;
      }

      if (sourceNode.type === 'existingEthernet' &&
        (targetNode.type === 'existingEthernet' ||
          targetNode.type === 'draggedEthernet' ||
          targetNode.type === 'existingPortchannel' ||
          targetNode.type === 'draggedPortchannel')) {
        return;
      }

      if (sourceNode.type === 'draggedEthernet' &&
        (targetNode.type === 'existingEthernet' ||
          targetNode.type === 'draggedEthernet' ||
          targetNode.type === 'existingPortchannel' ||
          targetNode.type === 'draggedPortchannel')) {
        // Create a new filter node
        const newFilterNode = {
          id: getFId(),
          type: 'newFilter',
          position: {
            x: (sourceNode.position.x + targetNode.position.x) / 2,
            y: (sourceNode.position.y + targetNode.position.y) / 2,
          },
          data: { label: 'New Filter' },
        };

        setNodes((nds) => [...nds, newFilterNode]);

        const newEdges = [
          {
            id: `e${params.source}-${newFilterNode.id}`,
            source: params.source,
            target: newFilterNode.id,
            type: 'newBezierEdge',
          },
          {
            id: `e${newFilterNode.id}-${params.target}`,
            source: newFilterNode.id,
            target: params.target,
            type: 'newBezierEdge',
          },
        ];

        setEdges((eds) => [...eds, ...newEdges]);

        return;
      }

      if (sourceNode.type === 'existingPortchannel' &&
        (targetNode.type === 'existingEthernet' ||
          targetNode.type === 'draggedEthernet' ||
          targetNode.type === 'existingPortchannel' ||
          targetNode.type === 'draggedPortchannel')) {
        return;
      }

      if (sourceNode.type === 'draggedPortchannel' &&
        (targetNode.type === 'existingEthernet' ||
          targetNode.type === 'draggedEthernet' ||
          targetNode.type === 'existingPortchannel' ||
          targetNode.type === 'draggedPortchannel')) {
        const newFilterNode = {
          id: getFId(),
          type: 'newFilter',
          position: {
            x: (sourceNode.position.x + targetNode.position.x) / 2,
            y: (sourceNode.position.y + targetNode.position.y) / 2,
          },
          data: { label: 'New Filter' },
        };

        setNodes((nds) => [...nds, newFilterNode]);

        const newEdges = [
          {
            id: `e${params.source}-${newFilterNode.id}`,
            source: params.source,
            target: newFilterNode.id,
            type: 'newBezierEdge',
          },
          {
            id: `e${newFilterNode.id}-${params.target}`,
            source: newFilterNode.id,
            target: params.target,
            type: 'newBezierEdge',
          },
        ];

        // Add the new edges
        setEdges((eds) => [...eds, ...newEdges]);

        return;
      }

      if (sourceNodeIncomers.some(node => node.type === 'newFilter' || node.type === 'existingFilter') ||
        sourceNodeOutgoers.some(node => node.type === 'newFilter' || node.type === 'existingFilter') ||
        targetNodeIncomers.some(node => node.type === 'newFilter' || node.type === 'existingFilter') ||
        targetNodeOutgoers.some(node => node.type === 'newFilter' || node.type === 'existingFilter')) {
        return;
      }

      if (sourceNode.type === 'existingEthernet' && targetNode.type === 'newFilter') {
        setEdges((eds) => addEdge({ ...params, type: 'newBezierEdge' }, eds));
      }

      if (sourceNode.type === 'existingEthernet' && targetNode.type === 'existingFilter') {
        setEdges((eds) => addEdge({ ...params, type: 'newBezierEdge' }, eds));
      }

      if (sourceNode.type === 'draggedPortchannel' && targetNode.type === 'newFilter') {
        setEdges((eds) => addEdge({ ...params, type: 'newBezierEdge' }, eds));
      }

      if (sourceNode.type === 'draggedPortchannel' && targetNode.type === 'existingFilter') {
        setEdges((eds) => addEdge({ ...params, type: 'newBezierEdge' }, eds));
      }

      if (sourceNode.type === 'draggedEthernet' && targetNode.type === 'newFilter') {
        setEdges((eds) => addEdge({ ...params, type: 'newBezierEdge' }, eds));
      }

      if (sourceNode.type === 'draggedEthernet' && targetNode.type === 'existingFilter') {
        setEdges((eds) => addEdge({ ...params, type: 'newBezierEdge' }, eds));
      }

      if (sourceNode.type === 'existingPortchannel' && targetNode.type === 'newFilter') {
        setEdges((eds) => addEdge({ ...params, type: 'newBezierEdge' }, eds));
      }

      if (sourceNode.type === 'existingPortchannel' && targetNode.type === 'existingFilter') {
        setEdges((eds) => addEdge({ ...params, type: 'newBezierEdge' }, eds));
      }

      if (sourceNode.type === 'existingFilter' && validTargetTypes.includes(targetNode.type)) {
        setEdges((eds) => addEdge({ ...params, type: 'newBezierEdge' }, eds));
      }

      if (sourceNode.type === 'newFilter' && validTargetTypes.includes(targetNode.type)) {
        setEdges((eds) => addEdge({ ...params, type: 'newBezierEdge' }, eds));
      }
    },
    [nodes, edges, MapNodeINandOut, setNodes, setEdges]
  );
  const createMapNodesAndEdges = useMemo(() => {
    return (mapData, allExistingNodes, allExistingEdges) => {
      if (selectedDeviceOSVersion === 'OCTEONTX') {
        const ruleNodes = [];
        Object.entries(acldata || {}).forEach(([groupKey, groupData]) => {
          if (groupData.Id) {
            Object.entries(groupData.Id).forEach(([ruleId, ruleData]) => {
              const newNode = {
                id: getFId(),
                type: 'existingFilter',
                position: { x: 0, y: 0 },
                data: {
                  label: `${groupKey} - Rule ${ruleId}`,
                  ruleData: ruleData,
                  groupKey: groupKey,
                  ruleId: ruleId,
                  modeofcreation: 'Map',
                },
                selected: false,
                deletable: false,
                selectable: true,
                draggable: false,
                connectable: true,
              };
              ruleNodes.push(newNode);
            });
          }
        });

        allExistingNodes.push(...ruleNodes);

        return {
          nodes: allExistingNodes,
          edges: allExistingEdges,
        };
      } else {
        const fromPorts = mapData?.from?.split(',');
        const toPorts = mapData?.to ? mapData?.to?.split(',') : [];
        const createNode = (port, type) => {
          const newNode = {
            id: getEID(),
            type: type,
            data: {
              label: port.trim(),
              mapData: mapData,
              modeofcreation: 'Map',
              type_ref: port.toLowerCase(),
            },
            position: { x: 0, y: 0 },
            deletable: false,
            selectable: true,
            draggable: false,
            connectable: true,
          };
          return newNode;
        };

        const fromNodes = fromPorts?.map(port => {
          const interfaceData = devicestatsdata?.find(item => item.interfaceName === port.trim());
          return {
            ...createNode(port, port.toLowerCase().includes('portchannel') ? 'existingPortchannel' : 'existingEthernet'),
            data: {
              ...createNode(port, port.toLowerCase().includes('portchannel') ? 'existingPortchannel' : 'existingEthernet').data,
              ...interfaceData,
            },
          };
        }) || [];

        const toNodes = toPorts.map(port => {
          const interfaceData = devicestatsdata?.find(item => item.interfaceName === port.trim());
          return {
            ...createNode(port, port.toLowerCase().includes('portchannel') ? 'existingPortchannel' : 'existingEthernet'),
            data: {
              ...createNode(port, port.toLowerCase().includes('portchannel') ? 'existingPortchannel' : 'existingEthernet').data,
              ...interfaceData,
            },
          };
        });

        const mapIdNode = {
          id: getFId(),
          type: 'existingFilter',
          position: { x: 0, y: 0 },
          data: {
            label: `${mapData.mapId}`,
            mapData: mapData,
            modeofcreation: 'Map',
          },
          selected: false,
          deletable: false,
          selectable: true,
          draggable: false,
          connectable: true,
        };
        allExistingNodes.push(mapIdNode);

        const edgesFromTo = fromNodes.map(fromNode => {
          const interfaceData = devicestatsdata?.find(item => item.interfaceName === fromNode.data.label);
          return {
            id: getEID(),
            source: fromNode.id,
            target: mapIdNode.id,
            type: fromNodes.length > 1 ? 'existingBezierEdge' : 'existingStraightEdge',
            style: {
              strokeWidth: 2,
              stroke: '#d6d7f3',
            },
            animated: true,
            markerEnd: {
              type: 'arrowclosed',
              color: '#d6d7f3',
            },
            data: {
              ...fromNode,
              ...interfaceData,
            },
          };
        });

        const edgesMapToF = toNodes.map(toNode => {
          const interfaceData = devicestatsdata?.find(item => item.interfaceName === toNode.data.label);
          return {
            id: getEID(),
            source: mapIdNode.id,
            target: toNode.id,
            type: toNodes.length > 1 ? 'existingBezierEdge' : 'existingStraightEdge',
            style: {
              strokeWidth: 2,
              stroke: '#d6d7f3',
            },
            animated: true,
            markerEnd: {
              type: 'arrowclosed',
              color: '#d6d7f3',
            },
            data: {
              ...toNode,
              ...interfaceData,
            },
          };
        });

        return {
          nodes: [...allExistingNodes, ...fromNodes, ...toNodes],
          edges: [...allExistingEdges, ...edgesFromTo, ...edgesMapToF],
        };
      }
    };
  }, [getLayoutedElements, setNodes, setEdges, devicestatsdata, selectedDeviceOSVersion, acldata]);
  useEffect(() => {
    const errorHandler = (e) => {
      if (
        e.message.includes(
          "ResizeObserver loop completed with undelivered notifications" ||
          "ResizeObserver loop limit exceeded"
        )
      ) {
        const resizeObserverErr = document.getElementById(
          "webpack-dev-server-client-overlay"
        );
        if (resizeObserverErr) {
          resizeObserverErr.style.display = "none";
        }
      }
    };
    window.addEventListener("error", errorHandler);

    return () => {
      window.removeEventListener("error", errorHandler);
    };
  }, []);
  useEffect(() => {
    if ((selectedDeviceOSVersion === 'OCTEONTX' && acldata) || (mapList && mapList.length > 0)) {
      let allNodes = [];
      let allEdges = [];

      if (selectedDeviceOSVersion === 'OCTEONTX') {
        const result = createMapNodesAndEdges(null, allNodes, allEdges);
        allNodes = result?.nodes;
        allEdges = result?.edges;
      } else {
        mapList.forEach((map) => {
          const result = createMapNodesAndEdges(map, allNodes, allEdges);
          allNodes = result?.nodes;
          allEdges = result?.edges;
        });
      }

      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(allNodes, allEdges);
      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
    } else {
      const noDataNode = {
        id: 'annotation-1',
        type: 'annotation',
        draggable: false,
        selectable: false,
        data: {
          level: 1,
          label:
            'No map data found. Please create one Map.',
          arrowStyle: {
            right: 0,
            bottom: 0,
            transform: 'translate(-30px,10px) rotate(-80deg)',
          },
        },
        position: { x: -80, y: -30 },
      };
      setNodes([noDataNode]);
      setEdges([]);
    }
  }, [mapList, createMapNodesAndEdges, getLayoutedElements, setNodes, setEdges, deviceId, selectedDeviceOSVersion, acldata]);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const draggedNodeData = event.dataTransfer.getData('application/reactflow');
      if (draggedNodeData) {
        const interfaceData = JSON.parse(draggedNodeData);
        setDroppedNode(interfaceData);
        const position = screenToFlowPosition({
          x: event.clientX,
          y: event.clientY,
        });
        let nodeType = 'draggedEthernet';
        if (interfaceData.name.startsWith('PortChannel')) {
          nodeType = 'draggedPortchannel';
        } else if (interfaceData.name.startsWith('Ethernet')) {
          nodeType = 'draggedEthernet';
        } else if (interfaceData.name.startsWith('newFilter')) {
          nodeType = 'newFilter';
        }
        const newNode = {
          id: getId(),
          type: nodeType,
          position,
          data: { label: interfaceData.name, ...interfaceData },
        };
        setNodes((nds) => {
          const updatedNodes = nds.concat(newNode);
          setNodes(updatedNodes);
          return updatedNodes;
        });
      }
    },
    [screenToFlowPosition, setDroppedNode, setNodes, edges, fitView]
  );

  useEffect(() => {
    setAllNodes(nodes);
    setAllEdges(edges);
  }, [nodes, edges, setAllNodes, setAllEdges]);


  const onDeleteNode = useCallback((nodeId) => {
    setNodes((nds) => nds.filter(node => node.id !== nodeId));
    setEdges((eds) => eds.filter(edge => edge.source !== nodeId && edge.target !== nodeId));
  }, [setNodes, setEdges]);

  useEffect(() => {
    clearGraphData();
    if (deviceId) {
      const fetchData = async () => {
        if (selectedDeviceOSVersion === 'OCTEONTX') {
          dispatch(getAclConfigData(deviceId));
        } else {
          dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
          dispatch(getDeviceStatsInfoAction(deviceId));
        }
      };
      fetchData();
    }
  }, [dispatch, deviceId, selectedDeviceOSVersion]);
  useEffect(() => {
    if (deletenode) {
      onDeleteNode(deletenode);
      setDeleteNode(null);
    }
  }, [deletenode, onDeleteNode, setDeleteNode]);
  useEffect(() => {
    setEdges((eds) =>
      eds.map((edge) => {
        const sourceNode = nodes.find((node) => node.id === edge.source);
        const targetNode = nodes.find((node) => node.id === edge.target);
        if (EditMap && (sourceNode?.data?.mapData?.mapId === EditMap.mapId || targetNode?.data?.mapData?.mapId === EditMap.mapId)) {
          return {
            ...edge,
            style: { ...edge.style, stroke: 'rgba(var(--vz-success-rgb)' },
          };
        } else {
          return {
            ...edge,
            style: { ...edge.style, stroke: '#d6d7f3' },
          };
        }
      })
    );
  }, [EditMap, nodes, setEdges]);
  const handleEdgeMouseEnter = useCallback((edge) => {
    setHoveredEdgeId(edge.id);
  }, []);

  const handleEdgeMouseLeave = useCallback(() => {
    setHoveredEdgeId(null);
  }, []);

  const onEdgeUpdate = useCallback((oldEdge, newConnection) => {
    return {
      ...newConnection,
      style: {
        ...newConnection.style,
        zIndex: hoveredEdgeId === newConnection.id ? 1000 : 1,
      },
    };
  }, [hoveredEdgeId]);
  const viewport = useStore(
    (s) => s ? `x: ${s.transform[0].toFixed(2)}, y: ${s.transform[1].toFixed(2)}` : ''
  );

  const handleNodeMouseEnter = useCallback((event, node) => {
    setHoveredNodeId(node.id);
    setNodes((nds) => nds.map((n) => {
      if (n.id === node.id) {
        return { ...n, style: { ...n.style, zIndex: 1000 } };
      }
      return n;
    }));
  }, [setNodes]);

  const handleNodeMouseLeave = useCallback(() => {
    setHoveredNodeId(null);
    setNodes((nds) => nds.map((n) => {
      return { ...n, style: { ...n.style, zIndex: 1 } };
    }));
  }, [setNodes]);

  const handleTransform = useCallback(() => {
    setViewport({ x: 40, y: 60, zoom: 0.7 }, { duration: 600 });
  }, [setViewport]);

  const handleFitView = useCallback(() => {
    setViewport({ x: 60, y: 100, zoom: 0.7 }, { duration: 800 });
    onFitViewComplete();
  }, [fitView, onFitViewComplete]);

  const handleIncreaseWidth = useCallback(() => {
    setNodeWidth((prevWidth) => Math.min(prevWidth + 20, 500));
    setNodes((nds) => nds.map((node) => ({
      ...node,
      style: { ...node.style, width: nodeWidth + 20 },
    })));
    onIncreaseWidthComplete();
  }, [setNodeWidth, setNodes, nodeWidth, onIncreaseWidthComplete]);

  const handleDecreaseWidth = useCallback(() => {
    setNodeWidth((prevWidth) => Math.max(prevWidth - 20, 200));
    setNodes((nds) => nds.map((node) => ({
      ...node,
      style: { ...node.style, width: nodeWidth - 20 },
    })));
    onDecreaseWidthComplete();
  }, [setNodeWidth, setNodes, nodeWidth, onDecreaseWidthComplete]);

  useEffect(() => {
    if (shouldFitView) {
      handleFitView();
    }
  }, [shouldFitView, handleFitView]);

  useEffect(() => {
    if (shouldIncreaseWidth) {
      handleIncreaseWidth();
    }
  }, [shouldIncreaseWidth, handleIncreaseWidth]);

  useEffect(() => {
    if (shouldDecreaseWidth) {
      handleDecreaseWidth();
    }
  }, [shouldDecreaseWidth, handleDecreaseWidth]);

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;
      if (screenWidth < 1220) {
        setNodeWidth(300);
        handleFitView();
      } else if (screenWidth > 1220) {
        setNodeWidth(420);
        handleFitView();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [handleFitView, setNodeWidth]);

  useEffect(() => {
    fitView({ padding: 0.2, includeHiddenNodes: false });
  }, [nodeWidth, fitView]);

  useEffect(() => {
    if (refreshDND) {
      clearGraphData();
      const fetchData = async () => {
        if (selectedDeviceOSVersion === 'OCTEONTX') {
          await dispatch(getAclConfigData(deviceId));
        } else {
          await dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
          await dispatch(getDeviceStatsInfoAction(deviceId));
        }
      };
      fetchData();
      onRefreshDND();
    }
  }, [refreshDND, dispatch, deviceId, selectedDeviceOSVersion, onRefreshDND]);

  useEffect(() => {
    if (!deviceId) {
      setNetworkPortCount(0);
      setDynamicFilterCount(0);
      setToolPortCount(0);
    } else if (selectedDeviceOSVersion === 'OCTEONTX' && acldata) {
      setNetworkPortCount(0);
      setDynamicFilterCount(0);
      setToolPortCount(0);
      setDynamicFilterCount(Object.keys(acldata).length);
    } else {
      let networkPorts = 0;
      let dynamicFilters = 0;
      let toolPorts = 0;

      if (mapList && mapList.length > 0) {
        mapList.forEach((map) => {
          const fromPorts = map.from?.split(',') || [];
          const toPorts = map.to?.split(',') || [];

          networkPorts += fromPorts.length;
          toolPorts += toPorts.length;
          dynamicFilters++;
        });
      } else {
        // Set default values or fetch from another source if mapList is empty
        networkPorts = 0; // Example default value
        dynamicFilters = 0; // Example default value
        toolPorts = 0; // Example default value
      }

      setNetworkPortCount(networkPorts);
      setDynamicFilterCount(dynamicFilters);
      setToolPortCount(toolPorts);
    }
  }, [mapList, deviceId, selectedDeviceOSVersion, acldata]);

  const handleEvent = (event) => {

    
    //console.log(`Event: ${event.type}`)
    setEvents(event.type);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <Spinner color="primary" />
      </div>
    );
  }
  return (
    <Row>
      <div style={{ height: '100vh', width: '100%' }} ref={reactFlowWrapper}>
        <ReactFlow
          onClick={handleEvent}
          onMouseEnter={handleEvent}
          onMouseLeave={handleEvent}
          onKeyPress={handleEvent}
          onFocus={handleEvent}
          onBlur={handleEvent}
          tabIndex="0" // Allows div to receive focus events
          style={{ padding: '20px', border: '1px solid black' }}
          minZoom={0.7}
          maxZoom={0.7}
          nodes={nodes}
          nodeTypes={nodeTypes}
          edges={edges}
          onEdgeMouseEnter={handleEdgeMouseEnter}
          onEdgeMouseLeave={handleEdgeMouseLeave}
          onNodeMouseEnter={handleNodeMouseEnter}
          onNodeMouseLeave={handleNodeMouseLeave}
          onReconnect={onEdgeUpdate}
          onConnect={onConnect}
          zoomOnScroll={false}
          panOnScroll={true}
          onNodesChange={(changes) => setNodes((nds) => applyNodeChanges(changes, nds))}
          onEdgesChange={(changes) => setEdges((eds) => applyEdgeChanges(changes, eds))}
          panOnDrag={false}
          edgeTypes={edgeTypes}
          selectionMode={"partial"}
          panOnScrollMode={"free"}
          connectOnClick={true}
          onError={onError}
          onDrop={onDrop}
          onDragOver={(event) => {
            event.preventDefault();
            event.dataTransfer.dropEffect = 'move';
          }}
          connectionLineComponent={ConnectionLine}
          connectionMode={ConnectionMode.Loose}
          fitView
        >
          {selectedDeviceOSVersion !== 'OCTEONTX' && (
            <>
              <Panel position="top-right" className="d-none d-md-block">Tool port ({toolPortCount})</Panel>
              <Panel position="top-center" className="d-none d-md-block">Dynamic Filter ({dynamicFilterCount})</Panel>
              <Panel position="top-left" className="d-none d-md-block">Network port ({networkPortCount})</Panel>
            </>
          )}
          <Background variant="dots" gap={20} size={1} style={{ background: '#fffdfd' }} />
        </ReactFlow>
      </div>
    </Row>
  );
};
export default function PacketBrokerSetup(props) {
  return (
    <ReactFlowProvider>
      <Card>
        <CardBody className='p-1'>
          <div className="card border shadow-none mb-lg-0">
            <DeviceManagentSetupFlow {...props} />
          </div>
        </CardBody>
      </Card>
    </ReactFlowProvider>
  );
}