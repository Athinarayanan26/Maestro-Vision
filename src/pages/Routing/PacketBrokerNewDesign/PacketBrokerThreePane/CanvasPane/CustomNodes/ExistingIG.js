import React, { memo, useMemo, useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useAdvancedPacketBroker } from "../../Context/Context";
import "../../styles/reactflow.css";
import { Handle, Position, useNodeId } from "@xyflow/react";
import { useStore } from "@xyflow/react";
import { ReactComponent as InterfaceSVG } from "../../../../../../assets/images/packetbroker/port.svg";
import SonicInterfaceConfig from "../../ConfigPane/InterfaceConfig/InterfaceConfig";
import { getInterfaceData } from "../../../../../../store/actions";
import { getIngressConfigData } from "../../../../../../store/AdvancedPacketBroker/action";

export function ExistingIG({
  data,
  isConnectable,
  targetPosition = Position.Left,
  sourcePosition = Position.Right,
}) {
  const dispatch = useDispatch();
  const {
    EditMap,
    selectedDeviceOSVersion,
    deviceId,
    isAdmin,
    selectedDevice,
  } = useAdvancedPacketBroker();
  const nodeId = useNodeId();
  const [showModal, setShowModal] = useState(false);
  const interfaceData = useSelector(
    (state) => state?.Interface_reducer?.interfaceData?.interfaceList
  );
  const { pro_getingressgroupdata } = useSelector((state) => ({
    pro_getingressgroupdata:
      state?.AdvancedPP_reducer?.pro_getingressgroupdata["ingressId"] || [],
  }));
  const edges = useStore((store) => store.edges);
  const connectedToSource = useMemo(
    () => edges.some((edge) => edge.source === nodeId),
    [edges, nodeId]
  );
  const connectedToTarget = useMemo(
    () => edges.some((edge) => edge.target === nodeId),
    [edges, nodeId]
  );
  const handleEditClick = () => {
    if (isAdmin) {
      if (Object.keys(matchingInterface).length > 0) {
        dispatch(getInterfaceData(deviceId));
        setShowModal(true);
      }
    }
  };
  const pro_getinterfacephy =
    pro_getingressgroupdata != null &&
    Object.keys(pro_getingressgroupdata).length > 0
      ? pro_getingressgroupdata
      : [];

  useEffect(() => {
    if (deviceId) {
      dispatch(getIngressConfigData({ deviceId: deviceId }));
    }
  }, [deviceId]);

  const matchingInterface = useMemo(() => {
    if (selectedDeviceOSVersion === "OCTEONTX") {
      return pro_getinterfacephy?.[data?.label]?.["Port Info"] || {};
    } else {
      return interfaceData?.find((iface) => iface?.name === data?.label) || {};
    }
  }, [interfaceData, data?.label, selectedDeviceOSVersion]);

  const getSpeed = () => {
    if (selectedDeviceOSVersion === "OCTEONTX") {
      return matchingInterface?.Speed || "N/A";
    } else {
      return matchingInterface?.speed || "N/A";
    }
  };

  const getStatus = () => {
    if (selectedDeviceOSVersion === "OCTEONTX") {
      return matchingInterface?.["Link Status"]?.toLowerCase() === "up"
        ? "up"
        : "down";
    } else {
      return matchingInterface?.operationStatus?.toLowerCase() === "up"
        ? "up"
        : "down";
    }
  };

  return (
    <>
      <Handle
        type="target"
        position={targetPosition}
        isConnectable={
          !connectedToSource && isConnectable && !connectedToTarget
        }
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{ marginBottom: "5px", cursor: "pointer" }}
          onClick={handleEditClick}
        >
          <InterfaceSVG />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "-25px",
          }}
        >
          ({getSpeed()}{" "}
          {getStatus() === "up" ? (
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
        <div style={{ marginBottom: "5px", textAlign: "center" }}>
          <span htmlFor="text">
            <strong>{data.label}</strong>
          </span>
        </div>
      </div>
      <Handle
        type="source"
        position={sourcePosition}
        isConnectable={
          !connectedToTarget && isConnectable && !connectedToSource
        }
      />
      {showModal && (
        <SonicInterfaceConfig
          showModal={showModal}
          setShowModal={setShowModal}
          goldstonemodalProps={matchingInterface}
        />
      )}
    </>
  );
}

export default memo(ExistingIG);
