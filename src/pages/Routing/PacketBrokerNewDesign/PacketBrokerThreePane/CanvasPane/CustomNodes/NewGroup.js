import React, { useCallback, memo, useState, useEffect } from "react";
import {
  Handle,
  Position,
  useNodeId,
  getIncomers,
  getOutgoers,
  useReactFlow,
} from "@xyflow/react";
import { useSelector } from "react-redux";
import PropTypes from "prop-types";
import { useAdvancedPacketBroker } from "../../Context/Context";
import "../../styles/reactflow.css";
import { ReactComponent as Blue } from "../../../../../../assets/images/packetbroker/blue.svg";

function NewGroup({ data, isConnectable }) {
  const {
    setEditMap,
    allNodes,
    allEdges,
    isAdmin,
    setConfigModal,
    setConfTab,
    setSelectedGroup,
    selectedGroup,
    setSelectedAction,
  } = useAdvancedPacketBroker();

  const { pro_getacldata } = useSelector((state) => ({
    pro_getacldata: state?.AdvancedPP_reducer?.pro_getacldata?.aclGroups,
  }));

  const { setNodes, setEdges } = useReactFlow();

  const [showTooltip, setShowTooltip] = useState(false);

  const nodeId = useNodeId();

  const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
  const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);

  const incomerNode = incomers?.map((incomer) => incomer?.data?.name).join(",");
  const outgoerNode = outgoers?.map((outgoer) => outgoer?.data?.name).join(",");

  useEffect(() => {
    if (incomerNode) {
      setConfTab("GroupConfig");
      setConfigModal(true);
      setSelectedGroup(() => incomerNode.replace("IG", "group_"));
    }
  }, [incomerNode, setConfTab, setConfigModal, setSelectedGroup]);

  useEffect(() => {
    const temp = outgoers?.map((outgoer) => outgoer?.data?.name) || [];
    setSelectedAction(temp);
  }, [outgoers, setSelectedAction]);

  const handleEditClick = useCallback(
    (event) => {
      event.stopPropagation();
      setEditMap(data?.mapData);
      setConfTab("GroupConfig");
      setConfigModal(true);
      setSelectedGroup(() => incomerNode.replace("IG", "group_"));
    },
    [
      data,
      incomerNode,
      setEditMap,
      setConfigModal,
      setConfTab,
      setSelectedGroup,
    ]
  );

  const handleStats = useCallback(
    (event) => {
      setEditMap(data?.mapData);
      setSelectedGroup(() => incomerNode.replace("IG", "group_"));
      setConfTab("GroupStatistics");
      setConfigModal(true);
      event.stopPropagation();
    },
    [data, setEditMap, setConfTab, setConfigModal]
  );

  const handleSelectNode = useCallback(
    (event) => {
      event.stopPropagation();
      setEditMap(data?.mapData);
    },
    [data, setEditMap]
  );

  const handleDelete = (event) => {
    event.stopPropagation();
    // Clear all nodes and edges completely
    let temp = [];
    temp.push(nodeId);

    // Get ids from incomers
    const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
    temp.push(...incomers.map((incomer) => incomer.id)); // Extract ids

    // Get ids from outgoers
    const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
    temp.push(...outgoers.map((outgoer) => outgoer.id)); // Extract ids

    // Delete nodes
    temp.forEach((item) => {
      setNodes((nds) => nds.filter((node) => node.id !== item));
      setEdges((eds) =>
        eds.filter((edge) => edge.source !== item && edge.target !== item)
      );
    });
    setShowTooltip(false);
  };

  return (
    <>
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
      />
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
      />

      <div
        className="col text-center align-items-center justify-content-center tp40"
        onClick={handleSelectNode}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <Blue className="filterImagesvg" />

        {isAdmin && (
          <nav className="nav editfilterconfig">
            <ul className="nav__menu">
              <li className="nav__menu-item">
                <a>
                  <i className="ri-more-2-fill optionIcon"></i>
                </a>
                <ul className="nav__submenu">
                  <li className="nav__submenu-item" onClick={handleEditClick}>
                    <a>
                      <i className="ri-pencil-fill"></i> Edit
                    </a>
                  </li>
                  <li className="nav__submenu-item" onClick={handleStats}>
                    <a>
                      <i className="ri-line-chart-fill"></i> Stats
                    </a>
                  </li>
                  <li className="nav__submenu-item" onClick={handleDelete}>
                    <a>
                      <i className="ri-delete-bin-5-fill"></i> Delete
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        )}
      </div>

      <div style={{ marginBottom: "5px", textAlign: "center" }}>
        <strong>{data.name ? data.name : selectedGroup}</strong>
      </div>

      {showTooltip && (
        <div
          style={{
            position: "absolute",
            zIndex: 5,
            backgroundColor: "#dfdbdb",
            borderRadius: "0.5rem",
            padding: "0.5rem",
            left: "-50%",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            width: "max-content",
            maxWidth: "400px",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-10px",
              left: "50%",
              marginLeft: "-10px",
              borderWidth: "0 10px 10px",
              borderStyle: "solid",
              borderColor: "transparent transparent #d5cece",
            }}
          ></div>
          {data.mapData ? (
            Object.entries(data.mapData)
              .filter(
                ([key]) =>
                  !["id", "arangoId", "deviceId", "isCLI", "pushVlan"].includes(
                    key
                  )
              )
              .map(([key, value]) => (
                <div
                  key={key}
                  style={{ marginBottom: "0.5rem", fontSize: "0.9rem" }}
                >
                  <strong>{key}:</strong> {JSON.stringify(value)}
                </div>
              ))
          ) : (
            <>{selectedGroup}</>
          )}
        </div>
      )}
    </>
  );
}

NewGroup.propTypes = {
  data: PropTypes.shape({
    mapData: PropTypes.object,
    name: PropTypes.string,
  }),
  isConnectable: PropTypes.bool.isRequired,
};

export default memo(NewGroup);
