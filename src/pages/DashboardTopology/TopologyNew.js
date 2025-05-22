import { useEffect, useRef, useState } from "react";
import G6 from "@antv/g6";
import Router from "../../assets/images/pngwing.com.png";
import RouterSelected from "../../assets/images/YellowRouter__2_-removebg-preview.png";
import { AiOutlineFullscreenExit } from "react-icons/ai";
import { BiSolidToggleLeft, BiSolidToggleRight } from "react-icons/bi";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GET_TOPOLOGY } from "../../helpers/url_helper";
import "./TopologyViewer.css";
import { getRandomColor } from "../../helpers/function";

const Graph = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const graphRef = useRef(null);
  const [showLabels, setShowLabels] = useState(true);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [parsedNodes, setParsedNodes] = useState([]);
  const [showNeighborOnlyNodes, setShowNeighborOnlyNodes] = useState(true);
  const [lldpData, setLldpData] = useState([]); // New state for LLDP data
  const graphInitialized = useRef(false);
  const containerRef = useRef(null);
  const showLabelsRef = useRef(showLabels);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchLLDPData();
    }
  }, []);

  const fetchLLDPData = async () => {
    try {
      const response = await axios.get(GET_TOPOLOGY);
      setLldpData(response);
    } catch (error) {
      console.error("Error fetching LLDP data:", error);
      // Optionally handle error state here
    }
  };

  const isNeighborOnlyNode = (nodeId) => {
    // Return true if the nodeId is NOT in the main deviceId list
    return !lldpData.some((device) => device.deviceId === nodeId);
  };

  const handleZoomIn = () => {
    if (graphRef.current) {
      const current = graphRef.current.getZoom();
      const center = {
        x: ref.current.offsetWidth / 2,
        y: ref.current.offsetHeight / 2,
      };
      graphRef.current.zoomTo(current * 1.2, center);
    }
  };

  const handleZoomOut = () => {
    if (graphRef.current) {
      const current = graphRef.current.getZoom();
      const center = {
        x: ref.current.offsetWidth / 2,
        y: ref.current.offsetHeight / 2,
      };
      graphRef.current.zoomTo(current * 0.8, center);
    }
  };

  const handleFitView = () => {
    if (graphRef.current) {
      graphRef.current.fitView();
    }
  };

  useEffect(() => {
    if (graphRef.current) {
      const graph = graphRef.current;
      const nodes = graph.getNodes();

      nodes.forEach((node) => {
        graph.updateItem(node, {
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
    showLabelsRef.current = showLabels;
  }, [showLabels]);

  const isMainDevice = (nodeId) => {
    return lldpData.some((device) => device.deviceId === nodeId);
  };

  useEffect(() => {
    if (!graphRef.current && !graphInitialized.current) {
      graphInitialized.current = true;

      const nodes = new Set();

      const edges = [];
      const connectionMap = new Map();

      // Process LLDP data to extract nodes and edges
      lldpData.forEach((device) => {
        const nodeLabel = `${device.deviceId} (${device.systemName})`;
        nodes.add({
          id: device.deviceId,
          label: nodeLabel,
          isMainDevice: true,
          systemName: device.systemName,
          deviceId: device.deviceId,
        });
        device.lldp.forEach((interfaceitem) => {
          interfaceitem.neighborsList.forEach((neighbor) => {
            const neighborLabel = `${neighbor.state.managementAddress} (${neighbor.state.systemName})`;
            nodes.add({
              id: neighbor.state.managementAddress,
              label: neighborLabel,
              isMainDevice: false,
              systemName: neighbor.state.systemName,
              deviceId: neighbor.state.managementAddress,
            });

            // Create a unique key for this connection
            const sourceId = device.deviceId;
            const targetId = neighbor.state.managementAddress;
            const connectionKey = [sourceId, targetId].sort().join("-");
            // Updated label format: sourceIP(sourcePort)-targetIP(targetPort)
            const label = `${sourceId}(${interfaceitem.name})↔${targetId}(${neighbor.state.portDescription})`;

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
      connectionMap.forEach(({ connections }, key) => {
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

      setParsedNodes(Array.from(nodes));

      const data = {
        nodes: Array.from(nodes),
        edges,
      };

      console.log("data", data);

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
        // layout: {
        //   type: 'dagre',
        //   rankdir: 'TB',  // Change from 'TB' to 'LR' for left-to-right layout
        //   align: 'DL',    // Change alignment
        //   nodesep: 140,   // Horizontal separation between nodes
        //   ranksep: 150,   // Vertical separation between ranks
        //   controlPoints: true,
        //   // Sort nodes to ensure source nodes are processed first
        //   sortByCombo: false,
        //   nodeSize: 100,
        //   // Custom node ranking
        //   assign: {
        //     // Assign ranks to ensure source nodes are centered
        //     rankSep: function(node) {
        //       // Check if node is a source node (PacketMaestro)
        //       const isSourceNode = lldpData.some(device => device.deviceId === node.id);
        //       return isSourceNode ? 0 : 1; // Source nodes get rank 0, neighbors get rank 1
        //     }
        //   }
        // },
        // layout: {
        //   type: 'force',
        //   preventOverlap: true,      // Prevent node overlap
        //   nodeSpacing: 300,          // Minimum space between nodes
        //   linkDistance: 200,         // Ideal edge length
        //   nodeStrength: -300,        // Node repulsion strength (-ve for repulsion)
        //   edgeStrength: 0.8,         // Edge elasticity
        //   gravity: 0.1,              // Global gravity pull
        //   alpha: 0.3,                // Force strength (lower means more stable)
        //   alphaDecay: 0.028,         // Cooling rate
        //   alphaMin: 0.001,           // Minimum alpha (stop threshold)
        //   forceSimulation: null,
        //   clustering: true,          // Enable clustering
        //   clusterNodeStrength: 200,  // Cluster center gravity
        //   // Optional: center the source nodes (PacketMaestro)
        //   workerEnabled: true,       // Enable web worker for better performance
        //   // tick: () => {
        //   //   const nodes = graphRef.current.getNodes();
        //   //   nodes.forEach(node => {
        //   //     const model = node.getModel();
        //   //     // If it's a source node (PacketMaestro), try to keep it more centered
        //   //     if (lldpData.some(device => device.deviceId === model.id)) {
        //   //       model.fx = ref.current.scrollWidth / 2;  // Fix X position to center
        //   //       model.fy = ref.current.scrollHeight / 3; // Fix Y position to upper third
        //   //     }
        //   //   });
        //   // }
        // },
        layout: {
          type: "force",
          preventOverlap: true,
          nodeSpacing: 200, // Reduced from 300 to allow more natural clustering
          linkDistance: 200,
          nodeStrength: -100, // Reduced strength to allow more movement
          edgeStrength: 0.3, // Reduced to make edges more elastic
          gravity: 0.5, // Increased gravity to pull nodes together more
          alpha: 0.9, // Increased initial force
          alphaDecay: 0.01, // Slower decay for more movement
          alphaMin: 0.001,
          forceSimulation: null,
          clustering: false, // Disabled clustering for more natural layout
          workerEnabled: true,
          // Add these parameters for better force simulation
          coulombDisScale: 0.005, // Adjust repulsion scaling
          damping: 0.9, // Add damping for smoother movement
          maxSpeed: 1000, // Increased max speed for initial layout
          minMovement: 0.1, // Reduced minimum movement threshold
          // Optional: center the main nodes
          onTick: () => {
            const nodes = graphRef.current.getNodes();
            nodes.forEach((node) => {
              const model = node.getModel();
              if (lldpData.some((device) => device.deviceId === model.id)) {
                // Apply slight centering force to main nodes
                const dx = width / 2 - model.x;
                const dy = height / 2 - model.y;
                model.x += dx * 0.01;
                model.y += dy * 0.01;
              }
            });
          },
        },
        defaultNode: {
          type: "image",
          img: Router,
          size: 200,
          style: {
            cursor: "pointer", // Set a default cursor
          },
          labelCfg: {
            position: "bottom",
            offset: 10,
            style: {
              fill: "#595959",
              fontSize: 25,
              opacity: showLabelsRef.current ? 1 : 0, // Use state to set initial opacity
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

      graphRef.current.on("node:mouseenter", (evt) => {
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

        // Find device data from main devices
        let deviceData = lldpData.find(
          (device) => device.deviceId === model.id
        );

        // If not found in main devices, look for it in neighbors
        if (!deviceData) {
          lldpData.forEach((device) => {
            device.lldp.forEach((interfaceitem) => {
              interfaceitem.neighborsList.forEach((neighbor) => {
                if (neighbor.state.managementAddress === model.id) {
                  deviceData = {
                    deviceId: neighbor.state.managementAddress,
                    systemName: neighbor.state.systemName,
                    systemDescription: neighbor.state.systemDescription,
                    version: neighbor.state.version,
                    platform: neighbor.state.systemModel,
                  };
                }
              });
            });
          });
        } else {
          // For main devices, map the properties correctly
          deviceData = {
            ...deviceData,
            platform: deviceData.systemModel, // Map systemModel to platform for consistency
          };
        }

        if (deviceData) {
          tooltip.innerHTML = `
            <div style="
              margin-bottom: 6px;
              font-weight: 500;
              color: #1f1f1f;
              border-bottom: 1px solid #eaeaea;
              padding-bottom: 4px;
            ">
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
      });

      graphRef.current.on("node:mouseleave", (evt) => {
        const { item } = evt;
        const tooltip = item.get("tooltip");
        if (tooltip) {
          document.body.removeChild(tooltip);
          item.set("tooltip", null);
        }
      });

      graphRef.current.on("node:mouseenter", (evt) => {
        const { item } = evt;
        const model = item.getModel();
        const graph = graphRef.current;

        // Dim all nodes and edges first
        graph.getNodes().forEach((node) => {
          graph.updateItem(node, {
            img: Router,
            style: {
              opacity: 0.2,
            },
            labelCfg: {
              style: {
                opacity: 0,
              },
            },
          });
        });

        graph.getEdges().forEach((edge) => {
          graph.updateItem(edge, {
            style: {
              opacity: 0.2,
            },
          });
        });

        // Highlight the hovered node
        graph.updateItem(item, {
          img: RouterSelected,
          style: {
            opacity: 1,
          },
          labelCfg: {
            style: {
              opacity: showLabelsRef.current ? 1 : 0,
            },
          },
        });

        // Find and highlight connected edges and nodes
        const edges = graph.getEdges().filter((edge) => {
          const source = edge.getModel().source;
          const target = edge.getModel().target;
          return source === model.id || target === model.id;
        });

        edges.forEach((edge) => {
          graph.updateItem(edge, {
            style: {
              opacity: 1,
            },
          });

          // Highlight connected nodes
          const source = graph.findById(edge.getModel().source);
          const target = graph.findById(edge.getModel().target);
          if (source && source !== item) {
            graph.updateItem(source, {
              img: Router,
              style: {
                opacity: 1,
              },
              labelCfg: {
                style: {
                  opacity: showLabelsRef.current ? 1 : 0,
                },
              },
            });
          }

          if (target && target !== item) {
            graph.updateItem(target, {
              img: Router,
              style: {
                opacity: 1,
              },
              labelCfg: {
                style: {
                  opacity: showLabelsRef.current ? 1 : 0,
                },
              },
            });
          }
        });
      });

      graphRef.current.on("node:mouseleave", (evt) => {
        const graph = graphRef.current;
        const { item } = evt;

        // Restore all nodes and edges to full opacity
        graph.getNodes().forEach((node) => {
          graph.updateItem(node, {
            img: Router, // Reset image to default
            style: {
              opacity: 1,
            },
            labelCfg: {
              style: {
                opacity: showLabelsRef.current ? 1 : 0,
              },
            },
          });
        });

        graph.getEdges().forEach((edge) => {
          graph.updateItem(edge, {
            style: {
              opacity: 1,
            },
          });
        });

        // If there's a selected device, maintain its highlighted state
        if (selectedDevice) {
          const selectedNode = graph.findById(selectedDevice);
          if (selectedNode) {
            graph.updateItem(selectedNode, {
              img: RouterSelected,
              style: {
                opacity: 1,
              },
              labelCfg: {
                style: {
                  opacity: showLabelsRef.current ? 1 : 0,
                },
              },
            });
          }
        }
      });

      graphRef.current.on("edge:mouseenter", (evt) => {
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

        tooltip.innerHTML = `
        <div style="color: #1f1f1f">${model.interfaceInfo}</div>
    `;

        document.body.appendChild(tooltip);

        const x = evt.canvasX;
        const y = evt.canvasY;
        tooltip.style.left = `${x + 50}px`;
        tooltip.style.top = `${y + 50}px`;

        item.set("tooltip", tooltip);
      });

      graphRef.current.on("edge:mouseleave", (evt) => {
        const { item } = evt;
        const tooltip = item.get("tooltip");
        if (tooltip) {
          document.body.removeChild(tooltip);
          item.set("tooltip", null);
        }
      });

      graphRef.current.on("node:click", (evt) => {
        const { item } = evt;
        const model = item.getModel();

        const tooltip = item.get("tooltip");
        if (tooltip && tooltip.parentNode) {
          tooltip.parentNode.removeChild(tooltip);
          item.set("tooltip", null);
        }

        if (isMainDevice(model.id)) {
          navigate(`/device/${model.id}/sonic`);
        }
      });

      graphRef.current.data(data);
      graphRef.current.render();
      graphRef.current.on("afterlayout", () => {
        if (graphRef.current) {
          graphRef.current.fitView();
        }
      });
      graphRef.current.on("afterrender", () => {
        graphRef.current.fitView();
      });
    }

    return () => {
      if (graphRef.current) {
        graphRef.current.destroy();
        graphRef.current = null;
        graphInitialized.current = false;
      }
    };
  }, [lldpData]);

  const highlightNode = (nodeId) => {
    if (!graphRef.current) {
      return;
    }

    const graph = graphRef.current;
    const nodes = graph.getNodes();
    const edges = graph.getEdges();

    // If "All" is selected, show everything
    if (nodeId === "all") {
      nodes.forEach((node) => {
        graph.updateItem(node, {
          visible: true,
          img: Router,
          style: {
            opacity: 1,
          },
          labelCfg: {
            style: {
              opacity: showLabels ? 1 : 0,
            },
          },
        });
      });

      edges.forEach((edge) => {
        graph.updateItem(edge, {
          visible: true,
          style: {
            opacity: 1,
          },
        });
      });
      return;
    }

    // Hide all nodes and edges first
    nodes.forEach((node) => {
      graph.updateItem(node, {
        visible: false,
      });
    });

    edges.forEach((edge) => {
      graph.updateItem(edge, {
        visible: false,
      });
    });

    // Show and highlight selected node and its connections
    const selectedNode = graph.findById(nodeId);
    if (selectedNode) {
      // Show and highlight selected node
      graph.updateItem(selectedNode, {
        visible: true,
        img: RouterSelected,
        style: {
          opacity: 1,
        },
        labelCfg: {
          style: {
            opacity: showLabels ? 1 : 0,
          },
        },
      });

      // Show and highlight connected edges and nodes
      edges.forEach((edge) => {
        const model = edge.getModel();
        if (model.source === nodeId || model.target === nodeId) {
          // Show edge
          graph.updateItem(edge, {
            visible: true,
            style: {
              opacity: 1,
            },
          });

          // Show connected node
          const connectedNodeId =
            model.source === nodeId ? model.target : model.source;
          const connectedNode = graph.findById(connectedNodeId);
          if (connectedNode) {
            graph.updateItem(connectedNode, {
              visible: true,
              img: Router,
              style: {
                opacity: 1,
              },
              labelCfg: {
                style: {
                  opacity: showLabels ? 1 : 0,
                },
              },
            });
          }
        }
      });
    }
  };

  useEffect(() => {
    if (!graphRef.current) return;

    const graph = graphRef.current;
    const nodes = graph.getNodes();
    const edges = graph.getEdges();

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

      nodes.forEach((node) => {
        const nodeId = node.getModel().id;
        const isNeighbor = connectedNodeIds.has(nodeId);
        const isSelected = nodeId === selectedDevice;
        const isNeighborNode = isNeighborOnlyNode(nodeId);

        // Show selected device and its connections based on neighbor toggle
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

        // Show edges based on neighbor toggle
        graph.updateItem(edge, {
          visible:
            isConnectedToSelected && (!isNeighborEdge || showNeighborOnlyNodes),
        });
      });
    } else {
      // If no device is selected or "all" is selected
      nodes.forEach((node) => {
        const nodeId = node.getModel().id;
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
  }, [showNeighborOnlyNodes, selectedDevice]);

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
          {lldpData.map((device) => (
            <option key={device.deviceId} value={device.deviceId}>
              {`${device.deviceId} (${device.systemName})`}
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
