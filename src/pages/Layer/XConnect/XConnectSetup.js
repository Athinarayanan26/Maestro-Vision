import React, {
  useCallback,
  useState,
  useRef,
  useEffect,
  Fragment,
} from "react";
import {
  Button,
  Badge,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  ListGroup,
  ListGroupItem,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Row,
  FormGroup,
  Label,
  Input,
  UncontrolledTooltip,
} from "reactstrap";
import notfound from "../../../assets/images/modals/notfound.PNG";
//redux
import { useSelector, useDispatch } from "react-redux";

// actions
import {
  getMapConfigData,
  setMapConfigData,
  getMapData,
  setMapData,
  setRuleData,
  getRuleData,
} from "../../../store/PacketProker/action";
import {
  getInterfaceConfigData,
  setInterfaceConfigData,
  setXConnectConfigData,
  deleteXConnectConfigData,
  getXConnectConfigData,
} from "../../../store/XConnect/action";
import { getInterfaceData } from "../../../store/Interfaces/action";

import ReactFlow, {
  Background,
  useReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  updateEdge,
  Panel,
  ReactFlowProvider,
  Position,
  useOnSelectionChange,
  PanOnScrollMode,
} from "reactflow";

// import { Button, Row } from "react-bootstrap";
import { Modals } from "../XConnect/Modal";
import RightContext from "../XConnect/RightContext";
import PortGroup from "../XConnect/PortGroup";
import Devices from "../../DeviceList/Devices";
import "reactflow/dist/style.css";
import "../XConnect/App.css";
import CustomInterfaceNode from "./Custom_Interface_Node";
import CustomFilterNode from "../XConnect/Custom_Filter_Node";
import ParentChildGroupNode from "../XConnect/ParentNode";
import InterfaceJson from "../XConnect/interfaces.json";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useParams } from "react-router-dom";

const nodeTypes = {
  customInterfaceNode: CustomInterfaceNode,
  customFilterNode: CustomFilterNode,
  parentChildGroupNode: ParentChildGroupNode,
};

let id = 1;
const getId = () => `f${id++}`;
const getParentNodeId = () => `p${id++}`;

const DeviceManagentSetupFlow = (props) => {
  const deviceIpAddress = useParams().id;
  const connectingNodeId = useRef(null);
  const connectedNodeId = useRef(null);
  const selectingEdgeId = useRef(null);
  const draggedNodeId = useRef(null);
  const deletingEdgeId = useRef(null);
  const deletingMapNodeId = useRef(null);
  const reactFlowWrapper = useRef(null);

  const dispatch = useDispatch();

  const { mapDataList } = useSelector((state) => ({
    mapDataList: state.PacketProker_reducer.mapDataList,
  }));

  // console.log("mapDataList");
  // console.log(mapDataList);

  // useEffect(() => {
  //   dispatch(getMapData());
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
  //   //     "mapData": "{\"172.1.26.127\":[{\"state\":\"sonic\"},{\"state\":\"sonic\"},{\"state\":\"sonic\"}]}"
  //   // }));
  // }, [dispatch]);

  const onConnect = useCallback((params) => {
    if (params.source.startsWith("f") && params.target.startsWith("E")) {
      let sourceNode;
      setNodes(
        (nds) => {
          return nds.map((node) => {
            if (node.id === params.target) {
              sourceNode = node;
            }
            if (node.id === params.source) {
              if (params.sourceHandle === "b") {
                node.data.mappedPorts.to = sourceNode.name;
              } else {
                node.data.mappedPorts.backup2 = sourceNode.name;
              }
              node.data.deviceId = sourceNode.data.deviceId;
              const port2Id = `reactflow__edge-${params.source}${params.sourceHandle}-${params.target}`;
              setEdges((eds) =>
                addEdge(
                  {
                    ...params,
                    markerEnd: {
                      type: "arrow",
                      height: "70",
                      width: "45",
                      color: "blue",
                    },
                  },
                  eds
                )
              );
              const updatedEdges = [
                ...edges,
                {
                  source: params.source,
                  sourceHandle: params.sourceHandle,
                  target: params.target,
                  targetHandle: params.targetHandle,
                  markerEnd: {
                    type: "arrow",
                    height: "70",
                    width: "45",
                    color: "blue",
                  },
                  id: port2Id,
                },
              ];
              let formData = {
                deviceId: sourceNode.data.deviceId,
                nodes: nodes,
                links: updatedEdges,
              };
              console.log(formData);
              dispatch(setInterfaceConfigData(formData));
              if (node.data.mapName.length > 0) {
                let formData = {
                  deviceId: node.data.deviceId,
                  connectionName: node.data.mapName,
                  port1: node.data.mappedPorts.from,
                  port2: node.data.mappedPorts.to,
                  backup1: node.data?.mappedPorts?.backup1,
                  backup2: node.data?.mappedPorts?.backup2,
                  mode: node.data.mapRevertion,
                  isDeleted: false,
                };
                console.log(formData);
                if (
                  formData.deviceId.length > 0 &&
                  formData.connectionName.length > 0 &&
                  formData.port1.length > 0 &&
                  formData.port2.length > 0
                ) {
                  dispatch(setXConnectConfigData(formData));
                }
              }
              setPorts((current) => [...current, node]);
              if (
                node.data.mappedPorts.from.length > 0 &&
                node.data.mappedPorts.to.length > 0 &&
                node.data.mapName.length == 0
              ) {
                connectingNodeId.current = params.source;
                setMapData({ name: "", revertion: "true" });
                setModalProps({ section: "xConnect" });
                setShowModal(true);
              }
            }
            return node;
          });
        },
        [setNodes]
      );
    } else {
      let sourceNode;
      setNodes(
        (nds) => {
          return nds.map((node) => {
            if (node.id === params.source) {
              sourceNode = node;
            }
            if (node.id === params.target) {
              if (params.targetHandle === "b") {
                node.data.mappedPorts.from = sourceNode.name;
              } else {
                node.data.mappedPorts.backup1 = sourceNode.name;
              }
              node.data.deviceId = sourceNode.data.deviceId;
              const port1Id = `reactflow__edge-${params.source}-${params.target}${params.targetHandle}`;
              setEdges((eds) =>
                addEdge(
                  {
                    ...params,
                    markerEnd: {
                      type: "arrow",
                      height: "70",
                      width: "45",
                      color: "blue",
                    },
                  },
                  eds
                )
              );
              const updatedEdges = [
                ...edges,
                {
                  source: params.source,
                  sourceHandle: params.sourceHandle,
                  target: params.target,
                  targetHandle: params.targetHandle,
                  markerEnd: {
                    type: "arrow",
                    height: "70",
                    width: "45",
                    color: "blue",
                  },
                  id: port1Id,
                },
              ];
              let formData = {
                deviceId: sourceNode.data.deviceId,
                nodes: nodes,
                links: updatedEdges,
              };
              console.log(formData);
              dispatch(setInterfaceConfigData(formData));
              if (node.data.mapName.length > 0) {
                let formData = {
                  deviceId: node.data.deviceId,
                  connectionName: node.data.mapName,
                  port1: node.data.mappedPorts.from,
                  port2: node.data.mappedPorts.to,
                  backup1: node.data?.mappedPorts?.backup1,
                  backup2: node.data?.mappedPorts?.backup2,
                  mode: node.data.mapRevertion,
                  isDeleted: false,
                };
                console.log(formData);
                if (
                  formData.deviceId.length > 0 &&
                  formData.connectionName.length > 0 &&
                  formData.port1.length > 0 &&
                  formData.port2.length > 0
                ) {
                  dispatch(setXConnectConfigData(formData));
                }
              }
              setPorts((current) => [...current, node]);
              if (
                node.data.mappedPorts.from.length > 0 &&
                node.data.mappedPorts.to.length > 0 &&
                node.data.mapName.length == 0
              ) {
                connectingNodeId.current = params.target;
                setMapData({ name: "", revertion: "true" });
                setModalProps({ section: "xConnect" });
                setShowModal(true);
              }
            }
            return node;
          });
        },
        [setNodes]
      );
    }
  });

  const id = getId();
  const newFilterNode = {
    id,
    position: { x: 0, y: 0 },
    data: {
      label: `Filter Map Id : ${id}`,
      mappedPorts: { from: "", to: "", backup1: "", backup2: "" },
      mapName: "",
      deviceId: "",
      mapRevertion: "",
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
    data: { label: "", childNodes: [], childNodesId: [] },
  };

  const onConnectStart = useCallback((event, params) => {
    console.log(
      "🚀 ~ file: XConnectSetup.js:221 ~ onConnectStart ~ event, params:",
      event,
      params
    );
    console.log(event, params);
    connectingNodeId.current = params.nodeId;
    console.log(connectingNodeId.current);
  }, []);

  const onConnectEnd = useCallback((event) => {});

  const [showModal, setShowModal] = useState(false);
  const [modalProps, setModalProps] = useState({ section: "" });
  const [mapData, setMapData] = useState({ name: "", revertion: "" });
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
  const [showDeviceSelection, setShowDeviceSelection] = useState(true);
  const [filterDevice, setFilterDevice] = useState("goldstone");
  const [deviceInfo, setDeviceInfo] = useState({});
  const [deviceId, setDeviceId] = useState("");

  const onNodeClick = useCallback((event, node) => {
    connectingNodeId.current = node.id;
    if (node.id.startsWith("f")) {
      setModalProps({ section: "xConnect" });
      if (
        node.data?.mapName?.length > 0 &&
        node.data?.mappedPorts?.from?.length > 0 &&
        node.data?.mappedPorts?.to?.length > 0
      ) {
        setMapData({
          name: node?.data?.mapName,
          revertion: node?.data?.mapRevertion,
        });
        setShowModal(true);
      } else if (
        node.data?.mapName?.length == 0 &&
        node.data?.mappedPorts?.from?.length > 0 &&
        node.data?.mappedPorts?.to?.length > 0
      ) {
        setMapData({ name: "", revertion: "true" });
        setShowModal(true);
      } else {
        setShowModal(false);
      }
    }
  });
  const onEdgeContextMenu = useCallback((event, edge) => {
    console.log(
      "🚀 ~ file: XConnectSetup.js:248 ~ onEdgeContextMenu ~ event:",
      event
    );
    console.log(
      "🚀 ~ file: XConnectSetup.js:248 ~ onEdgeContextMenu ~ edge:",
      edge
    );
    selectingEdgeId.current = edge.id;
    console.log(
      "🚀 ~ file: XConnectSetup.js:249 ~ onEdgeContextMenu ~ selectingEdgeId.current:",
      selectingEdgeId.current
    );
    deletingEdgeId.current = edge;
    console.log(
      "🚀 ~ file: XConnectSetup.js:250 ~ onEdgeContextMenu ~ deletingEdgeId.current:",
      deletingEdgeId.current
    );
    console.log(edge, event);
    event.preventDefault();
    setContext(false);
    const positionChange = {
      x: event.pageX,
      y: event.pageY,
    };
    setXyPosistion(positionChange);
    setContextMenuOption(["Delete"]);
    setContext(true);
  });

  const onPaneClick = useCallback((event) => {
    setContext(false);
    console.log(event);
  });

  const handleClick = (n) => {
    console.log("deletingEdgeId.current", deletingEdgeId.current);
    let deleteMapFormData = {
      deviceId: "",
      connectionName: "",
    };
    console.log(
      "🚀 ~ file: XConnectSetup.js:275 ~ handleClick ~ deletingEdgeId:",
      deletingEdgeId
    );
    if (!Object.is(deletingEdgeId.current, null)) {
      if (deletingEdgeId.current.source.startsWith("E")) {
        console.log("Starts with E");
        setNodes((nds) => {
          return nds.find((node) => {
            if (node.id === deletingEdgeId.current.target) {
              console.log(node);
              deletingEdgeId.current.targetHandle === "b"
                ? (node.data.mappedPorts.from = "")
                : (node.data.mappedPorts.backup1 = "");
              if (
                node.data?.mappedPorts?.from?.length == 0 &&
                node.data?.mappedPorts?.to?.length > 0 &&
                (node.data?.mapName?.length > 0 || !node.data?.isDeleted)
              ) {
                deleteMapFormData.deviceId = node.data.deviceId;
                deleteMapFormData.connectionName = node.data.mapName;
                dispatch(deleteXConnectConfigData(deleteMapFormData));
                let formData = {
                  deviceId: node.data.deviceId,
                  connectionName: node.data.mapName,
                  port1: node.data?.mappedPorts?.from,
                  port2: node.data?.mappedPorts?.to,
                  backup1: node.data?.mappedPorts?.backup1,
                  backup2: node.data?.mappedPorts?.backup2,
                  mode: node.data.mapRevertion,
                  isDeleted: true,
                };
                dispatch(setXConnectConfigData(formData));
                node.data.mapName = "";
              }
              if (
                node.data?.mappedPorts?.from?.length > 0 &&
                node.data?.mappedPorts?.to?.length > 0 &&
                node.data?.mapName?.length > 0 &&
                node?.data?.mappedPorts?.backup1?.length == 0
              ) {
                let formData = {
                  deviceId: node.data.deviceId,
                  connectionName: node.data.mapName,
                  port1: node.data?.mappedPorts?.from,
                  port2: node.data?.mappedPorts?.to,
                  backup1: node.data?.mappedPorts?.backup1,
                  backup2: node.data?.mappedPorts?.backup2,
                  mode: node.data.mapRevertion,
                  isDeleted: false,
                };
                dispatch(setXConnectConfigData(formData));
              }
              setEdges((eds) =>
                eds.filter((e) => e.id !== deletingEdgeId.current.id)
              );
              const updatedEdges = edges.filter(
                (eds) => eds.id != deletingEdgeId.current.id
              );
              let formData1 = {
                deviceId: node.data.deviceId,
                nodes: nodes,
                links: updatedEdges,
              };
              dispatch(setInterfaceConfigData(formData1));
              setInterval(() => {
                dispatch(getInterfaceConfigData(node.data.deviceId));
              }, 3000);
            }
          });
        });
      } else {
        console.log("Starts with F");
        setNodes((nds) => {
          return nds.find((node) => {
            if (node.id === deletingEdgeId.current.source) {
              console.log(node);
              deletingEdgeId.current.sourceHandle === "b"
                ? (node.data.mappedPorts.to = "")
                : (node.data.mappedPorts.backup2 = "");
              if (
                node.data?.mappedPorts?.from?.length > 0 &&
                node.data?.mappedPorts?.to?.length == 0 &&
                (node.data?.mapName?.length > 0 || !node.data?.isDeleted)
              ) {
                deleteMapFormData.deviceId = node.data.deviceId;
                deleteMapFormData.connectionName = node.data.mapName;
                dispatch(deleteXConnectConfigData(deleteMapFormData));
                let formData = {
                  deviceId: node.data.deviceId,
                  connectionName: node.data.mapName,
                  port1: node.data?.mappedPorts?.from,
                  port2: node.data?.mappedPorts?.to,
                  backup1: node.data?.mappedPorts?.backup1,
                  backup2: node.data?.mappedPorts?.backup2,
                  mode: node.data.mapRevertion,
                  isDeleted: true,
                };
                dispatch(setXConnectConfigData(formData));
                node.data.mapName = "";
              }
              if (
                node.data?.mappedPorts?.from?.length > 0 &&
                node.data?.mappedPorts?.to?.length > 0 &&
                node.data?.mapName?.length > 0 &&
                node?.data?.mappedPorts?.backup2?.length == 0
              ) {
                let formData = {
                  deviceId: node.data.deviceId,
                  connectionName: node.data.mapName,
                  port1: node.data?.mappedPorts?.from,
                  port2: node.data?.mappedPorts?.to,
                  backup1: node.data?.mappedPorts?.backup1,
                  backup2: node.data?.mappedPorts?.backup2,
                  mode: node.data.mapRevertion,
                  isDeleted: false,
                };
                dispatch(setXConnectConfigData(formData));
              }
              setEdges((eds) =>
                eds.filter((e) => e.id !== deletingEdgeId.current.id)
              );
              const updatedEdges = edges.filter(
                (eds) => eds.id != deletingEdgeId.current.id
              );
              let formData1 = {
                deviceId: node.data.deviceId,
                nodes: nodes,
                links: updatedEdges,
              };
              dispatch(setInterfaceConfigData(formData1));
              setInterval(() => {
                dispatch(getInterfaceConfigData(node.data.deviceId));
              }, 3000);
            }
          });
        });
      }
      setContext(false);
    } else if (!Object.is(deletingMapNodeId.current, null)) {
      setNodes((nodes) =>
        nodes.filter((node) => node.id != deletingMapNodeId.current.id)
      );
      const updatedNodes = nodes.filter(
        (node) => node.id != deletingMapNodeId.current.id
      );
      setEdges((edges) =>
        edges.filter(
          (edge) =>
            edge.source != deletingMapNodeId.current.id ||
            edge.target != deletingMapNodeId.current.id
        )
      );
      const updatedEdges = edges.filter((edge) => {
        return ![edge.source, edge.target].includes(
          deletingMapNodeId.current.id
        );
      });
      deleteMapFormData.deviceId = deletingMapNodeId.current.data.deviceId;
      deleteMapFormData.connectionName = deletingMapNodeId.current.data.mapName;
      dispatch(deleteXConnectConfigData(deleteMapFormData));
      let formData1 = {
        deviceId: deletingMapNodeId.current.data.deviceId,
        nodes: updatedNodes,
        links: updatedEdges,
      };
      dispatch(setInterfaceConfigData(formData1));
      setInterval(() => {
        dispatch(
          getInterfaceConfigData(deletingMapNodeId.current.data.deviceId)
        );
      }, 3000);
      setContext(false);
    }
  };

  const onSelectionContextMenu = (event, nodes) => {
    setPorts([]);
    console.log(nodes[0].position);
    setParentXYPosistion({
      x: nodes[0].position.x,
      y: nodes[0].position.y,
    });
    setXyPosistion({
      x: event.pageX,
      y: event.pageY,
    });
    console.log(event, nodes);
    event.preventDefault();
    nodes.map((node) => {
      setPorts((current) => [...current, node]);
    });
    console.log(setPorts);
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
    newParentNode.data.label = g.target.value;
    let h = [...new Set(newParentNode.data.childNodesId)].length * 90 + 25;
    let w = 330;
    newParentNode.style = {
      backgroundColor: "rgba(255, 0, 0, 0.2)",
      width: `${w}px`,
      height: `${h}px`,
      zIndex: "none",
    };
    setNodes((nds) => [...nds, newParentNode]);
    setPortGroup(false);
  };

  const onNodeContextMenu = (event, node) => {
    deletingMapNodeId.current = node;
    console.log(node);
    if (node.id.startsWith("f")) {
      event.preventDefault();
      setContext(false);
      const positionChange = {
        x: event.pageX,
        y: event.pageY,
      };
      setXyPosistion(positionChange);
      setContextMenuOption(["Delete"]);
      setContext(true);
    }
  };

  const removeGroup = (f) => {
    console.log(f);
    console.log(xYPosistion);
    console.log(connectedNodeId.current.id);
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
    setPorts([]);
    setPortGroup(false);
  };

  const onNodeDragStart = (event, node) => {
    draggedNodeId.current = node;
  };

  const onNodeDragStop = (event, node) => {
    setXyPosistion({ x: event.pageX, y: event.pageY });
    console.log(event, node);
    if (node?.position?.x > 400 && node?.position?.y === node?.position?.y) {
      console.log("Entering");
      setNodes(
        (nds) => {
          return nds.map((data, index) => {
            if (
              data.id === draggedNodeId.current.id &&
              draggedNodeId.current.position.x === 80
            ) {
              if (draggedNodeId.current.id.startsWith("E")) {
                index = nds.findIndex((object) => {
                  return object.id === draggedNodeId.current.id;
                });
              }
              for (let i = index + 1; i < nodes?.length; i++) {
                if (
                  draggedNodeId.current.id.startsWith("E") &&
                  nds[i].id != draggedNodeId.current.id &&
                  nds[i].position.x === 80
                ) {
                  console.log(nds[i].position.y, nds[i].position.y - 75);
                  nds[i].position.y = nds[i].position.y - 75;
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
              draggedNodeId.current.position.x === 80
            ) {
              data.position = draggedNodeId.current.position;
            }
            return data;
          });
        },

        [setNodes]
      );
    }
    let formData = {
      deviceId: deviceIpAddress,
      nodes: nodes,
      links: edges,
    };
    dispatch(setInterfaceConfigData(formData));
  };

  const onSelectionChange = (nodes, edges) => console.log(nodes, edges);

  const configuringMap = (e) => {
    nodes.map((node) => {
      if (node.id == connectingNodeId.current) {
        node.data.mapName = e.name;
        node.data.mapRevertion = e.revertion;
        let formData = {
          deviceId: node.data.deviceId,
          connectionName: node.data.mapName,
          port1: node.data.mappedPorts.from,
          port2: node.data.mappedPorts.to,
          backup1: node.data?.mappedPorts?.backup1,
          backup2: node.data?.mappedPorts?.backup2,
          mode: node.data.mapRevertion,
          isDeleted: false,
        };
        console.log(formData);
        if (
          formData.deviceId.length > 0 &&
          formData.connectionName.length > 0 &&
          formData.port1.length > 0 &&
          formData.port2.length > 0
        ) {
          dispatch(setXConnectConfigData(formData));
          node.data.isDeleted = false;
          let formData1 = {
            deviceId: node.data.deviceId,
            nodes: nodes,
            links: edges,
          };
          console.log(formData);
          dispatch(setInterfaceConfigData(formData1));
        }
        setShowModal(false);
      }
    });
  };

  const configuringRule = (e) => {
    console.log(e);
    if (e.match_all == "disable") {
      dispatch(
        setRuleData(1001, e.ruleId, {
          action: e.action,
          srcmac: e.srcmac,
          destmac: e.destmac,
          vlan: e.vlan,
          ethertype: e.ethertype,
          ipdst: e.ipdst,
          ipsrc: e.ipsrc,
          srcipv6: e.srcipv6,
          smask: e.smask,
          dstipv6: e.dstipv6,
          dmask: e.dmask,
          ttl: e.ttl,
          src_l4port: e.src_l4port,
          dst_l4port: e.dst_l4port,
          protocol: e.protocol,
          stats: e.stats,
          match_all: e.match_all,
        })
      );
      dispatch(getRuleData("1001"));
    } else {
      dispatch(
        setRuleData(1001, e.ruleId, {
          action: e.action,
          stats: e.stats,
          match_all: e.match_all,
        })
      );
      dispatch(getRuleData("1001"));
    }
  };

  const onEdgeUpdate = useCallback((oldEdge, newConnection) => {
    console.log(
      "🚀 ~ file: XConnectSetup.js:611 ~ onEdgeUpdate ~ oldEdge, newConnection:",
      oldEdge,
      newConnection
    );
    if (newConnection.source.startsWith("E")) {
      console.log("🚀 ~ file: XConnectSetup.js:614 ~ onEdgeUpdate ~ E:", "E");
      setNodes(
        (nds) => {
          return nds.map((n) => {
            if (n.id === newConnection.target) {
              if (
                oldEdge.targetHandle === "a" &&
                newConnection.targetHandle === "b"
              ) {
                // backup to primary
                n.data.mappedPorts.from = n.data.mappedPorts.backup1;
                n.data.mappedPorts.backup1 = "";
              } else {
                // primary to backup
                n.data.mappedPorts.backup1 = n.data.mappedPorts.from;
                n.data.mappedPorts.from = "";
              }
              console.log("NODES:", nodes);
              if (
                n.data.mapName.length > 0 &&
                n.data.mappedPorts.from.length == 0
              ) {
                // delete map
                // set map config
                // set interface config
                let deleteMapFormData = {
                  deviceId: "",
                  connectionName: "",
                };
                deleteMapFormData.deviceId = n.data.deviceId;
                deleteMapFormData.connectionName = n.data.mapName;
                dispatch(deleteXConnectConfigData(deleteMapFormData));
                let formData1 = {
                  deviceId: n.data.deviceId,
                  connectionName: n.data.mapName,
                  port1: n.data?.mappedPorts?.from,
                  port2: n.data?.mappedPorts?.to,
                  backup1: n.data?.mappedPorts?.backup1,
                  backup2: n.data?.mappedPorts?.backup2,
                  mode: n.data.mapRevertion,
                  isDeleted: true,
                };
                dispatch(setXConnectConfigData(formData1));
                n.data.mapName = "";
                setEdges((els) => updateEdge(oldEdge, newConnection, els));
                const port1Id = `reactflow__edge-${newConnection.source}-${newConnection.target}${newConnection.targetHandle}`;
                edges.filter((eds) => eds.id != oldEdge.id);
                const updatedEdges = edges.map((eds) => {
                  if (eds.id == oldEdge.id) {
                    return {
                      ...newConnection,
                      markerEnd: {
                        type: "arrow",
                        height: "70",
                        width: "45",
                        color: "blue",
                      },
                      id: port1Id,
                    };
                  } else {
                    return eds;
                  }
                });
                let formData = {
                  deviceId: n.data.deviceId,
                  nodes: nodes,
                  links: updatedEdges,
                };
                console.log(formData);
                dispatch(setInterfaceConfigData(formData));
                setTimeout(() => {
                  dispatch(getInterfaceConfigData(n.data.deviceId));
                }, 2000);
              } else if (
                n.data.mapName.length > 0 &&
                n.data.mappedPorts.from.length > 0 &&
                n.data.mappedPorts.to.length > 0
              ) {
                // show map config popup
                connectingNodeId.current = n.id;
                setModalProps({ section: "xConnect" });
                setShowModal(true);
              } else {
                // set interface config
                setEdges((els) => updateEdge(oldEdge, newConnection, els));
                const port1Id = `reactflow__edge-${newConnection.source}-${newConnection.target}${newConnection.targetHandle}`;
                console.log(edges);
                const updatedEdges = edges.map((eds) => {
                  if (eds.id == oldEdge.id) {
                    return {
                      ...newConnection,
                      markerEnd: {
                        type: "arrow",
                        height: "70",
                        width: "45",
                        color: "blue",
                      },
                      id: port1Id,
                    };
                  } else {
                    return eds;
                  }
                });
                console.log(updatedEdges);
                let formData = {
                  deviceId: n.data.deviceId,
                  nodes: nodes,
                  links: updatedEdges,
                };
                console.log(formData);
                dispatch(setInterfaceConfigData(formData));
                setTimeout(() => {
                  dispatch(getInterfaceConfigData(n.data.deviceId));
                }, 2000);
              }
            }
            return n;
          });
        },
        [setNodes]
      );
    } else {
      console.log("Starts with F");
      setNodes(
        (nds) => {
          return nds.map((n) => {
            if (n.id === newConnection.source) {
              if (
                oldEdge.sourceHandle === "a" &&
                newConnection.sourceHandle === "b"
              ) {
                // backup to primary
                n.data.mappedPorts.to = n.data.mappedPorts.backup2;
                n.data.mappedPorts.backup2 = "";
              } else {
                // primary to backup
                n.data.mappedPorts.backup2 = n.data.mappedPorts.to;
                n.data.mappedPorts.to = "";
              }
              if (
                n.data.mapName.length > 0 &&
                n.data.mappedPorts.to.length == 0
              ) {
                // delete map
                // set map config
                // set interface config
                let deleteMapFormData = {
                  deviceId: "",
                  connectionName: "",
                };
                deleteMapFormData.deviceId = n.data.deviceId;
                deleteMapFormData.connectionName = n.data.mapName;
                dispatch(deleteXConnectConfigData(deleteMapFormData));
                let formData1 = {
                  deviceId: n.data.deviceId,
                  connectionName: n.data.mapName,
                  port1: n.data?.mappedPorts?.from,
                  port2: n.data?.mappedPorts?.to,
                  backup1: n.data?.mappedPorts?.backup1,
                  backup2: n.data?.mappedPorts?.backup2,
                  mode: n.data.mapRevertion,
                  isDeleted: true,
                };
                dispatch(setXConnectConfigData(formData1));
                n.data.mapName = "";
                const port2Id = `reactflow__edge-${newConnection.source}${newConnection.sourceHandle}-${newConnection.target}`;
                setEdges((els) => updateEdge(oldEdge, newConnection, els));
                edges.filter((eds) => eds.id != oldEdge.id);
                const updatedEdges = edges.map((eds) => {
                  if (eds.id == oldEdge.id) {
                    return {
                      ...newConnection,
                      markerEnd: {
                        type: "arrow",
                        height: "70",
                        width: "45",
                        color: "blue",
                      },
                      id: port2Id,
                    };
                  } else {
                    return eds;
                  }
                });
                let formData = {
                  deviceId: n.data.deviceId,
                  nodes: nodes,
                  links: updatedEdges,
                };
                console.log(formData);
                dispatch(setInterfaceConfigData(formData));
                setTimeout(() => {
                  dispatch(getInterfaceConfigData(n.data.deviceId));
                }, 2000);
              } else if (
                n.data.mapName.length > 0 &&
                n.data.mappedPorts.from.length > 0 &&
                n.data.mappedPorts.to.length > 0
              ) {
                // show map config popup
                connectingNodeId.current = n.id;
                setModalProps({ section: "xConnect" });
                setShowModal(true);
              } else {
                // set interface config
                setEdges((els) => updateEdge(oldEdge, newConnection, els));
                const port2Id = `reactflow__edge-${newConnection.source}${newConnection.sourceHandle}-${newConnection.target}`;
                edges.filter((eds) => eds.id != oldEdge.id);
                const updatedEdges = edges.map((eds) => {
                  if (eds.id == oldEdge.id) {
                    return {
                      ...newConnection,
                      markerEnd: {
                        type: "arrow",
                        height: "70",
                        width: "45",
                        color: "blue",
                      },
                      id: port2Id,
                    };
                  } else {
                    return eds;
                  }
                });
                let formData = {
                  deviceId: n.data.deviceId,
                  nodes: nodes,
                  links: updatedEdges,
                };
                console.log(formData);
                dispatch(setInterfaceConfigData(formData));
                setTimeout(() => {
                  dispatch(getInterfaceConfigData(n.data.deviceId));
                }, 2000);
              }
            }
            return n;
          });
        },
        [setNodes]
      );
    }
  });

  const [initNodes, setInitNodes] = useState([]);
  const [initEdges, setInitEdges] = useState([]);
  // const initEdges = [];

  const chosenDeviceInfo = (deviceInfo) => {
    setDeviceId(deviceIpAddress);
    setNodes(initNodes);
    setShowDeviceSelection(false);
    setDeviceInfo(deviceInfo);
    dispatch(getInterfaceConfigData(deviceIpAddress));
  };

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const instance = useReactFlow();

  const interfaceDataSet = useSelector(
    (state) => state.Interface_reducer.interfaceData
  );

  console.log(interfaceDataSet);

  const interfaceCoOrdinateDataSet = useSelector(
    (state) => state.XConnect_Reducer.coOrdinateDataSet
  );
  console.log(
    "🚀 ~ file: XConnectSetup.js:1170 ~ DeviceManagentSetupFlow ~ interfaceCoOrdinateDataSet:",
    interfaceCoOrdinateDataSet,
    interfaceCoOrdinateDataSet.statusCode
  );

  const xConnectConfigCreationStatus = useSelector(
    (state) => state.XConnect_Reducer.addMapData
  );
  console.log("🚀 ~ file: XConnectSetup.js:1160 ~ DeviceManagentSetupFlow ~ xConnectConfigCreationStatus:", xConnectConfigCreationStatus)

  useEffect(() => {
    let key = "statusCode";
    if (
      Object.prototype.hasOwnProperty.call(xConnectConfigCreationStatus, key) &&
      xConnectConfigCreationStatus.statusCode === 400
    ) {
      const sourceNode = nodes.find((node) => node.id == connectingNodeId.current)
      if (
        sourceNode?.id.startsWith("f") &&
        sourceNode?.data?.mappedPorts?.from?.length > 0 &&
        sourceNode?.data?.mappedPorts?.to?.length > 0
      ) {
        setEdges((edges) =>
          edges.filter(
            (edge) =>
              edge.source != sourceNode?.id ||
              edge.target != sourceNode?.id
          )
        );
        const updatedEdges = edges.filter((edge) => {
          return ![edge.source, edge.target].includes(
            sourceNode?.id
          );
        });
        let formData = {
          deviceId: sourceNode?.data?.deviceId,
          nodes: nodes,
          links: updatedEdges,
        };
        dispatch(setInterfaceConfigData(formData));
        setTimeout(() => {
          dispatch(getInterfaceConfigData(sourceNode?.data?.deviceId));
        }, 2000);
      }
    }
  }, [xConnectConfigCreationStatus]);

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
      setNodes(interfaceCoOrdinateDataSet.nodes);
      setEdges(
        interfaceCoOrdinateDataSet.links ? interfaceCoOrdinateDataSet.links : []
      );
    }
  }, [interfaceCoOrdinateDataSet]);

  useEffect(() => {
    console.log(deviceIpAddress);
    dispatch(getInterfaceConfigData(deviceIpAddress));
  }, [deviceIpAddress]);

  useEffect(() => {
    postFn();
  }, [interfaceDataSet]);

  const postFn = () => {
    if (interfaceCoOrdinateDataSet.message != "")
      (interfaceDataSet.interfaceList || []).map((interfaces, index) => {
        interfaces["id"] = `E${index}`;
        interfaces.type = "customInterfaceNode";
        interfaces.position = { x: 80, y: index * 75 + 75 };
        interfaces.data = {
          label: interfaces.name,
          size: interfaces.port_speed,
          operationStatus: interfaces.operation_status,
          deviceId: deviceIpAddress,
        };
        interfaces.selectable = true;
        const temp = initNodes;
        temp.push(interfaces);
        // setInitNodes(temp);
        setNodes(temp);
      });
  };

  useEffect(() => {
    console.log(nodes, edges);
  }, [nodes, edges]);

  const addDynamicFilterNode = (e) => {
    onPaneClick(e);
    console.log(e);
    console.log(instance);
    newFilterNode.position.x = e.screenX - 250;
    newFilterNode.position.y = e.screenY - 250;
    setNodes((nds) => [...nds, newFilterNode]);
    const updatedNodes = [...nodes, newFilterNode];
    let formData = {
      deviceId: deviceIpAddress,
      nodes: updatedNodes,
      links: edges,
    };
    console.log(formData);
    dispatch(setInterfaceConfigData(formData));
  };

  useEffect(() => {
    const reactFlowInstance = reactFlowWrapper?.current?.getInstance();
    console.log(reactFlowInstance);

    if (reactFlowInstance) {
      // Access the zoomIn, zoomOut, and fitView functions from the reactFlowInstance
      const { zoomIn, zoomOut, fitView } = reactFlowInstance;

      // Call the fitView function to adjust the initial view
      fitView();

      // Retrieve the default zoom level
      const defaultZoom = reactFlowInstance.transform;
      console.log("Default Zoom Level:", defaultZoom);

      // You can also call zoomIn or zoomOut to adjust the zoom level programmatically
      // Example:
      // zoomIn();
      // zoomOut();
    }
  }, []);

  const onPaneScroll = (event) => {
    // console.log(event);
  };

  // const [interfaceNodes, ups, downs] = [
  //   nodes?.filter((node) => node?.id.startsWith("E")),
  //   nodes?.filter((node) => node?.operation_status?.toLowerCase() == "up"),
  //   nodes?.filter((node) => node?.operation_status?.toLowerCase() == "down"),
  // ];
  // console.log(
  //   "🚀 ~ file: UserManagement.js:122 ~ UserManagement ~ ups, downs:",
  //   interfaceNodes,
  //   ups,
  //   downs
  // );

  return (
    <Fragment>
      <Row
      // style={{
      //   width: "85vw",
      //   height: nodes?.length > 0 ? "100vh" : "",
      //   paddingLeft: "50px",
      //   paddingRight: "50px",
      //   paddingTop: "30px",
      // }}
      >
        <div>
          {/* <div className="d-flex flex-column">
            <Devices
              showDeviceSelection={showDeviceSelection}
              filterDevice={filterDevice}
              setShowDeviceSelection={setShowDeviceSelection}
              chosenDeviceInfo={chosenDeviceInfo}
            />
          </div> */}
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
          {/* {Object.keys(deviceInfo)?.length > 0 && !showDeviceSelection ? ( */}
          <>
            <Row className="mb-3 pb-1">
              <Col xs={12}>
                <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                  <div className="flex-grow-1">
                    <h4 className="fs-18 mb-1">
                      {/* Total Devices ({nodes?.filter(node => node.id.startsWith('E')).length}){" "} */}
                      <Badge color="success" id="reachabledevice">
                        {/* {ups?.length} <i className="ri-arrow-up-line"></i> */}
                      </Badge>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="reachabledevice"
                      >
                        Reachable Devices
                      </UncontrolledTooltip>
                      &nbsp;
                      <Badge color="danger" id="unreachabledevices">
                        {/* {downs?.length} <i className="ri-arrow-down-line"></i> */}
                      </Badge>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="unreachabledevices"
                      >
                        Unreachable Devices
                      </UncontrolledTooltip>
                      &nbsp;
                      <i
                        className="ri-arrow-left-circle-fill label-icon align-middle fs-24 me-1"
                        id="gobacktodevices"
                        onClick={() => {
                          setShowDeviceSelection(true);
                          setInitNodes([]);
                        }}
                      ></i>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="gobacktodevices"
                      >
                        Go back to Devices
                      </UncontrolledTooltip>
                    </h4>
                    {/* <p className="text mb-0 fs-16">
                18 <i className="ri-arrow-up-line fs-20 text-success"></i>, 7
                <i className="ri-arrow-down-line fs-20 text-danger"></i>
              </p> */}
                  </div>
                  <div className="mt-3 mt-lg-0">
                    <form action="#">
                      <Row className="g-3 mb-0 align-items-center">
                        {/* <div className="col-sm-auto">
                    <div className="input-group">
                      <Flatpickr
                        className="form-control border-0 dash-filter-picker shadow"
                        options={{
                          mode: "range",
                          dateFormat: "d M, Y",
                          defaultDate: ["01 Jan 2022", "31 Jan 2022"],
                        }}
                      />
                      <div className="input-group-text bg-primary border-primary text-white">
                        <i className="ri-calendar-2-line"></i>
                      </div>
                    </div>
                  </div> */}
                        <div className="col-auto"></div>
                        {/* <div className="col-auto">
                            <Col className="col-sm">
                              <div className="d-flex justify-content-sm-end">
                                <div className="search-box ms-2">
                                  <input
                                    type="text"
                                    className="form-control search"
                                    placeholder="Search Device id"
                                    id="searchdevicelist"
                                    onChange={() => {}}
                                  />
                                  <i className="ri-search-line search-icon"></i>
                                </div>
                              </div>
                              <UncontrolledTooltip
                                placement="bottom"
                                target="searchdevicelist"
                              >
                                Give Device IP Address to search
                              </UncontrolledTooltip>
                            </Col>
                          </div> */}
                        <div className="col-auto">
                          <button
                            type="button"
                            className="btn btn-primary btn-icon waves-effect waves-light layout-rightside-btn"
                            onClick={props.rightClickBtn}
                            id="tooltipBottom"
                          >
                            <i className="ri-refresh-line"></i>
                          </button>
                          <UncontrolledTooltip
                            placement="bottom"
                            target="tooltipBottom"
                          >
                            Refresh
                          </UncontrolledTooltip>
                        </div>
                      </Row>
                    </form>
                  </div>
                </div>
              </Col>
            </Row>
            <ToastContainer autoClose={false} />
            {/* <div className="d-flex justify-content-end">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setShowDeviceSelection(true);
                    setInitNodes([]);
                  }}
                >
                  Choose Device
                </Button>
              </div> */}
            {nodes?.length > 0 ? (
              <div style={{ width: "100%", height: "80vh" }}>
                <ReactFlowProvider>
                  <div style={{ width: "100%", height: "100%" }}>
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
                      onEdgeUpdate={onEdgeUpdate}
                      onNodeDragStart={onNodeDragStart}
                      onNodeDragStop={onNodeDragStop}
                      onSelectionChange={onSelectionChange}
                      panOnScrollMode={PanOnScrollMode.Vertical}
                      fitView={false}
                      panOnScroll={true}
                      onPaneScroll={onPaneScroll}
                      selectionOnDrag={true}
                      maxZoom={1}
                      minZoom={1}
                    >
                      <Background color="#00000" variant="none" />
                      <Panel position="top-left" style={{ left: "-4vw" }}>
                        Available Interfaces
                      </Panel>
                      <Panel
                        className=""
                        position="top-center"
                        style={{ left: "25vw" }}
                      >
                        Endpoint 1
                      </Panel>
                      <Panel
                        position="top-center"
                        className="d-flex align-items-center"
                        style={{ left: "50vw" }}
                      >
                        X Connect &nbsp;
                        <Button
                          variant="success"
                          size="sm"
                          onClick={addDynamicFilterNode}
                        >
                          <i className="ri-add-line align-bottom me-1"></i> Add
                        </Button>
                      </Panel>
                      <Panel position="top-right">Endpoint 2</Panel>
                    </ReactFlow>
                  </div>
                </ReactFlowProvider>
              </div>
            ) : (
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
            )}
          </>
          {/* ) : (
            ""
          )} */}
          <Modals
            showModal={showModal}
            setShowModal={setShowModal}
            mapData={mapData}
            setMapData={setMapData}
            modalProps={modalProps}
            setModalProps={setModalProps}
            configuringMap={configuringMap}
            configuringRule={configuringRule}
          />
        </div>
      </Row>
    </Fragment>
  );
};

export default function XConnectSetup(props) {
  return (
    <ReactFlowProvider>
      <DeviceManagentSetupFlow />
    </ReactFlowProvider>
  );
}
