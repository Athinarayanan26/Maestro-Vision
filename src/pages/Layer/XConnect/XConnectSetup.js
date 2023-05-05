import React, { useCallback, useState, useRef, useEffect } from "react";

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

import { Button, Row } from "react-bootstrap";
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

const nodeTypes = {
  customInterfaceNode: CustomInterfaceNode,
  customFilterNode: CustomFilterNode,
  parentChildGroupNode: ParentChildGroupNode,
};

let id = 1;
const getId = () => `f${id++}`;
const getParentNodeId = () => `p${id++}`;

const DeviceManagentSetupFlow = (props) => {
  const connectingNodeId = useRef(null);
  const connectedNodeId = useRef(null);
  const selectingEdgeId = useRef(null);
  const draggedNodeId = useRef(null);

  const dispatch = useDispatch();

  const dbNodes = [
    {
      id: "e1",
      type: "customInterfaceNode",
      position: {
        x: 50,
        y: 50,
      },
      data: {
        label: "Ethernet 1",
        size: "10G SFP+",
      },
      selectable: true,
      width: 311,
      height: 81,
    },
    {
      id: "e2",
      type: "customInterfaceNode",
      position: {
        x: 50,
        y: 150,
      },
      data: {
        label: "Ethernet 2",
        size: "10G SFP+",
      },
      width: 314,
      height: 81,
    },
    {
      id: "e3",
      type: "customInterfaceNode",
      position: {
        x: 50,
        y: 250,
      },
      data: {
        label: "Ethernet 3",
        size: "10G SFP+",
      },
      width: 314,
      height: 81,
    },
    {
      id: "e4",
      type: "customInterfaceNode",
      position: {
        x: 50,
        y: 350,
      },
      data: {
        label: "Ethernet 4",
        size: "10G SFP+",
      },
      width: 315,
      height: 81,
    },
    {
      id: "e5",
      type: "customInterfaceNode",
      position: {
        x: 10,
        y: 30,
      },
      data: {
        label: "Ethernet 5",
        size: "10G SFP+",
        oldPosition: {
          x: 50,
          y: 450,
        },
      },
      width: 315,
      height: 81,
      selected: true,
      parentNode: "p24",
      extent: "parent",
      expandParent: true,
    },
    {
      id: "e6",
      type: "customInterfaceNode",
      position: {
        x: 639,
        y: 630,
      },
      data: {
        label: "Ethernet 6",
        size: "10G SFP+",
      },
      width: 315,
      height: 81,
      selected: false,
      positionAbsolute: {
        x: 639,
        y: 630,
      },
      dragging: false,
    },
    {
      id: "e7",
      type: "customInterfaceNode",
      position: {
        x: 10,
        y: 120,
      },
      data: {
        label: "Ethernet 7",
        size: "10G SFP+",
        oldPosition: {
          x: 50,
          y: 550,
        },
      },
      width: 314,
      height: 81,
      selected: true,
      parentNode: "p24",
      extent: "parent",
      expandParent: true,
    },
    {
      id: "e8",
      type: "customInterfaceNode",
      position: {
        x: 10,
        y: 210,
      },
      data: {
        label: "Ethernet 8",
        size: "10G SFP+",
        oldPosition: {
          x: 50,
          y: 650,
        },
      },
      width: 315,
      height: 81,
      selected: true,
      parentNode: "p24",
      extent: "parent",
      expandParent: true,
    },
    {
      id: "f4",
      position: {
        x: 694,
        y: 368,
      },
      data: {
        label: "Filter Map Id : f4",
        mappedPorts: {
          from: ["e2", "e3"],
          to: [
            {
              toolPortGroup: ["e5", "e7", "e8"],
            },
          ],
        },
      },
      type: "customInterfaceNode",
      connectable: true,
      width: 306,
      height: 81,
      selected: false,
      positionAbsolute: {
        x: 694,
        y: 468,
      },
      dragging: false,
    },
    {
      id: "f103",
      position: {
        x: 714,
        y: 175,
      },
      data: {
        label: "Filter Map Id : f103",
        mappedPorts: {
          from: ["e4"],
          to: ["e6"],
        },
      },
      type: "customInterfaceNode",
      connectable: true,
      width: 318,
      height: 81,
      selected: false,
      positionAbsolute: {
        x: 714,
        y: 275,
      },
      dragging: false,
    },
    {
      id: "f13",
      position: {
        x: 529,
        y: -2,
      },
      data: {
        label: "Filter Map Id : f13",
        mappedPorts: {
          from: ["e1"],
          to: [],
        },
      },
      type: "customInterfaceNode",
      connectable: true,
      width: 310,
      height: 81,
      selected: false,
      positionAbsolute: {
        x: 529,
        y: 98,
      },
      dragging: false,
    },
    {
      id: "p24",
      position: {
        x: 50,
        y: 450,
      },
      type: "output",
      targetPosition: "left",
      data: {
        label: "TG 1",
        childNodes: [
          {
            width: 315,
            height: 81,
            id: "e5",
            type: "customInterfaceNode",
            position: {
              x: 50,
              y: 450,
            },
            data: {
              label: "Ethernet 5",
              size: "10G SFP+",
              oldPosition: {
                x: 50,
                y: 450,
              },
            },
            selected: true,
            positionAbsolute: {
              x: 50,
              y: 450,
            },
          },
          {
            width: 314,
            height: 81,
            id: "e7",
            type: "customInterfaceNode",
            position: {
              x: 50,
              y: 550,
            },
            data: {
              label: "Ethernet 7",
              size: "10G SFP+",
              oldPosition: {
                x: 50,
                y: 550,
              },
            },
            selected: true,
            positionAbsolute: {
              x: 50,
              y: 550,
            },
          },
          {
            width: 315,
            height: 81,
            id: "e8",
            type: "customInterfaceNode",
            position: {
              x: 50,
              y: 650,
            },
            data: {
              label: "Ethernet 8",
              size: "10G SFP+",
              oldPosition: {
                x: 50,
                y: 650,
              },
            },
            selected: true,
            positionAbsolute: {
              x: 50,
              y: 650,
            },
          },
        ],
        childNodesId: ["e5", "e7", "e8"],
      },
      style: {
        backgroundColor: "rgba(255, 0, 0, 0.2)",
        width: "330px",
        height: "304px",
        zIndex: "none",
      },
      width: 330,
      height: 304,
    },
  ];
  const dbEdges = [
    {
      id: "f4",
      source: "e2",
      target: "f4",
      markerEnd: {
        type: "arrow",
        height: "50",
        width: "30",
        color: "blue",
      },
    },
    {
      source: "e3",
      sourceHandle: null,
      target: "f4",
      targetHandle: null,
      markerEnd: {
        type: "arrow",
        height: "50",
        width: "30",
        color: "blue",
      },
      id: "reactflow__edge-e3-f4",
    },
    {
      id: "f103",
      source: "e4",
      target: "f103",
      markerEnd: {
        type: "arrow",
        height: "50",
        width: "30",
        color: "blue",
      },
    },
    {
      id: "f13",
      source: "e1",
      target: "f13",
      markerEnd: {
        type: "arrow",
        height: "50",
        width: "30",
        color: "blue",
      },
    },
    {
      source: "f103",
      sourceHandle: null,
      target: "e6",
      targetHandle: null,
      markerEnd: {
        type: "arrow",
        height: "50",
        width: "30",
        color: "blue",
      },
      id: "reactflow__edge-f103-e6",
    },
    {
      source: "f4",
      sourceHandle: null,
      target: "p24",
      targetHandle: null,
      markerEnd: {
        type: "arrow",
        height: "50",
        width: "30",
        color: "blue",
      },
      id: "reactflow__edge-f4-p24",
    },
  ];

  // useEffect(() => {
  //   console.log(edges);
  // }, [edges]);

  // useEffect(() => {
  //   console.log(nodes);
  // }, [nodes]);

  const { mapDataList } = useSelector((state) => ({
    mapDataList: state.PacketProker_reducer.mapDataList,
  }));

  // console.log("mapDataList");
  // console.log(mapDataList);

  useEffect(() => {
    dispatch(getMapData());
    // dispatch(setMapData(1005,{
    //   // 'mapName': e.name,
    //   // 'mapId': e.id,
    //   from: "Ethernet67,Ethernet68",
    //   to: "Ethernet70",
    //   "push-vlan": "20",
    //    }
    //   )
    // )
    //console.log(dispatch(getMapData()));
    //   console.log('testing...');
    //   dispatch(getMapConfigData());
    //   dispatch(setMapConfigData({
    //     "deviceId": "172.1.26.127",
    //     "mapData": "{\"172.1.26.127\":[{\"state\":\"sonic\"},{\"state\":\"sonic\"},{\"state\":\"sonic\"}]}"
    // }));
  }, [dispatch]);

  const onConnect = useCallback((params) => {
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
    if (
      params.source.startsWith("f") &&
      (params.target.startsWith("E") || params.target.startsWith("p"))
    ) {
      let sourceNode;
      nodes.map((node) => {
        if (node.id.includes(params.target)) {
          sourceNode = node;
        }
        if (node.id.includes(params.source)) {
          node.data.mappedPorts.to = sourceNode.name;
          setPorts((current) => [...current, node]);
          if (
            node.data.mappedPorts.from != "" &&
            node.data.mappedPorts.to != ""
          )
            setModalProps({ section: "xConnect" });
          setShowModal(true);
        }
      });
    } else if (params.source.startsWith("E")) {
      let sourceNode;
      nodes.map((node) => {
        if (node.id.includes(params.source)) {
          sourceNode = node;
        }
        if (node.id.includes(params.target)) {
          node.data.mappedPorts.from = sourceNode.name;
          node.data.deviceId = sourceNode.data.deviceId;
          setPorts((current) => [...current, node]);
        }
      });
    } else if (params.source.startsWith("f") && params.target.startsWith("p")) {
      let sourceNode;
      nodes.map((node) => {
        if (node.id.includes(params.source)) {
          sourceNode = node;
        }
        if (node.id.includes(params.source)) {
          node.data.mappedPorts.to.push({
            toolPortGroup: nodes.find((node) => node.id === params.target).data
              .childNodesId,
          });
          setPorts((current) => [...current, node]);
        }
      });
    }
  });

  const id = getId();
  const newFilterNode = {
    id,
    position: { x: 0, y: 0 },
    data: { label: `Filter Map Id : ${id}`, mappedPorts: { from: "", to: "" } },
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
    console.log(event, params);
    connectingNodeId.current = params.nodeId;
    console.log(connectingNodeId.current);
  }, []);

  const onConnectEnd = useCallback((event) => {
    let formData = {
      deviceId: deviceInfo.deviceId,
      nodes: nodes,
      links: edges,
    };
    dispatch(setInterfaceConfigData(formData));
  });

  const [showModal, setShowModal] = useState(false);
  const [modalProps, setModalProps] = useState({ section: "" });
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
  const [filterDevice, setFilterDevice] = useState("ocnos");
  const [deviceInfo, setDeviceInfo] = useState({});

  const onNodeClick = useCallback((event, node) => {
    console.log(event, node);
    connectingNodeId.current = node.id;
    if (
      node.id.startsWith("f") &&
      node.data.mappedPorts.from != "" &&
      node.data.mappedPorts.to != ""
    )
      setModalProps({ section: "xConnect" });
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
    setContextMenuOption(["Delete"]);
    setContext(true);
  });

  const onPaneClick = useCallback((event) => {
    setContext(false);
    console.log(event);
  });

  const handleClick = (n) => {
    setContext(false);
    setgroupOperation(n[0]);
    setPortGroup(true);
    setEdges((eds) => eds.filter((e) => e.id !== selectingEdgeId.current));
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
    console.log(node);
    setPorts([]);
    node.data.childNodes.map((node) => {
      setPorts((current) => [...current, node]);
    });
    connectedNodeId.current = node;
    console.log(event, node);
    setXyPosistion({ x: event.pageX, y: event.pageY });
    event.preventDefault();
    if (node.id.startsWith("p")) {
      setContextMenuOption(["ungroup"]);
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
    if (node.position.x > 900) {
      console.log("Entering");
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
                console.log(i, index);
                console.log(nds[i], nds[index + 1]);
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
    let formData = {
      deviceId: deviceInfo.deviceId,
      nodes: nodes,
      links: edges,
    };
    dispatch(setInterfaceConfigData(formData));
  };

  const onSelectionChange = (nodes, edges) => console.log(nodes, edges);

  const configuringMap = (e) => {
    nodes.map((node) => {
      if (node.id.includes(connectingNodeId.current)) {
        console.log(node, e);
        let formData = {
          deviceId: node.data.deviceId,
          connectionName: e.name,
          port1: node.data.mappedPorts.from,
          port2: node.data.mappedPorts.to,
          backup1: "",
          backup2: "",
          mode: e.revertion,
        };
        console.log(formData);
        dispatch(
          setXConnectConfigData(formData)
        );
        setShowModal(false)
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

  const onEdgeUpdate = useCallback(
    (oldEdge, newConnection) =>
      setEdges((els) => updateEdge(oldEdge, newConnection, els)),
    []
  );

  const [initNodes, setInitNodes] = useState([]);
  const initEdges = [];

  const chosenDeviceInfo = (event, deviceInfo) => {
    setNodes(initNodes);
    setShowDeviceSelection(false);
    setDeviceInfo(deviceInfo);
    dispatch(getInterfaceData(deviceInfo.deviceId));
  };

  const interfaceDataSet = useSelector(
    (state) => state.Interface_reducer.interfaceData
  );

  useEffect(() => {
    postFn();
  }, [interfaceDataSet]);

  const postFn = () => {
    (interfaceDataSet || []).map((interfaces, index) => {
      interfaces["id"] = `E${index}`;
      interfaces.type = "customInterfaceNode";
      interfaces.position = { x: 50, y: index * 100 + 75 };
      interfaces.data = {
        label: interfaces.name,
        size: interfaces.port_speed,
        operationStatus: interfaces.operation_status,
        deviceId: deviceInfo.deviceId,
      };
      interfaces.selectable = true;
      const temp = initNodes;
      temp.push(interfaces);
      setInitNodes(temp);
    });
  };

  const [nodes, setNodes, onNodesChange] = useNodesState(initNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initEdges);
  const instance = useReactFlow();

  useEffect(() => {
    console.log(nodes, edges);
  }, [nodes, edges]);

  const coOrdinatesUpdate = () => {
    console.log(nodes, edges);
  }

  const addDynamicFilterNode = (e) => {
    console.log(e);
    newFilterNode.position.x = e.screenX - 250;
    newFilterNode.position.y = e.screenY - 250;
    setNodes((nds) => nds.concat(newFilterNode));
    coOrdinatesUpdate();
    // setInterval(() => {
      let formData = {
        deviceId: deviceInfo.deviceId,
        nodes: nodes,
        links: edges,
      };
      dispatch(setInterfaceConfigData(formData));
    // }, 3000);
  };

  return (
    <Row
      style={{
        width: "85vw",
        height: initNodes.length > 0 ? "100vh" : "",
        paddingLeft: "50px",
        paddingRight: "50px",
        paddingTop: "30px",
      }}
    >
      <div className="d-flex flex-column">
        <Devices
          showDeviceSelection={showDeviceSelection}
          filterDevice={filterDevice}
          setShowDeviceSelection={setShowDeviceSelection}
          chosenDeviceInfo={chosenDeviceInfo}
        />
      </div>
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
      {Object.keys(deviceInfo).length > 0 && !showDeviceSelection ? (
        <>
          <div className="d-flex justify-content-end">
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
          </div>
          <p>{initNodes.length > 0}</p>
          {initNodes.length > 0 ? (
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
                zoomOnScroll={false}
                onPaneClick={onPaneClick}
                onEdgeContextMenu={onEdgeContextMenu}
                onEdgeUpdate={onEdgeUpdate}
                onNodeDragStart={onNodeDragStart}
                onNodeDragStop={onNodeDragStop}
                onSelectionChange={onSelectionChange}
                panOnScrollMode={PanOnScrollMode.Vertical}
              >
                <Background color="#00000" variant="none" />
                <Panel className="" position="top-left">
                  Endpoint 1
                </Panel>
                <Panel
                  position="top-center"
                  className="d-flex align-items-center"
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
            </ReactFlowProvider>
          ) : (
            <p>False block</p>
          )}
        </>
      ) : (
        ""
      )}
      <Modals
        showModal={showModal}
        setShowModal={setShowModal}
        modalProps={modalProps}
        setModalProps={setModalProps}
        configuringMap={configuringMap}
        configuringRule={configuringRule}
      />
    </Row>
  );
};

export default function XConnectSetup(props) {
  return (
    <ReactFlowProvider>
      <DeviceManagentSetupFlow />
    </ReactFlowProvider>
  );
}
