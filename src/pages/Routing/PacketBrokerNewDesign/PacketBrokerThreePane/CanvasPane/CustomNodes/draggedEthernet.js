import React, { memo, useState, useEffect } from "react";
import "../../styles/reactflow.css";
import {
  Handle,
  Position,
  useNodeId,
  useConnection,
  getIncomers,
  getOutgoers,
} from "@xyflow/react";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { useSelector } from "react-redux";
import { ReactComponent as InterfaceSVG } from "../../../../../../assets/images/packetbroker/port.svg";
function DraggedEthernet({
  data,
  targetPosition = Position.Left,
  sourcePosition = Position.Right,
  onDeleteNode,
}) {
  const connection = useConnection();
  const interfaceData = useSelector(
    (state) => state?.Interface_reducer?.interfaceData?.interfaceList
  );
  const { allEdges, allNodes, setDeleteNode, isAdmin } =
    useAdvancedPacketBroker();
  const nodeId = useNodeId();
  const [isConnectable, setIsConnectable] = useState(true);
  const matchingInterface = interfaceData?.find(
    (iface) => iface?.name === data?.label
  );

  useEffect(() => {
    const checkConnections = () => {
      if (!allNodes || !allEdges) {
        console.warn("Nodes or edges are undefined");
        return;
      }
      const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
      const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
    };

    checkConnections();
  }, [nodeId, allNodes, allEdges]);

  const handleDelete = (event) => {
    event.stopPropagation();
    setDeleteNode(nodeId);
  };

  return (
    <>
      <Handle
        type="target"
        position={targetPosition}
        isConnectable={isConnectable}
      />
      <button className="deletefilterconfig" onClick={handleDelete}>
        <i className="ri-delete-bin-6-line" />
      </button>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ marginBottom: "5px" }}>
          <InterfaceSVG />
        </div>
        {matchingInterface?.speed && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "-25px",
            }}
          >
            ({matchingInterface?.speed || "N/A"}{" "}
            {matchingInterface?.operationStatus.toLowerCase() === "up" ? (
              <span
                style={{
                  display: "inline-block",
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: "green",
                  marginLeft: "5px",
                }}
              />
            ) : (
              <span
                style={{
                  display: "inline-block",
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: "orange",
                  marginLeft: "5px",
                }}
              />
            )}
            )
          </div>
        )}
        <div style={{ marginBottom: "5px", textAlign: "center" }}>
          <span htmlFor="text">
            <strong>{data.label}</strong>
          </span>
        </div>
      </div>
      <Handle
        type="source"
        position={sourcePosition}
        isConnectable={isConnectable}
      />
    </>
  );
}

export default memo(DraggedEthernet);
