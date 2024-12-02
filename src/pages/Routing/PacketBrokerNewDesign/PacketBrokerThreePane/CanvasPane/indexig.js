import React, {
  useCallback,
  useState,
  useRef,
  useEffect,
  useMemo,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAdvancedPacketBroker } from "../Context/Context";
import { ReactFlow, Panel,useReactFlow, useNodesState, useEdgesState, ReactFlowProvider, ConnectionMode, Background, getIncomers, getOutgoers, addEdge, applyEdgeChanges, applyNodeChanges } from "@xyflow/react"
import { Row, CardBody, Card, Spinner } from "reactstrap";
import { getMapByDeviceIDData } from "../../../../../store/actions";
import { getDeviceStatsInfoAction } from "../../../../../store/actions";
import DraggedEthernet from "./CustomNodes/draggedEthernet";
import DraggedPortchannel from "./CustomNodes/draggedPortchannel";
import ExistingFilter from "./CustomNodes/ExistingGroup";
//import NewFilter from "./CustomNodes/NewFilter";
import NewFilter from "./CustomNodes/NewGroup";
import ExistingEthernet from "./CustomNodes/ExistingIG";
import ExistingPortchannel from "./CustomNodes/ExistingPortchannel";
import ExistingBezierEdge from "./CustomEdge/ExistingbezierEdge";
import ExistingStraightEdge from "./CustomEdge/ExistingstraightEdge";
import NewBezierEdge from "./CustomEdge/NewEdge";
import AnnotationNode from "./CustomNodes/Annotation";
import {getGroupData,getInterfacesStatData,getIngressStatsData,getRule2actionData,getAclConfigData,getIngressConfigData } from "../../../../../store/AdvancedPacketBroker/action";
import '../styles/reactflow.css';
import dagre from 'dagre';
import ConnectionLine from './CustomConnectionLine/connectionLine';
import { toast } from 'react-toastify';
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

const DeviceManagentSetupFlow = ({  onFitViewComplete, shouldIncreaseWidth, onIncreaseWidthComplete, shouldDecreaseWidth, onDecreaseWidthComplete, refreshDND, onRefreshDND }) => {
  const dispatch = useDispatch();
  const { events, setEvents, setAllNodes, setAllEdges, setDroppedNode, deletenode, setDeleteNode, EditMap, selectedDeviceOSVersion, setEditMap, deviceId, setMapNodeINandOut, MapNodeINandOut, NewMapNodeINandOut, setNewMapNodeINandOut , mapCount , fromCount , toCount } = useAdvancedPacketBroker();
  const mapList = useSelector((state) => state.PacketProker_reducer?.mapList || []);


  const { pro_getacldata,pro_getinterfacestat,pro_getingressstatsdata,pro_getinterfaceconfig,pro_getrule2actiondata ,pro_getingressgroupdata} = useSelector((state) => ({
    pro_getgroupdata: state.AdvancedPP_reducer.pro_getgroupdata,
    pro_getinterfaceconfig: state.AdvancedPP_reducer.pro_getinterfaceconfig,
    pro_getrule2actiondata: state.AdvancedPP_reducer.pro_getrule2actiondata,
    pro_getacldata: state?.AdvancedPP_reducer?.pro_getacldata,
    pro_getingressgroupdata:state?.AdvancedPP_reducer?.pro_getingressgroupdata,
    pro_getinterfacestat:state?.AdvancedPP_reducer?.pro_getinterfacestat,
    pro_getingressstatsdata:state?.AdvancedPP_reducer?.pro_getingressstatsdata,
  }));

  useEffect(() => {
    dispatch(getGroupData({"deviceId":deviceId}))
    dispatch(getRule2actionData({"deviceId":deviceId}))
    dispatch(getIngressConfigData({"deviceId":deviceId}))
    dispatch(getAclConfigData(deviceId))
    dispatch(getIngressStatsData({"deviceId":deviceId}))
  }, [dispatch]);

console.log(pro_getingressstatsdata)

const findRuleList = (groupid) => {
  console.log(groupid)
  return pro_getacldata["aclGroups"] !== undefined && pro_getacldata["aclGroups"]["group_"+groupid] !== undefined && pro_getacldata["aclGroups"]["group_"+groupid]["rules"] !== undefined ? pro_getacldata["aclGroups"]["group_"+groupid]["rules"].length:{} 

}


  // New group 
  const interfaceParams = (!Array.isArray(pro_getinterfaceconfig) && Object.keys(pro_getinterfaceconfig["Interface Id"]).length !== 0 )? pro_getinterfaceconfig["Interface Id"] : {"Interface Id": {}}
console.log(interfaceParams)
const findInterfacesWithAclRuleGroup1 = (data,interid) => {
  return Object.keys(data)
  .filter(key => 
      data[key] && 
      data[key]["Ingress Config"] && 
      data[key]["Ingress Config"]["Acl Rule Group"] === interid
  )
  .join(', ');// Join the filtered results into a comma-separated string
};


function filterDataByRuleToAction(data) {
    // Filter the data to only include entries where "Rule To Action" is not an empty object
    return Object.fromEntries(
        Object.entries(data).filter(([key, value]) => 
            Object.keys(value['Ingress Config']['Rule To Action']).length > 0
        )
    );
}

// Example usage
const data = {
    "IG48": { "Ingress Config": { "Rule To Action": {} } },
    "IG49": { "Ingress Config": { "Rule To Action": {} } },
    "IG1": { "Ingress Config": { "Rule To Action": { "9": 12 } } },
    "IG2": { "Ingress Config": { "Rule To Action": { "1": 1 } } },
    "IG3": { "Ingress Config": { "Rule To Action": {} } }
};

const filteredData = filterDataByRuleToAction(data);
console.log(filteredData);
// Function to dynamically filter all keys and values
const filterRules = (data) => {
  let result = {};

  // Check if 'Id' exists and is an object
  if (data) {
      // Iterate through each item in the 'Id' object using Object.keys()
      Object.keys(data).forEach(id => {
          const ingressConfig = data[id]["Ingress Config"];
          
          // Ensure 'Ingress Config' and 'Rule To Action' exist before accessing
          if (ingressConfig && ingressConfig["Rule To Action"]) {
              const rules = ingressConfig["Rule To Action"];
              
              // Add all keys and their values to the result object
              Object.assign(result, rules);
          }
      });
  }
  
  return result;
};

// Automatically filter and extract all keys and values from "Rule To Action"
const filtered = filterRules(filteredData);

console.log(filtered);
















// new method 

const inputData = !Array.isArray(pro_getrule2actiondata) ? pro_getrule2actiondata : {"Id":{}}


const inputData1 = {
  "Id": {
    "IG48": {
      "Ingress Config": {
        "Rule To Action": {}
      }
    },
    "IG28": {
      "Ingress Config": {
        "Rule To Action": {
          "8": 14,
          "7": 13
        }
      }
    },
    "IG1": {
      "Ingress Config": {
        "Rule To Action": {
          "9": 12
        }
      }
    },
    "IG5": {
      "Ingress Config": {
        "Rule To Action": {
          "9": 12
        }
      }
    }
  }
};

const result = {};

// Step 1: Process each ID to create result object
Object.keys(inputData.Id).forEach(id => {
  const rules = inputData.Id[id]["Ingress Config"]["Rule To Action"];
  
  Object.keys(rules).forEach(group => {
    const to = rules[group];
    
    // Create or update the result object with "from", "to", and "group"
    if (result[id]) {
      // Append to the "from" value if entry already exists
      result[id].from += `,${id}`;
    } else {
      result[id] = {
        from: id,
        to: to,
        group: group
      };
    }
  });
});

// Step 2: Dynamically merge entries with the same "to" and "group" values
const mergedEntries = {};
let mapCounter = 1;

Object.keys(result).forEach(id => {
  const { to, group } = result[id];

  // Create a unique key for each "to"-"group" pair
  const key = `${to}-${group}`;

  // If this "to"-"group" pair already exists, merge the "from" values
  if (mergedEntries[key]) {
    mergedEntries[key].from += `,${id}`;
  } else {
    mergedEntries[key] = {
      from: id,
      to: to,
      group: group
    };
  }
});

// Step 3: Map merged entries to map1, map2, map3, ...
const filteredIngressEgress = {};
Object.keys(mergedEntries).forEach((key, index) => {
  filteredIngressEgress[`map${index + 1}`] = mergedEntries[key];
});


// ///////////////////////////////////////////////////
// Initialize the output object
const inputData2 = {
  "Id": {
    "IG48": {
      "Ingress Config": {
        "Rule To Action": {}
      }
    },
    "IG28": {
      "Ingress Config": {
        "Rule To Action": {
          "8": 14,
          "7": 13
        }
      }
    },
    "IG1": {
      "Ingress Config": {
        "Rule To Action": {
          "9": 12
        }
      }
    },
    "IG5": {
      "Ingress Config": {
        "Rule To Action": {
          "9": 12
        }
      }
    }
  }
};

// Initialize the output object
let outputData = {};
var mapCount2 = 1;

// Iterate through the inputData to create the desired structure
Object.keys(inputData.Id).forEach(key => {
  const ruleToAction = inputData.Id[key]["Ingress Config"]["Rule To Action"];

  // Iterate through the rules inside Rule To Action
  Object.keys(ruleToAction).forEach(group => {
    const to = ruleToAction[group];
    const from = key;

    // Check if this group has already been added to the outputData
    const existingMap = Object.values(outputData).find(map => map.to === to && map.group === group);

    if (existingMap) {
      // If an entry already exists with the same "to" and "group", combine the "from" values
      existingMap.from = existingMap.from.includes(from) ? existingMap.from : existingMap.from + ',' + from;
    } else {
      // Otherwise, create a new map
      outputData[`map${mapCount2}`] = {
        from: from,
        to: to,
        group: group
      };
      mapCount2++;
    }
  });
});



// new method end

















const groupList = !Array.isArray(outputData)  ? outputData : {}


  // Function to transform groupList into newnodes

const transformToNewNodes = (groupList) => {
  const newNodes = [];
  let xPosition = 0;
  let yPosition = 0;

  Object.keys(groupList).forEach(groupKey => {
    const group = groupList[groupKey]['group'];
    const groupName = group; 
    const rules = group.rules;
    // Create a new node for each group
    const newNode = {
      id: `f${Math.floor(Math.random() * 10000)}`, 
      type: "existingFilter",  
      position: {
        x: xPosition,
        y: yPosition
      },
      data: {
        label: "Group "+groupName,
        mapData: {
          id: `map/${Math.floor(Math.random() * 10000)}`, 
          arangoId: `map/${Math.floor(Math.random() * 10000)}`,
          deviceId: deviceId,  
          'Group ID': groupName,
          from: groupList[groupKey]["from"], 
          to: String( "Action "+groupList[groupKey]["to"]),
          ruleIdList: findRuleList(groupName) 
        },
        modeofcreation: "Map"
      },
      selected: false,
      deletable: false,
      selectable: true,
      draggable: false,
      connectable: true,
      targetPosition: "left",
      sourcePosition: "right",
      measured: {
        width: 86,
        height: 101
      },
      style: {
        zIndex: 1
      }
    };

    // Add the node to the array
    newNodes.push(newNode);

    // Update positions for next node
    yPosition += 220; // Increment y-position for the next group
  });

  return newNodes;
};

// Transform the data
const transformedNodes = transformToNewNodes(groupList);
  const devicestatsdata = useSelector(
    (state) => state.DevicesListData.devicestatsdata?.interfaceStatistics
  );
  const loading = useSelector((state) => state.PacketProker_reducer.mapListLoading);
  const reactFlowWrapper = useRef(null);
  const nodeHeight = 75;
  const [nodeWidth, setNodeWidth] = useState(370);
  const { screenToFlowPosition, fitView, setCenter, setViewport } = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [hoveredEdgeId, setHoveredEdgeId] = useState(null);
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

 
  const onCreateAction = useCallback(
    
    (params) => {


   
        // Create a new filter node
        const newFilterNode = {
          id: getFId(),
          type: 'newFilter',
          // position: {
          //   x: (sourceNode.position.x + targetNode.position.x) / 2,
          //   y: (sourceNode.position.y + targetNode.position.y) / 2,
          // },
          position: { x: Math.random() * 400, y: Math.random() * 400 },
          data: { label: 'New Filter' },
        };

        setNodes((nds) => [...nds, newFilterNode]);

       // return;
      },

    [nodes, edges, MapNodeINandOut, setNodes, setEdges]
  ); 

  const createMapNodesAndEdges = useMemo(() => {
    return (mapData, allExistingNodes, allExistingEdges) => {

      if (selectedDeviceOSVersion === 'OCTEONTX123') {
        const ruleNodes = [];
      
      } else {
        const fromPorts = mapData?.data?.mapData?.from?.split(',').includes('') ? [] : mapData?.data?.mapData?.from?.split(',');
    
        const toPorts = mapData?.data?.mapData?.to?.split(',').includes('') ? [] : mapData?.data?.mapData?.to?.split(',');
        
        const createNode = (port, type) => {
        const newNode = {
          id: getEID(),
          type: type,
          data: {
            label: port.trim(), //mapData?.data?.label + "123",
            mapData: mapData?.data?.mapData,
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
            ...interfaceData, // Include interface state data
          },
        };
      }) || [];

      const toNodes = toPorts.map(port => {
        const interfaceData = devicestatsdata?.find(item => item.interfaceName === port.trim());
        return {
          ...createNode(port, port.toLowerCase().includes('portchannel') ? 'existingPortchannel' : 'existingEthernet'),
          data: {
            ...createNode(port, port.toLowerCase().includes('portchannel') ? 'existingPortchannel' : 'existingEthernet').data,
            ...interfaceData, // Include interface state data
          },
        };
      });
      const mapIdNode = {
        id: getFId(),
        type: 'existingFilter',
        position: { x: 0, y: 0 },
        data: {
          label: `${mapData?.data?.label}`,
          mapData: mapData?.data?.mapData,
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
            ...interfaceData, // Include interface state data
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
  }, [getLayoutedElements, setNodes, setEdges, devicestatsdata, selectedDeviceOSVersion]);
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
    if   (transformedNodes.length > 0) {
      let allNodes = [];
      let allEdges = [];
      transformedNodes.forEach((map, index) => {
     
        const result = createMapNodesAndEdges(map, allNodes, allEdges);
        allNodes = result?.nodes;
        allEdges = result?.edges;
        if (index === 0) {
          if(EditMap == null){
            setEditMap(map);
          }
        }
      });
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
          label:
            'No Action found. Create new action.',
        },
        position: { x: -80, y: -30 },
      };
     // fitView();
      setNodes([noDataNode]);
      setEdges([]);
    }
  }, [mapList, createMapNodesAndEdges, getLayoutedElements, setNodes, setEdges, deviceId, setEditMap, setCenter]);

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
        console.log(interfaceData)
        let nodeType = 'draggedEthernet';
        if (interfaceData.name.startsWith('PortChannel')) {
          nodeType = 'draggedPortchannel';
        } else if (interfaceData.name.startsWith('Action')) {
          nodeType = 'draggedEthernet';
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
    setMapNodeINandOut({});
    setNewMapNodeINandOut({});
    const fetchData = async () => {
      if (deviceId) {
        dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
        dispatch(getDeviceStatsInfoAction(deviceId));
      }
    };
    fetchData();
  }, [dispatch, deviceId]);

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

  const handleNodeMouseEnter = useCallback((event, node) => {
    setNodes((nds) => nds.map((n) => {
      if (n.id === node.id) {
        return { ...n, style: { ...n.style, zIndex: 1000 } };
      }
      return n;
    }));
  }, [setNodes]);

  const handleNodeMouseLeave = useCallback(() => {
    setNodes((nds) => nds.map((n) => {
      return { ...n, style: { ...n.style, zIndex: 1 } };
    }));
  }, [setNodes]);

  const handleTransform = useCallback(() => {
    setViewport({ x: 40, y: 60, zoom: 0.7 }, { duration: 600 });
  }, [setViewport]);

  const handleFitView = useCallback(() => {
    setViewport({ x: 10, y: 60, zoom: 0.7 }, { duration: 800 });
   // onFitViewComplete();
  }, [useReactFlow, onFitViewComplete]);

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

  // useEffect(() => {
  //   if (shouldFitView) {
  //     handleFitView();
  //   }
  // }, [shouldFitView, handleFitView]);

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
       // handleFitView();
      } else if (screenWidth > 1220) {
        setNodeWidth(420);
       // handleFitView();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [handleFitView, setNodeWidth]);

  // useEffect(() => {
  //   fitView({ padding: 0.2, includeHiddenNodes: false });
  // }, [nodeWidth, fitView]);

  useEffect(() => {
    if (refreshDND && deviceId) {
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



  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <Spinner color="primary" />
      </div>
    );
  }

  const handleEvent = (event) => {

    setEvents(event.type);
  };

 const createNewAction = () =>{
  const newNode = {
    id: `${nodes.length + 1}`,
    type: 'existingFilter',
    data: { label: `Action ${nodes.length + 1}` },
    position: { x: Math.random() * 400, y: Math.random() * 400 },
  };

  setNodes((nds) => [...nds, newNode]);

 // onCreateAction()
  //onConnect()
 }



  return (
    <Row>
      {/* <ExistingFilter message="message from parent"/> */}
      <div style={{ height: '100vh', width: '100%' }} ref={reactFlowWrapper}>
        <ReactFlow
          onClick={handleEvent}
          //onMouseEnter={handleEvent}
          //onMouseLeave={handleEvent}
          onKeyPress={handleEvent}
          onFocus={handleEvent}
          onBlur={handleEvent}
          tabIndex="0" // Allows div to receive focus events
          style={{ padding: '20px', border: '1px solid black' }}
          minZoom={0.7}
          maxZoom={0.7}
          nodes={nodes} // newnodes
          nodeTypes={nodeTypes}
          edges={edges} // newedges
          //onEdgeMouseEnter={handleEdgeMouseEnter}
          //onEdgeMouseLeave={handleEdgeMouseLeave}
          //onNodeMouseEnter={handleNodeMouseEnter}
          //onNodeMouseLeave={handleNodeMouseLeave}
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
          //fitView
        >
          
          {selectedDeviceOSVersion === 'OCTEONTX' && (
            <>
              {/* <button onClick={()=>createNewAction()} style={{zIndex:999,position:'absolute',right:'10px',top:'10px'}}>+action</button> */}
              <Panel position="top-left" className="d-none d-md-block">Ingress ({fromCount})</Panel>
              <Panel position="top-center" className="d-none d-md-block">Group ({mapCount})</Panel>
              <Panel position="top-right" className="d-none d-md-block">Action ({toCount})</Panel>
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