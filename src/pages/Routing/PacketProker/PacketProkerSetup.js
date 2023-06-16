import React, {
  useCallback,
  useState,
  useRef,
  useEffect,
  Fragment,
} from "react";

//redux
import { useSelector, useDispatch } from "react-redux";

// actions
import {
  getMapConfigData,
  setMapConfigData,
  getInterfacesData,
  setInterfacesData,
  getMapData,
  setMapData,
  setRuleData,
  getRuleData,
  deleteRuleData,
  deleteMapData,
  setPortchannelData,
  putPortchannelData,
  deletePortchannelData,
  deletePortchannelAllMembersData,
  deletePortchannelParticularMembersData,
  getPortchannelData,
} from "../../../store/PacketProker/action";
import ReactFlow, {
  Background,
  useReactFlow,
  useNodesState,
  useEdgesState,
  updateEdge,
  addEdge,
  Panel,
  ReactFlowProvider,
  Position,
  useOnSelectionChange,
  PanOnScrollMode,
  MarkerType,
} from "reactflow";
import { Button, Badge, Col, Row, UncontrolledTooltip } from "reactstrap";
// import { Row, Button, Col } from "react-bootstrap";
import { Modals } from "../PacketProker/Modal";
import RightContext from "../PacketProker/RightContext";
import PortGroup from "../PacketProker/PortGroup";
import "reactflow/dist/style.css";
import "../PacketProker/style.css";
import CustomInterfaceNode from "./Custom_Interface_Node";
import CustomFilterNode from "../PacketProker/Custom_Filter_Node";
import ParentChildGroupNode from "../PacketProker/ParentNode";
import InterfaceJson from "../PacketProker/interfaces.json";
import Devices from "../../DeviceList/Devices";
import { getInterfaceData } from "../../../store/Interfaces/action";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";
import notfound from "../../../assets/images/modals/notfound.PNG";
import { GoPlus } from "react-icons/go";
import { GoArrowLeft } from "react-icons/go";
import { GoGear } from "react-icons/go";
import Sidebar from "../../Layer/XConnect/Sidebar";
import styles from "../../Layer/XConnect/dnd.module.css";
const initialNodes = [
  {
    id: "Ethernet1",
    type: "customInterfaceNode",
    position: { x: 50, y: 50 },
    data: { label: "Ethernet 1", size: "10G SFP+" },
    selectable: true,
  },
  {
    id: "Ethernet2",
    type: "customInterfaceNode",
    position: { x: 50, y: 150 },
    data: { label: "Ethernet 2", size: "10G SFP+" },
  },
  {
    id: "Ethernet3",
    type: "customInterfaceNode",
    position: { x: 50, y: 250 },
    data: { label: "Ethernet 3", size: "10G SFP+" },
  },
  {
    id: "Ethernet4",
    type: "customInterfaceNode",
    position: { x: 50, y: 350 },
    data: { label: "Ethernet 4", size: "10G SFP+" },
  },
  {
    id: "Ethernet5",
    type: "customInterfaceNode",
    position: { x: 50, y: 450 },
    data: { label: "Ethernet 5", size: "10G SFP+" },
  },
  {
    id: "Ethernet6",
    type: "customInterfaceNode",
    position: { x: 50, y: 550 },
    data: { label: "Ethernet 6", size: "10G SFP+" },
  },
  {
    id: "Ethernet7",
    type: "customInterfaceNode",
    position: { x: 50, y: 650 },
    data: { label: "Ethernet 7", size: "10G SFP+" },
  },
  {
    id: "Ethernet8",
    type: "customInterfaceNode",
    position: { x: 50, y: 750 },
    data: { label: "Ethernet 8", size: "10G SFP+" },
  },
];

const initialNodes1 = [];
const initialEdges = [];
const nodeTypes = {
  customInterfaceNode: CustomInterfaceNode,
  customFilterNode: CustomFilterNode,
  parentChildGroupNode: ParentChildGroupNode,
};

let id = 1;
const getId = () => `f${id++}`;

const getParentNodeId = () => `p${id++}`;

// console.log(InterfaceJson["openconfig-interfaces:interfaces"].interface);
InterfaceJson["openconfig-interfaces:interfaces"].interface.map(
  (element, i) => {
    i = i === 0 ? 1 : i;
    initialNodes1.push({
      id: element.name,
      type: "customInterfaceNode",
      position: { x: 50, y: 100 * i },
      data: {
        label: element.name,
        size: element["openconfig-if-ethernet:ethernet"]?.config?.[
          "port-speed"
        ],
      },
      selectable: true,
    });
  }
);

const DeviceManagentSetupFlow = (props) => {
  const deviceIpAddress = useParams().id;
  const deviceName = useParams().osVersion;
  const connectingNodeId = useRef(null);
  const connectedNodeId = useRef(null);
  const selectingEdgeId = useRef(null);
  const draggedNodeId = useRef(null);
  const reactFlowWrapper = useRef(null);
  const deletingMapNodeId = useRef(null);

  const dispatch = useDispatch();
  const history = useNavigate();

  // useEffect(() => {
  //   console.log(edges);
  // }, [edges]);

  // useEffect(() => {
  //   console.log(nodes);
  // }, [nodes]);

  const { mapDataList } = useSelector((state) => ({
    mapDataList: state.PacketProker_reducer.mapDataList,
  }));

  const [currentMapId, setCurrentMapId] = useState(0);
  // const [currentMapId, setCurrentMapId] = useState(0);

  //console.log("mapDataList");
  //console.log(mapDataList);

  // useEffect(() => {
  //   // dispatch(getMapData());
  //   // dispatch(getRuleData(id));
  //   // dispatch(setMapData(1005,{
  //   //   // 'mapName': e.name,
  //   //   // 'mapId': e.id,
  //   //   from: "Ethernet67,Ethernet68",
  //   //   to: "Ethernet70",
  //   //   "push-vlan": "20",
  //   //    }
  //   //   )
  //   // )
  //   //console.log(dispatch(getMapData()));
  //   //   console.log('testing...');
  //   //   dispatch(getMapConfigData());
  //   //   dispatch(setMapConfigData({
  //   //     "deviceId": "172.1.26.127",
  //   //     "mapRuleData": "{\"172.1.26.127\":[{\"state\":\"sonic\"},{\"state\":\"sonic\"},{\"state\":\"sonic\"}]}"
  //   // }));
  // }, [dispatch]);
  useEffect(() => {}, [dispatch]);
  const onConnect = useCallback(async (params) => {
    setEdges((eds) =>
      addEdge(
        {
          ...params,
          markerEnd: {
            type: "arrow",
            height: "50",
            width: "30",
            color: "blue",
          },
        },
        eds
      )
    );
    if (params.source.startsWith("f") && params.target.startsWith("E")) {
      const sourceNode = await nodes.filter(node => node.id === params.target)
      nodes.map((node) => {
        if (node.id === params.source) {
          node.data.mappedPorts.to.push(sourceNode.name);
          node.data.deviceId = deviceIpAddress;
          setPorts((current) => [...current, node]);
          const port2Id = `reactflow__edge-${params.source}-${params.target}`;
          const updatedEdges = [
            ...edges,
            {
              source: params.source,
              sourceHandle: params.sourceHandle,
              target: params.target,
              targetHandle: params.targetHandle,
              markerEnd: {
                type: MarkerType.ArrowClosed,
                width: 20,
                height: 20,
                color: "#808080",
              },
              style: {
                strokeWidth: 1,
                stroke: "#808080",
              },
              markerStart: {
                type: MarkerType.ArrowClosed,
                width: 20,
                height: 20,
                color: "#808080",
              },
              style: {
                strokeWidth: 1,
                stroke: "#808080",
              },
              id: port2Id,
            },
          ];
          let formData = {
            deviceId: deviceIpAddress,
            nodes: nodes,
            links: updatedEdges,
          };
          console.log(formData);
          dispatch(setInterfacesData(formData));
          if (
            node.data.mappedPorts.from.length > 0 &&
            node.data.mappedPorts.to.length > 0
          ) {
            console.log(node);
            setMapGeneralData({ mapId: node.id.split("f")[1] });
            setMapRuleData({ mapId: node.id.split("f")[1] });
            setShowModal(true);
          }
        }
      });
    } else if (params.source.startsWith("E")) {
      const sourceNode = await nodes.filter(node => node.id === params.source)
      nodes.map((node) => {
        if (node.id === params.target) {
          node.data.mappedPorts.from.push(sourceNode.name);
          node.data.deviceId = deviceIpAddress;
          setPorts((current) => [...current, node]);
          console.log(node);
          const port1Id = `reactflow__edge-${params.source}-${params.target}`;
          const updatedEdges = [
            ...edges,
            {
              source: params.source,
              sourceHandle: params.sourceHandle,
              target: params.target,
              targetHandle: params.targetHandle,
              markerEnd: {
                type: MarkerType.ArrowClosed,
                width: 20,
                height: 20,
                color: "#808080",
              },
              style: {
                strokeWidth: 1,
                stroke: "#808080",
              },
              markerStart: {
                type: MarkerType.ArrowClosed,
                width: 20,
                height: 20,
                color: "#808080",
              },
              style: {
                strokeWidth: 1,
                stroke: "#808080",
              },
              id: port1Id,
            },
          ];
          let formData = {
            deviceId: deviceIpAddress,
            nodes: nodes,
            links: updatedEdges,
          };
          console.log(formData);
          dispatch(setInterfacesData(formData));
          if (
            node.data.mappedPorts.from.length > 0 &&
            node.data.mappedPorts.to.length > 0
          ) {
            console.log(node);
            setMapGeneralData({ mapId: node.id.split("f")[1] });
            setMapRuleData({ mapId: node.id.split("f")[1] });
            setShowModal(true);
          }
        }
      });
    } else if (params.source.startsWith("f") && params.target.startsWith("p")) {
      let sourceNode;
      nodes.map((node) => {
        if (node.id === params.target) {
          sourceNode = node;
        }
        console.log(sourceNode);
        if (node.id === params.source) {
          node.data.mappedPorts.to.push(
            nodes.find((node) => node.id === params.target)?.data.label
          );
          if (sourceNode && sourceNode.data) {
            node.data.deviceId = deviceIpAddress;
          }
          setPorts((current) => [...current, node]);
          console.log(node);
          const port1Id = `reactflow__edge-${params.source}-${params.target}`;
          const updatedEdges = [
            ...edges,
            {
              source: params.source,
              sourceHandle: params.sourceHandle,
              target: params.target,
              targetHandle: params.targetHandle,
              markerEnd: {
                type: MarkerType.ArrowClosed,
                width: 20,
                height: 20,
                color: "#808080",
              },
              style: {
                strokeWidth: 1,
                stroke: "#808080",
              },
              markerStart: {
                type: MarkerType.ArrowClosed,
                width: 20,
                height: 20,
                color: "#808080",
              },
              style: {
                strokeWidth: 1,
                stroke: "#808080",
              },
              id: port1Id,
            },
          ];
          let formData = {
            deviceId: deviceIpAddress,
            nodes: nodes,
            links: updatedEdges,
          };
          console.log(formData);
          dispatch(setInterfacesData(formData));
        }
      });
    }
    //console.log(nodes);
  });

  const id = getId();
  const newFilterNode = {
    id,
    position: { x: 0, y: 0 },
    data: {
      label: `Filter Map Id : ${id}`,
      mappedPorts: { from: [], to: [] },
      mapId: "",
      deviceId: "",
      pushVlan: "",
    },
    type: "customFilterNode",
    connectable: true,
  };
  const id1 = getParentNodeId();
  const newParentNode = {
    id: getParentNodeId(),
    position: { x: 0, y: 0 },
    type: "output",
    targetPosition: Position.Left,
    data: {
      label: "",
      childNodes: [],
      childNodesId: [],
      childNodesName: [],
      deviceId: "",
    },
  };

  const onConnectStart = useCallback((event, params) => {
    // console.log(
    //   "🚀 ~ file: PacketProkerSetup.js:638 ~ onConnectStart ~ params:",
    //   params
    // );
    //console.log(event, params);
    //console.log(connectingNodeId.current);
    connectingNodeId.current = params.nodeId;
  }, []);

  const onConnectEnd = useCallback((event) => {});

  const [showModal, setShowModal] = useState(false);
  const [mapRuleData, setMapRuleData] = useState({});
  const [mapGeneralData, setMapGeneralData] = useState({});
  const [portchannelData, setPortChannelData] = useState({});
  const [portGroup, setPortGroup] = useState(false);
  const [context, setContext] = useState(false);
  const [xYPosistion, setXyPosistion] = React.useState({ x: 0, y: 0 });
  const [parentXYPosistion, setParentXYPosistion] = React.useState({
    x: 0,
    y: 0,
  });
  const [ports, setPorts] = useState([]);
  const [groupOperation, setgroupOperation] = useState("");
  const [contextMenuOption, setContextMenuOption] = useState([]);
  const [mappedPorts, setMappedPorts] = useState({ from: [], to: [] });
  const [showDeviceSelection, setShowDeviceSelection] = useState(true);
  const [filterDevice, setFilterDevice] = useState("sonic");
  const [deviceInfo, setDeviceInfo] = useState({});

  const [removingNode, setRemovingNode] = useState({});
  const [plottingNode, setPlottingNode] = useState([]);

  const onNodeClick = useCallback((event, node) => {
    //console.log(event, node);
    connectingNodeId.current = node.id;
    //.log(connectingNodeId.current)
    setCurrentMapId(0);
    setCurrentMapId(parseInt(connectingNodeId.current.split("f")[1]));
    //console.log(currentMapId)
    if (
      node.id.startsWith("f") &&
      node.data.mappedPorts.from.length > 0 &&
      node.data.mappedPorts.to.length > 0
    ) {
      console.log("push-vlan", node.data.pushVlan, node);
      setMapGeneralData({ mapId: node.id.split("f")[1] });
      setMapRuleData({ mapId: node.id.split("f")[1] });
      setShowModal(true);
      dispatch(getMapData(node.id));
    }
  });
  const onEdgeContextMenu = useCallback((event, edge) => {
    selectingEdgeId.current = edge.id;
    //console.log(selectingEdgeId.current);
    event.preventDefault();
    setContext(false);
    const positionChange = {
      x: event.clientX + 130,
      y: event.clientY - 200,
    };
    setXyPosistion(positionChange);
    setContextMenuOption(["Delete"]);
    setContext(true);
  });

  const onPaneClick = useCallback((event) => {
    setContext(false);
    //console.log(event);
  });

  const handleClick = (n) => {
    switch (n.target.textContent) {
      case "Remove": {
        setRemovingNode(deletingMapNodeId.current);
        setPlottingNode((nodes) =>
          nodes.filter((node) => node.id != deletingMapNodeId.current.id)
        );
        setNodes((nodes) =>
          nodes.filter((node) => node.id != deletingMapNodeId.current.id)
        );
        const updatedNodes = nodes.filter(
          (node) => node.id != deletingMapNodeId.current.id
        );
        let formData1 = {
          deviceId: deviceIpAddress,
          nodes: updatedNodes,
          links: edges,
        };
        dispatch(setInterfacesData(formData1));
        setContext(false);
        break;
      }
      case "Delete Map":
        setContext(false);
        setNodes((nds) =>
          nds.filter((e) => e.id !== connectedNodeId.current.id)
        );
        deleteMapDataByMapId(connectedNodeId.current);
        break;
      case "group":
        setContext(false);
        setgroupOperation(n.target.textContent);
        setPortGroup(true);
        break;
      case "ungroup":
        setContext(false);
        setgroupOperation(n.target.textContent);
        setPortGroup(true);
        break;
      case "Delete":
        setContext(false);
        setEdges((eds) => eds.filter((e) => e.id !== selectingEdgeId.current));
        break;
      default:
        break;
    }
  };

  const onSelectionContextMenu = (event, nodes) => {
    setPorts([]);
    //console.log(nodes[0].position);
    setParentXYPosistion({
      x: nodes[0].position.x,
      y: nodes[0].position.y,
    });
    setXyPosistion({
      x: event.pageX,
      y: event.pageY,
    });
    //console.log(event, nodes);
    event.preventDefault();
    nodes.map((node) => {
      setPorts((current) => [...current, node]);
    });
    //console.log(setPorts);
    if (nodes.length > 0) {
      setContextMenuOption(["group"]);
      setContext(true);
    }
  };

  const createGroup = (num, g) => {
    let i = 1;

    num.map((element, i) => {
      newParentNode.data.childNodes = [
        ...newParentNode.data.childNodes,
        element,
      ];
      newParentNode.data.childNodesId = [
        ...newParentNode.data.childNodesId,
        element.id,
      ];
      newParentNode.data.childNodesName = [
        ...newParentNode.data.childNodesName,
        element.name,
      ];
      newParentNode.data.deviceId = nodes[0].data.deviceId;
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
            y: i * 90 - 60,
          };
          n.parentNode = newParentNode.id;
          n.extent = "parent";
          n.expandParent = true;
          i++;
        }
        return n;
      });
    });

    newParentNode.position = parentXYPosistion;
    // newParentNode.data.label = g.target.value;
    newParentNode.data.label = `PortChannel${g}`;
    let h = [...new Set(newParentNode.data.childNodesId)].length * 90 + 25;
    let w = 330;
    newParentNode.style = {
      backgroundColor: "#dfd6d6", // Light gray background color for white background
      width: `${w}px`,
      height: `${h}px`,
      zIndex: "none",
      borderRadius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.86)",
      padding: "10px",
      boxShadow: "0 4px 8px rgba(14, 12, 12, 0.32)", // Darker box shadow
      fontSize: "20px",
      fontWeight: "bold",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
    };

    setNodes((nds) => [...nds, newParentNode]);

    const memberPorts = num.map((element) => element.name).join(",");
    const formData = {
      admin_status: "up",
      member_ports: memberPorts,
    };

    console.log(g);
    dispatch(setPortchannelData(g, formData));
    setPortGroup(false);
  };

  const onNodeContextMenu = async (event, node) => {
    deletingMapNodeId.current = node;
    //console.log(node);
    setPorts([]);
    node.data?.childNodes?.map((node) => {
      setPorts((current) => [...current, node]);
    });
    connectedNodeId.current = node;
    //console.log(event, node);

    event.preventDefault();
    const positionChange = {
      x: event.clientX + 130,
      y: event.clientY - 200,
    };
    setXyPosistion(positionChange);
    if (node.id.startsWith("p")) {
      setContextMenuOption(["ungroup"]);
      setContext(true);
    }
    if (node.id.startsWith("f")) {
      //console.log("into f");
      setContextMenuOption(["Delete Map"]);
      setContext(true);
    } else if (node.id.startsWith("E")) {
      const updatedEdges = await edges.filter((edge) => {
        return [edge.source, edge.target].includes(node.id);
      });
      if ((updatedEdges || []).length == 0) {
        event.preventDefault();
        setContext(false);
        const positionChange = {
          x: event.clientX + 130,
          y: event.clientY - 130,
        };
        setXyPosistion(positionChange);
        setContextMenuOption(["Remove"]);
        setContext(true);
      }
    }
  };

  const removeGroup = async (port, groupname) => {
    setNodes(
      (nds) => {
        return nds.filter((data) => data.id != connectedNodeId.current.id);
      },
      [setNodes]
    );
    setNodes(
      (nds) => {
        let i = 1;
        return nds.map((n) => {
          if (
            [...new Set(connectedNodeId.current.data.childNodesId)].includes(
              n.id
            )
          ) {
            n.parentNode = null;
            n.expandParent = false;
            n.extent = null;
            n.position = {
              x: n.data.oldPosition.x,
              y: n.data.oldPosition.y,
            };
            i++;
          }
          return n;
        });
      },
      [setNodes]
    );
    console.log(groupname, port, "delete portchannel");
    await dispatch(deletePortchannelAllMembersData(groupname));
    dispatch(deletePortchannelData(groupname));
    console.log("after delete");
    setPorts([]);
    setPortGroup(false);
  };

  const onNodeDragStart = (event, node) => {
    draggedNodeId.current = node;
  };

  const onNodeDragStop = (event, node) => {
    setXyPosistion({ x: event.pageX, y: event.pageY });
    //console.log(event, node);
    if (node.position.x > 900) {
      //console.log("Entering");
      setNodes(
        (nds) => {
          return nds.map((data, index) => {
            if (
              data.id === draggedNodeId.current.id &&
              draggedNodeId.current.position.x === 50
            ) {
              if (draggedNodeId.current.id.startsWith("p")) {
                index = nds.findIndex((object) => {
                  return (
                    object.id ===
                    draggedNodeId.current.data.childNodes[
                      draggedNodeId.current.data.childNodes.length - 1
                    ].id
                  );
                });
              }
              for (let i = index + 1; i < nds.length; i++) {
                if (
                  draggedNodeId.current.id.startsWith("p") &&
                  nds[i].id != draggedNodeId.current.id &&
                  nds[i].position.x === 50
                ) {
                  nds[i].position.y =
                    nds[i].position.y -
                    draggedNodeId.current.data.childNodesId.length * 100;
                } else if (
                  nds[i].id != draggedNodeId.current.id &&
                  nds[i].position.x === 50
                ) {
                  nds[i].position.y = nds[i].position.y - 100;
                }
              }
            }
            return data;
          });
        },
        [setNodes]
      );
    } else {
      setNodes(
        (nds) => {
          return nds.map((data, index) => {
            if (
              data.id === draggedNodeId.current.id &&
              draggedNodeId.current.position.x === 50
            ) {
              data.position = draggedNodeId.current.position;
            }
            return data;
          });
        },

        [setNodes]
      );
    }
  };

  const configuringMap = (e) => {
    console.log(e);
    console.log(connectingNodeId.current);
    setNodes((nodes) => {
      nodes.map((node) => {
        if (node.id === connectingNodeId.current) {
          console.log(e.id);
          console.log(e.pushvlan);
          node.data.mapId = e.mapId;
          node.data.pushVlan = e.pushvlan;
          console.log(node);

          // Wrap the dispatch call in a Promise
          return new Promise((resolve) => {
            dispatch(
              setMapData(e.mapId, {
                from: node.data.mappedPorts.from[0],
                to: node.data.mappedPorts.to[0],
                "push-vlan": e.pushvlan,
              })
            );
            resolve(); // Resolve the Promise once the dispatch action is completed
          }).then(() => {
            let formData = {
              deviceId: deviceIpAddress,
              nodes: nodes,
              links: edges,
            };
            console.log(formData);
            dispatch(setInterfacesData(formData));
            setTimeout(() => {
              dispatch(getInterfacesData(deviceIpAddress));
            }, 2000);
          });
        }
      });
    });
  };

  const deleteMapDataByMapId = async (e) => {
    console.table(e);
    console.log(connectedNodeId.current); // Check the value of connectedNodeId.current
    console.log(typeof connectedNodeId.current); // Check the type of connectedNodeId.current

    if (connectedNodeId.current) {
      const nodeIdString = JSON.stringify(connectedNodeId.current);
      console.log(nodeIdString);
      console.log(typeof nodeIdString);
      console.log(e);
      console.log(window.document.title);
      dispatch(deleteMapData(parseInt(nodeIdString.split("f")[1])));
    }
  };

  const deleteRule = (delmapid, ruleid) => {
    console.log(id, ruleid);
    console.log("deleting rule it ");
    dispatch(deleteRuleData(delmapid, parseInt(ruleid)));
    dispatch(getRuleData(delmapid));
  };

  const editRule = (e) => {
    //console.log(e);
  };

  const configuringRule = (e) => {
    const mapRuleVal = { ...e };
    const ruleObj = e;
    const mapId = mapRuleVal.mapId;
    const ruleId = mapRuleVal.ruleId;
    Object.keys(ruleObj).forEach((key) => {
      if (
        ruleObj[key].trim().length === 0 ||
        key === "mapId" ||
        key === "ruleId"
      ) {
        delete ruleObj[key];
      }
    });
    console.log(parseInt(mapId), ruleId, ruleObj);
    console.log(window.document.title);

    setRuleData(e.mapId, e.ruleId);
    dispatch(setRuleData(parseInt(mapId), ruleId, ruleObj));
    setTimeout(() => {
      dispatch(getRuleData(mapId));
    }, 2000);
  };

  const onEdgeUpdate = useCallback(
    (oldEdge, newConnection) =>
      setEdges((els) => updateEdge(oldEdge, newConnection, els)),
    []
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = (event, node) => {
    event.preventDefault();
    const type = JSON.parse(
      event.dataTransfer.getData("application/reactflow")
    );
    const targetIsPane = event.target.classList.contains("react-flow__pane");
    if (targetIsPane) {
      const { top, left } = reactFlowWrapper.current.getBoundingClientRect();
      type.position = project({
        x: event.clientX - left - 75,
        y: event.clientY - top,
      });
      type.draggable = true;
      setNodes((nds) => nds.concat(type));
      const updatedNodes = [...nodes, type];
      let formData = {
        deviceId: deviceIpAddress,
        nodes: updatedNodes,
        links: edges,
      };
      // dispatch(setInterfaceConfigData(formData));
    }
  };

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const instance = useReactFlow();

  const interfaceCoOrdinateDataSet = useSelector(
    (state) => state.PacketProker_reducer.coOrdinateDataSet
  );

  const addDynamicFilterNode = (e) => {
    //console.log(e);
    newFilterNode.position.x = e.screenX - 250;
    newFilterNode.position.y = e.screenY - 250;
    newFilterNode.data.deviceId = deviceIpAddress;
    // newFilterNode.data.mapId = deviceIpAddress
    setNodes((nds) => nds.concat(newFilterNode));
    const updatedNodes = [...nodes, newFilterNode];
    let formData = {
      deviceId: deviceIpAddress,
      nodes: updatedNodes,
      links: edges,
    };
    dispatch(setInterfacesData(formData));
  };

  useEffect(() => {
    let key = "statusCode";
    console.log(
      Object.prototype.hasOwnProperty.call(interfaceCoOrdinateDataSet, key) &&
        interfaceCoOrdinateDataSet.statusCode === 400
    );
    if (
      Object.prototype.hasOwnProperty.call(interfaceCoOrdinateDataSet, key) &&
      interfaceCoOrdinateDataSet.statusCode === 400
    ) {
      console.log("No Previous Data");
      dispatch(getInterfaceData(deviceIpAddress));
    } else {
      setNodes([]);
      setEdges([]);
      setNodes(
        interfaceCoOrdinateDataSet?.nodes
          ? interfaceCoOrdinateDataSet.nodes
          : []
      );
      setEdges(
        interfaceCoOrdinateDataSet?.links
          ? interfaceCoOrdinateDataSet.links
          : []
      );
    }
  }, [interfaceCoOrdinateDataSet]);

  useEffect(() => {
    console.log(deviceIpAddress);
    dispatch(getInterfacesData(deviceIpAddress));
  }, [deviceIpAddress]);

  // useEffect(() => {
  //   let key = "statusCode";
  //   if (
  //     Object.prototype.hasOwnProperty.call(interfaceCoOrdinateDataSet, key) &&
  //     interfaceCoOrdinateDataSet.statusCode === 400
  //   ) {
  //     setNodes([]);
  //     setEdges([]);
  //   } else {
  //     setNodes([]);
  //     setEdges([]);
  //     setPlottingNode(interfaceCoOrdinateDataSet.nodes);
  //     setNodes(interfaceCoOrdinateDataSet.nodes);
  //     setEdges(
  //       interfaceCoOrdinateDataSet.links ? interfaceCoOrdinateDataSet.links : []
  //     );
  //   }
  // }, [interfaceCoOrdinateDataSet]);

  const onPaneScroll = (event) => {
    // console.log(event);
  };

  // const [interfaceNodes, ups, downs] = [
  //   nodes?.filter((node) => node?.id.startsWith("E")),
  //   nodes?.filter((node) => node?.operation_status?.toLowerCase() == "up"),
  //   nodes?.filter((node) => node?.operation_status?.toLowerCase() == "down"),
  // ];

  const [initNodes, setInitNodes] = useState([]);
  const [initEdges, setInitEdges] = useState([]);
  // const initEdges = [];

  const { project } = useReactFlow();

  const onPaneContextMenu = (event) => {
    onPaneClick(event);
    event.preventDefault();
    const targetIsPane = event.target.classList.contains("react-flow__pane");
    if (targetIsPane) {
      // we need to remove the wrapper bounds, in order to get the correct position
      const { top, left } = reactFlowWrapper.current.getBoundingClientRect();
      newFilterNode.position = project({
        x: event.clientX - left - 75,
        y: event.clientY - top,
      });
      setNodes((nds) => [...nds, newFilterNode]);
      const updatedNodes = [...nodes, newFilterNode];
      let formData = {
        deviceId: deviceIpAddress,
        nodes: updatedNodes,
        links: edges,
      };
      dispatch(setInterfacesData(formData));
    }
  };

  return (
    <Fragment>
      <Row>
        <div>
          <RightContext
            context={context}
            setContext={setContext}
            xYPosistion={xYPosistion}
            setXyPosistion={setXyPosistion}
            handleClick={handleClick}
            contextMenuOption={contextMenuOption}
          />
          <PortGroup
            portGroup={portGroup}
            setPortGroup={setPortGroup}
            ports={ports}
            setPorts={setPorts}
            createGroup={createGroup}
            removeGroup={removeGroup}
            groupOperation={groupOperation}
            setgroupOperation={setgroupOperation}
          />
          <>
            <ToastContainer autoClose={false} />
            <div style={{ marginBottom: "-40px" }}>
              <span className={styles["available-interfaces"]}>
                Available Interfaces
              </span>
            </div>
            <div className={styles.dndflow}>
              <Sidebar
                removingNode={removingNode}
                plottingNode={plottingNode}
              />
              <div className={styles.wrapper} ref={reactFlowWrapper}>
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
                  zoomOnScroll={false}
                  onPaneClick={onPaneClick}
                  onEdgeContextMenu={onEdgeContextMenu}
                  onPaneContextMenu={onPaneContextMenu}
                  onEdgeUpdate={onEdgeUpdate}
                  onNodeDragStart={onNodeDragStart}
                  onNodeDragStop={onNodeDragStop}
                  //onSelectionChange={onSelectionChange}
                  panOnScrollMode={PanOnScrollMode.Vertical}
                  fitView={false}
                  panOnScroll={true}
                  onPaneScroll={onPaneScroll}
                  selectionOnDrag={true}
                  maxZoom={1}
                  minZoom={1}
                  onDrop={onDrop}
                  onDragOver={onDragOver}
                >
                  <Background color="#00000" variant="none" />
                  <Panel className="" position="top-left">
                    Network Ports
                  </Panel>
                  <Panel
                    position="top-center"
                    className="d-flex align-items-center"
                  >
                    Filters &nbsp;
                    <Button
                      variant="success"
                      size="sm"
                      onClick={addDynamicFilterNode}
                    >
                      <i className="ri-add-line align-bottom me-1"></i> Add
                    </Button>
                  </Panel>
                  <Panel position="top-right">Tool Ports</Panel>
                </ReactFlow>
              </div>
            </div>
            {/* ) : (
            <Row className="justify-content-center mt-2">
              <Col sm={4}>
                <div
                  className="mt-2 p-4 text-center"
                  style={{ background: "white" }}
                >
                  <lord-icon
                    src="https://cdn.lordicon.com/tqywkdcz.json"
                    trigger="hover"
                    style={{ width: "150px", height: "150px" }}
                  ></lord-icon>
                  <img
                    src={notfound}
                    width="140"
                    alt="Mac"
                    className="img-fluid"
                  />
                  <h4 className="mb-3 mt-4">
                    No interface for {deviceIpAddress}
                  </h4>
                  <p className="text-muted fs-15 mb-4">
                    Currently we do not have any interface for device IP{" "}
                    {deviceIpAddress}
                  </p>
                  <div className="hstack gap-2 justify-content-center">
                    <button
                      className="btn btn-warning"
                      onClick={() => {
                        history("/inventory");
                        setShowDeviceSelection(true);
                        setInitNodes([]);
                      }}
                    >
                      Back to Devices
                    </button>
                  </div>
                </div>
              </Col>
            </Row>
          )} */}
          </>
          <Modals
            showModal={showModal}
            setShowModal={setShowModal}
            mapGeneralData={mapGeneralData}
            portchannelData={portchannelData}
            setMapGeneralData={setMapGeneralData}
            mapRuleData={mapRuleData}
            setMapRuleData={setMapRuleData}
            defaultMapId={currentMapId}
            configuringMap={configuringMap}
            deleteMapDataByMapId={deleteMapDataByMapId}
            configuringRule={configuringRule}
            deleteRule={deleteRule}
            editRule={editRule}
          />
        </div>
      </Row>
    </Fragment>
  );
};

export default function PacketProkerSetup(props) {
  return (
    <ReactFlowProvider>
      <DeviceManagentSetupFlow />
    </ReactFlowProvider>
  );
}
