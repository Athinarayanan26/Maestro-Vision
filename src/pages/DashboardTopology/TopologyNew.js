import { useEffect, useRef, useState } from "react";
import G6 from "@antv/g6";
import Router from "../../assets/images/pngwing.com.png";
import RouterSelected from "../../assets/images/YellowRouter__2_-removebg-preview.png";
import { AiOutlineFullscreenExit } from "react-icons/ai";
import { BiSolidToggleLeft, BiSolidToggleRight } from "react-icons/bi";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GET_TOPOLOGY, PRO_DEVICE_LIST_URL } from "../../helpers/url_helper";
import "./TopologyViewer.css";
import { getRandomColor } from "../../helpers/function";
import { APIClient } from "../../helpers/api_helper";
import Loader from "../../Components/Common/Loader";

const api = new APIClient();

const Graph = () => {
  const navigate = useNavigate();
  const [showLabels, setShowLabels] = useState(true);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [showNeighborOnlyNodes, setShowNeighborOnlyNodes] = useState(true);
  const [lldpData, setLldpData] = useState([]);
  const [lldpList, setLldpList] = useState([]);
  const [devicesList, setDeviceList] = useState([]);
  const [isGraphReady, setIsGraphReady] = useState(false);
  const ref = useRef(null);
  const graphRef = useRef(null);
  const graphInitialized = useRef(false);
  const containerRef = useRef(null);
  const showLabelsRef = useRef(showLabels);
  const hasFetched = useRef(false);
  const hasFetchedLLDP = useRef(false);
  const [isLoading, setIsLoading] = useState(false);

  const isGraphAvailable = () => {
    return (
      graphRef.current &&
      isGraphReady &&
      typeof graphRef.current.getNodes === "function" &&
      typeof graphRef.current.getEdges === "function" &&
      graphRef.current.getNodes() &&
      graphRef.current.getEdges()
    );
  };

  // Enhanced safeGraphOperation
  const safeGraphOperation = (callback) => {
    return (...args) => {
      if (isGraphAvailable()) {
        try {
          const nodes = graphRef.current.getNodes();
          const edges = graphRef.current.getEdges();

          if (!nodes || !edges || nodes.length === 0 || edges.length === 0) {
            console.warn("Graph data not available for operation");
            return;
          }

          callback(...args);
        } catch (error) {
          console.error("Graph operation error:", error);
        }
      }
    };
  };

  useEffect(() => {
    showLabelsRef.current = showLabels;

    // Update labels on existing graph if available
    if (isGraphAvailable()) {
      const nodes = graphRef?.current?.getNodes();
      nodes?.forEach((node) => {
        graphRef?.current?.updateItem(node, {
          labelCfg: {
            style: {
              opacity: showLabels ? 1 : 0,
            },
          },
        });
      });
    }
  }, [showLabels]);

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchDevicesData();
      fetchLLDPData();
    }
  }, []);

  const fetchDevicesData = async () => {
    try {
      const paginatedRequest = {
        pageNo: 1,
        pageSize: 1000,
        sortOrder: "ASC",
      };

      const allDevicesResponse = await api.create(
        PRO_DEVICE_LIST_URL,
        paginatedRequest
      );

      let temp = [
        ...allDevicesResponse.deviceListResponseDTO,
        ...allDevicesResponse.deviceResponseDTO,
      ];

      setDeviceList(() => temp);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (Array.isArray(devicesList) && Array.isArray(lldpList)) {
      const temp = lldpList?.map((item) => {
        const match = devicesList?.find(
          (device) =>
            String(device?.deviceId).trim() === String(item?.deviceId).trim()
        );
        return {
          ...item,
          osVersion: match ? match.osVersion : null,
        };
      });

      setLldpData(temp);
    }
  }, [devicesList, lldpList]);

  const fetchLLDPData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(GET_TOPOLOGY);
      if (Array.isArray(response)) {
        setLldpList(response);
        setIsLoading(false);
      } else {
        console.warn("Unexpected LLDP data format:", response.data);
        setLldpList([]);
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error fetching LLDP data:", error);
      setLldpList([]);
      setIsLoading(false);
    }
  };

  const isNeighborOnlyNode = (nodeId) => {
    return !lldpData?.some((device) => device?.deviceId === nodeId);
  };

  const handleZoomIn = () => {
    if (!isGraphAvailable() || !ref.current) return;
    const current = graphRef.current.getZoom();
    const center = {
      x: ref.current.offsetWidth / 2,
      y: ref.current.offsetHeight / 2,
    };
    graphRef.current.zoomTo(current * 1.2, center);
  };

  const handleZoomOut = () => {
    if (!isGraphAvailable() || !ref.current) return;
    const current = graphRef.current.getZoom();
    const center = {
      x: ref.current.offsetWidth / 2,
      y: ref.current.offsetHeight / 2,
    };
    graphRef.current.zoomTo(current * 0.8, center);
  };

  const handleFitView = () => {
    if (!isGraphAvailable()) return;
    graphRef.current.fitView();
  };

  // Enhanced useEffect for initial fitView - this ensures fitView happens automatically
  useEffect(() => {
    if (isGraphReady && graphRef.current) {
      // Multiple fitView attempts to ensure it works on initial render
      const applyFitView = () => {
        if (graphRef.current && typeof graphRef.current.fitView === 'function') {
          try {
            graphRef.current.fitView();
          } catch (error) {
            console.warn('FitView attempt failed:', error);
          }
        }
      };

      // Immediate attempt
      applyFitView();

      // Backup attempts with different timings
      const timeouts = [100, 300, 500, 1000];
      timeouts.forEach(delay => {
        setTimeout(applyFitView, delay);
      });
    }
  }, [isGraphReady]); // Trigger when graph becomes ready

  const isMainDevice = (nodeId) => {
    return lldpData?.some((device) => device?.deviceId === nodeId);
  };

  useEffect(() => {
    let isMounted = true;

    if (
      Array.isArray(lldpData) &&
      lldpData?.length > 0 &&
      !graphRef.current &&
      !graphInitialized.current &&
      ref.current &&
      isMounted
    ) {
      if (!lldpData || lldpData.length === 0) {
        return;
      }

      graphInitialized.current = true;
      const nodes = new Set();
      const validNodes = [];
      const edges = [];
      const connectionMap = new Map();

      // Process LLDP data
      lldpData?.forEach((device) => {
        if (!device?.deviceId) return;

        const nodeLabel = `${device?.deviceId} (${
          device?.systemName || "Unknown"
        })`;

        const nodeData = {
          id: device?.deviceId,
          label: nodeLabel,
          isMainDevice: true,
          systemName: device?.systemName,
          deviceId: device?.deviceId,
          osVersion: device?.osVersion,
        };

        nodes.add(nodeData);
        validNodes.push(nodeData);

        device?.lldp?.forEach((interfaceitem) => {
          interfaceitem?.neighborsList?.forEach((neighbor) => {
            const neighborLabel = `${neighbor?.state?.managementAddress} (${neighbor?.state?.systemName})`;
            nodes?.add({
              id: neighbor?.state?.managementAddress,
              label: neighborLabel,
              isMainDevice: false,
              systemName: neighbor?.state?.systemName,
              deviceId: neighbor?.state?.managementAddress,
              osVersion: device?.osVersion,
            });

            const sourceId = device?.deviceId;
            const targetId = neighbor?.state?.managementAddress;
            const connectionKey = [sourceId, targetId].sort().join("-");
            const label = `${sourceId}(${interfaceitem?.name})â†'${targetId}(${neighbor?.state?.portDescription})`;

            if (!connectionMap.has(connectionKey)) {
              connectionMap.set(connectionKey, {
                connections: [],
                count: 0,
              });
            }

            const connection = connectionMap.get(connectionKey);
            connection.connections.push({
              source: sourceId,
              target: targetId,
              label: label,
            });
            connection.count++;
          });
        });
      });

      // Process connections to create edges
      connectionMap?.forEach(({ connections }, key) => {
        const normalizedPaths = connections.map((conn) => {
          const [intf1, intf2] = conn.label.split("-");
          return [intf1, intf2].sort().join("-");
        });

        const uniquePaths = new Set(normalizedPaths);
        if (uniquePaths.size === 1) {
          edges.push({
            ...connections[0],
            interfaceInfo: connections[0].label,
            type: "line",
            label: "",
            style: {
              stroke: getRandomColor(),
              lineWidth: 6,
            },
          });
        } else {
          connections.forEach((conn) => {
            edges.push({
              ...conn,
              interfaceInfo: conn.label,
              type: "quadratic",
              label: "",
              style: {
                stroke: getRandomColor(),
                lineWidth: 6,
              },
            });
          });
        }
      });

      const data = {
        nodes: Array.from(nodes),
        edges,
      };

      const connectedNodeIds = new Set();
      edges.forEach((edge) => {
        connectedNodeIds.add(edge.source);
        connectedNodeIds.add(edge.target);
      });
      const connectedNodes = [];
      const disconnectedNodes = [];
      nodes?.forEach((node) => {
        if (connectedNodeIds.has(node.id)) {
          connectedNodes.push({ ...node });
        } else {
          disconnectedNodes.push({ ...node });
        }
      });

      const maxX =
        connectedNodes.length > 0
          ? Math.max(...connectedNodes.map((n) => n.x || 0))
          : 0;
      disconnectedNodes.forEach((node, index) => {
        node.x = maxX + 200;
        node.y = index * 100;
      });

      const finalNodes = [...connectedNodes, ...disconnectedNodes];
      const finalEdges = [...edges];

      const width = ref.current.scrollWidth;
      const height = ref.current.scrollHeight || 500;

      graphRef.current = new G6.Graph({
        container: ref.current,
        width,
        height,
        fitView: true,
        linkCenter: true,
        minZoom: 0.1,
        modes: {
          default: ["drag-canvas", "drag-node", "zoom-canvas", "brush-select"],
        },
        layout: {
          type: "force",
          rankdir: "LR",
          preventOverlap: true,
          nodeSpacing: 90,
          linkDistance: 200,
          nodeStrength: -100,
          edgeStrength: 0.3,
          gravity: 0.5,
          alpha: 0.9,
          alphaDecay: 0.01,
          alphaMin: 0.001,
          forceSimulation: null,
          clustering: false,
          workerEnabled: true,
          coulombDisScale: 0.005,
          damping: 0.9,
          maxSpeed: 1000,
          minMovement: 0.1,
          onTick: () => {
            if (!isGraphAvailable()) return;
            const nodes = graphRef?.current?.getNodes();
            nodes?.forEach((node) => {
              const model = node?.getModel();
              if (lldpData?.some((device) => device?.deviceId === model?.id)) {
                const dx = width / 2 - model.x;
                const dy = height / 2 - model.y;
                model.x += dx * 0.02;
                model.y += dy * 0.02;
              }
            });
          },
        },
        defaultNode: {
          type: "image",
          img: Router,
          size: 200,
          style: {
            cursor: "pointer",
          },
          labelCfg: {
            position: "bottom",
            offset: 10,
            style: {
              fill: "#595959",
              fontSize: 25,
              opacity: showLabelsRef.current ? 1 : 0,
            },
          },
        },
        defaultEdge: {
          type: "quadratic",
          style: {
            stroke: getRandomColor(),
            lineWidth: 6,
          },
        },
      });

      // graphRef.current.data({ nodes: finalNodes, edges: finalEdges });
      if (graphRef.current && finalNodes && finalEdges) {
        graphRef.current.data({ nodes: finalNodes, edges: finalEdges });
      }

      // Event handlers with better error handling
      graphRef.current.on(
        "node:mouseenter",
        safeGraphOperation((evt) => {
          const { item } = evt;
          const model = item.getModel();
          const tooltip = document.createElement("div");

          Object.assign(tooltip.style, {
            position: "absolute",
            backgroundColor: "#ffffff",
            color: "#333333",
            padding: "8px 12px",
            borderRadius: "4px",
            fontSize: "11px",
            boxShadow: "rgba(149, 157, 165, 0.2) 0px 4px 12px",
            zIndex: "1000",
            pointerEvents: "none",
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
            lineHeight: "1.3",
            maxWidth: "250px",
            border: "1px solid #eaeaea",
            transition: "opacity 0.2s ease-in-out",
          });

          let deviceData = lldpData?.find(
            (device) => device?.deviceId === model?.id
          );

          if (!deviceData) {
            lldpData?.forEach((device) => {
              device?.lldp?.forEach((interfaceitem) => {
                interfaceitem?.neighborsList?.forEach((neighbor) => {
                  if (neighbor?.state?.managementAddress === model.id) {
                    deviceData = {
                      deviceId: neighbor?.state?.managementAddress,
                      systemName: neighbor?.state?.systemName,
                      systemDescription: neighbor?.state?.systemDescription,
                      version: neighbor?.state?.version,
                      platform: neighbor?.state?.systemModel,
                    };
                  }
                });
              });
            });
          } else {
            deviceData = {
              ...deviceData,
              platform: deviceData?.systemModel,
            };
          }

          if (deviceData) {
            tooltip.innerHTML = `
            <div style="margin-bottom: 6px; font-weight: 500; color: #1f1f1f; border-bottom: 1px solid #eaeaea; padding-bottom: 4px;">
              Device Details ${
                isMainDevice(model.id)
                  ? '<span style="color: #1890ff">(Click to manage)</span>'
                  : ""
              }
            </div>
            <div style="display: grid; gap: 4px;">
              <div style="display: flex; gap: 8px;">
                <span style="color: #666666; min-width: 70px;">IP:</span>
                <span style="color: #1f1f1f">${deviceData.deviceId}</span>
              </div>
              <div style="display: flex; gap: 8px;">
                <span style="color: #666666; min-width: 70px;">Hostname:</span>
                <span style="color: #1f1f1f">${deviceData.systemName}</span>
              </div>
              <div style="display: flex; gap: 8px;">
                <span style="color: #666666; min-width: 70px;">Platform:</span>
                <span style="color: #1f1f1f">${deviceData.platform}</span>
              </div>
              <div style="display: flex; gap: 8px;">
                <span style="color: #666666; min-width: 70px;">Version:</span>
                <span style="color: #1f1f1f">${deviceData.version}</span>
              </div>
            </div>
          `;

            document.body.appendChild(tooltip);
            const x = evt.canvasX;
            const y = evt.canvasY;
            tooltip.style.left = `${x + 90}px`;
            tooltip.style.top = `${y + 90}px`;

            item.set("tooltip", tooltip);
          }

          // Highlight logic
          const graph = graphRef.current;
          if (!graph) return;

          graph.getNodes().forEach((node) => {
            graph.updateItem(node, {
              img: Router,
              style: { opacity: 0.2 },
              labelCfg: { style: { opacity: 0 } },
            });
          });

          graph.getEdges().forEach((edge) => {
            graph.updateItem(edge, { style: { opacity: 0.2 } });
          });

          graph.updateItem(item, {
            img: RouterSelected,
            style: { opacity: 1 },
            labelCfg: { style: { opacity: showLabelsRef.current ? 1 : 0 } },
          });

          const edges = graph.getEdges().filter((edge) => {
            const source = edge.getModel().source;
            const target = edge.getModel().target;
            return source === model.id || target === model.id;
          });

          edges.forEach((edge) => {
            graph.updateItem(edge, { style: { opacity: 1 } });

            const source = graph.findById(edge.getModel().source);
            const target = graph.findById(edge.getModel().target);

            if (source && source !== item) {
              graph.updateItem(source, {
                img: Router,
                style: { opacity: 1 },
                labelCfg: { style: { opacity: showLabelsRef.current ? 1 : 0 } },
              });
            }

            if (target && target !== item) {
              graph.updateItem(target, {
                img: Router,
                style: { opacity: 1 },
                labelCfg: { style: { opacity: showLabelsRef.current ? 1 : 0 } },
              });
            }
          });
        })
      );

      graphRef.current.on(
        "node:mouseleave",
        safeGraphOperation((evt) => {
          const { item } = evt;
          const tooltip = item.get("tooltip");
          if (tooltip) {
            document.body.removeChild(tooltip);
            item.set("tooltip", null);
          }

          const graph = graphRef.current;
          if (!graph) return;

          graph.getNodes().forEach((node) => {
            graph.updateItem(node, {
              img: Router,
              style: { opacity: 1 },
              labelCfg: { style: { opacity: showLabelsRef.current ? 1 : 0 } },
            });
          });

          graph.getEdges().forEach((edge) => {
            graph.updateItem(edge, { style: { opacity: 1 } });
          });

          if (selectedDevice) {
            const selectedNode = graph.findById(selectedDevice);
            if (selectedNode) {
              graph.updateItem(selectedNode, {
                img: RouterSelected,
                style: { opacity: 1 },
                labelCfg: { style: { opacity: showLabelsRef.current ? 1 : 0 } },
              });
            }
          }
        })
      );

      graphRef.current.on(
        "edge:mouseenter",
        safeGraphOperation((evt) => {
          const { item } = evt;
          const model = item.getModel();
          const tooltip = document.createElement("div");

          Object.assign(tooltip.style, {
            position: "absolute",
            backgroundColor: "#ffffff",
            color: "#333333",
            padding: "8px 10px",
            borderRadius: "4px",
            fontSize: "11px",
            boxShadow: "rgba(149, 157, 165, 0.2) 0px 4px 12px",
            zIndex: "1000",
            pointerEvents: "none",
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
            lineHeight: "1.3",
            maxWidth: "700px",
            border: "1px solid #eaeaea",
            transition: "opacity 0.2s ease-in-out",
          });

          tooltip.innerHTML = `<div style="color: #1f1f1f">${model.interfaceInfo}</div>`;
          document.body.appendChild(tooltip);

          const x = evt.canvasX;
          const y = evt.canvasY;
          tooltip.style.left = `${x + 50}px`;
          tooltip.style.top = `${y + 50}px`;

          item.set("tooltip", tooltip);
        })
      );

      graphRef.current.on(
        "edge:mouseleave",
        safeGraphOperation((evt) => {
          const { item } = evt;
          const tooltip = item.get("tooltip");
          if (tooltip) {
            document.body.removeChild(tooltip);
            item.set("tooltip", null);
          }
        })
      );

      graphRef.current.on(
        "node:click",
        safeGraphOperation((evt) => {
          const { item } = evt;
          const model = item.getModel();

          const tooltip = item.get("tooltip");
          if (tooltip && tooltip.parentNode) {
            tooltip.parentNode.removeChild(tooltip);
            item.set("tooltip", null);
          }

          if (isMainDevice(model.id)) {
            navigate(`/device/${model.id}/${model.osVersion}`);
          }
        })
      );

      // Render the graph
      graphRef.current.render();

      // Enhanced afterrender event - this ensures fitView happens after rendering
      graphRef.current.on("afterrender", () => {
        if (isMounted && graphRef.current) {
          setIsGraphReady(true);
          
          // Apply fitView immediately after rendering
          try {
            graphRef.current.fitView();
          } catch (error) {
            console.warn('Initial fitView after render failed:', error);
          }
          
          // Backup fitView attempts to ensure it works
          setTimeout(() => {
            if (graphRef.current && typeof graphRef.current.fitView === 'function') {
              graphRef.current.fitView();
            }
          }, 100);
          
          setTimeout(() => {
            if (graphRef.current && typeof graphRef.current.fitView === 'function') {
              graphRef.current.fitView();
            }
          }, 500);
        }
      });

      // Enhanced afterlayout event - this ensures fitView happens after layout completes
      graphRef.current.on("afterlayout", () => {
        if (isMounted && isGraphAvailable()) {
          // Apply fitView after layout is complete
          setTimeout(() => {
            if (graphRef.current && typeof graphRef.current.fitView === 'function') {
              try {
                graphRef.current.fitView();
              } catch (error) {
                console.warn('Layout fitView failed:', error);
              }
            }
          }, 200);
        }
      });
    }

    return () => {
      isMounted = false;
      setIsGraphReady(false);

      if (graphRef.current) {
        try {
          graphRef.current.off();
          graphRef.current.destroy();
        } catch (error) {
          console.warn("Error during graph cleanup:", error);
        } finally {
          graphRef.current = null;
          graphInitialized.current = false;
        }
      }
    };
  }, [lldpData]);

  const highlightNode = (nodeId) => {
    if (!isGraphAvailable()) return;

    const graph = graphRef.current;
    const nodes = graph?.getNodes?.() || [];
    const edges = graph?.getEdges?.() || [];

    if (nodes.length === 0 || edges.length === 0) return;

    if (nodeId === "all") {
      nodes?.forEach((node) => {
        graph.updateItem(node, {
          visible: true,
          img: Router,
          style: { opacity: 1 },
          labelCfg: { style: { opacity: showLabels ? 1 : 0 } },
        });
      });

      edges.forEach((edge) => {
        graph.updateItem(edge, {
          visible: true,
          style: { opacity: 1 },
        });
      });
      return;
    }

    nodes?.forEach((node) => {
      graph.updateItem(node, { visible: false });
    });

    edges.forEach((edge) => {
      graph.updateItem(edge, { visible: false });
    });

    const selectedNode = graph.findById(nodeId);
    if (selectedNode) {
      graph.updateItem(selectedNode, {
        visible: true,
        img: RouterSelected,
        style: { opacity: 1 },
        labelCfg: { style: { opacity: showLabels ? 1 : 0 } },
      });

      edges.forEach((edge) => {
        const model = edge.getModel();
        if (model.source === nodeId || model.target === nodeId) {
          graph.updateItem(edge, {
            visible: true,
            style: { opacity: 1 },
          });

          const connectedNodeId =
            model.source === nodeId ? model.target : model.source;
          const connectedNode = graph.findById(connectedNodeId);
          if (connectedNode) {
            graph.updateItem(connectedNode, {
              visible: true,
              img: Router,
              style: { opacity: 1 },
              labelCfg: { style: { opacity: showLabels ? 1 : 0 } },
            });
          }
        }
      });
    }
  };

  useEffect(() => {
    if (!isGraphAvailable()) return;

    const graph = graphRef.current;
    const nodes = graph?.getNodes?.() || [];
    const edges = graph?.getEdges?.() || [];

    if (nodes.length === 0 || edges.length === 0) return;

    if (selectedDevice && selectedDevice !== "all") {
      const selectedNodeEdges = edges.filter((edge) => {
        const model = edge.getModel();
        return (
          model.source === selectedDevice || model.target === selectedDevice
        );
      });

      const connectedNodeIds = new Set();
      selectedNodeEdges.forEach((edge) => {
        const model = edge.getModel();
        if (model.source === selectedDevice) {
          connectedNodeIds.add(model.target);
        } else {
          connectedNodeIds.add(model.source);
        }
      });

      nodes?.forEach((node) => {
        const nodeId = node?.getModel().id;
        const isNeighbor = connectedNodeIds.has(nodeId);
        const isSelected = nodeId === selectedDevice;
        const isNeighborNode = isNeighborOnlyNode(nodeId);

        graph.updateItem(node, {
          visible:
            isSelected ||
            (isNeighbor && (!isNeighborNode || showNeighborOnlyNodes)),
        });
      });

      edges.forEach((edge) => {
        const model = edge.getModel();
        const isConnectedToSelected =
          model.source === selectedDevice || model.target === selectedDevice;
        const isNeighborEdge =
          isNeighborOnlyNode(model.source) || isNeighborOnlyNode(model.target);

        graph.updateItem(edge, {
          visible:
            isConnectedToSelected && (!isNeighborEdge || showNeighborOnlyNodes),
        });
      });
    } else {
      nodes?.forEach((node) => {
        const nodeId = node?.getModel().id;
        const isMainDevice = !isNeighborOnlyNode(nodeId);

        graph.updateItem(node, {
          visible: isMainDevice || showNeighborOnlyNodes,
        });
      });

      edges.forEach((edge) => {
        const model = edge.getModel();
        const hasNeighborNode =
          isNeighborOnlyNode(model.source) || isNeighborOnlyNode(model.target);

        graph.updateItem(edge, {
          visible: !hasNeighborNode || showNeighborOnlyNodes,
        });
      });
    }
  }, [showNeighborOnlyNodes, selectedDevice, isGraphReady]);

  if (isLoading) {
    return (
      <div ref={containerRef} className="containers">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            fontSize: "18px",
            color: "#595959",
          }}
        >
          <Loader />
        </div>
      </div>
    );
  }

  if (!lldpData || !Array.isArray(lldpData) || lldpData.length === 0) {
    return (
      <div ref={containerRef} className="containers">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            fontSize: "18px",
            color: "#595959",
          }}
        >
          No topology data available
        </div>
      </div>
    );
  }
  return (
    <div ref={containerRef} className="containers kkk">
      <div className="controls-container">
        <select
          className="device-select"
          value={selectedDevice || ""}
          onChange={(e) => {
            const value = e.target.value;
            setSelectedDevice(value);
            if (value) {
              highlightNode(value);
            }
          }}
        >
          <option value="all">All Devices</option>
          {lldpData?.map((device) => (
            <option key={device?.deviceId} value={device?.deviceId}>
              {`${device?.deviceId} (${device?.systemName})`}
            </option>
          ))}
        </select>

        <button
          onClick={() => setShowNeighborOnlyNodes(!showNeighborOnlyNodes)}
          className="toggle-button"
          title={
            showNeighborOnlyNodes
              ? "Hide Neighbor-only Devices"
              : "Show Neighbor-only Devices"
          }
        >
          {showNeighborOnlyNodes ? (
            <BiSolidToggleRight size={35} color="#1890ff" />
          ) : (
            <BiSolidToggleLeft size={35} color="#595959" />
          )}
          <span style={{ fontSize: "14px", color: "#595959" }}>
            {showNeighborOnlyNodes ? "Hide Neighbors" : "Show Neighbors"}
          </span>
        </button>

        <button
          onClick={() => setShowLabels(!showLabels)}
          className="toggle-button"
          title={showLabels ? "Hide Labels" : "Show Labels"}
        >
          {showLabels ? (
            <BiSolidToggleRight size={35} color="#1890ff" />
          ) : (
            <BiSolidToggleLeft size={35} color="#595959" />
          )}
          <span style={{ fontSize: "14px", color: "#595959" }}>
            {showLabels ? "Hide Labels" : "Show Labels"}
          </span>
        </button>
      </div>

      <div ref={ref} style={{ width: "100%", height: "100%" }} />

      <div className="toolbar">
        <button
          onClick={handleZoomIn}
          className="toolbar-button"
          title="Zoom In"
        >
          +
        </button>
        <button
          onClick={handleZoomOut}
          className="toolbar-button"
          title="Zoom Out"
        >
          -
        </button>
        <button
          onClick={handleFitView}
          className="toolbar-button"
          title="Fit View"
        >
          <AiOutlineFullscreenExit size={20} />
        </button>
      </div>
    </div>
  );
};

export default Graph;