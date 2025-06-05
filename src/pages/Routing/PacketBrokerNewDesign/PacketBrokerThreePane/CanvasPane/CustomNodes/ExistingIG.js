import React, { memo, useMemo, useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useAdvancedPacketBroker } from "../../Context/Context";
import "../../styles/reactflow.css";
import { Handle, Position, useNodeId } from "@xyflow/react";
import { useStore } from "@xyflow/react";
import { ReactComponent as InterfaceSVG } from "../../../../../../assets/images/packetbroker/port.svg";
import {
  getActionDataById,
  getIngressConfigData,
} from "../../../../../../store/AdvancedPacketBroker/action";
import IngressGroupConfig from "../../../../../DeviceManagement/Pro/Interfaces/IngressGroup/IngressGroupConfig";
import { Modal, ModalHeader, ModalBody, Button, Spinner } from "reactstrap";
import ActionConfiguration from "../../../../../DeviceManagement/Pro/LoadBalance/Action/ActionConfiguration";

const EMPTY_ARRAY = [];

export function ExistingIG({
  data,
  isConnectable,
  targetPosition = Position.Left,
  sourcePosition = Position.Right,
}) {
  const dispatch = useDispatch();
  const { selectedDeviceOSVersion, deviceId } = useAdvancedPacketBroker();

  const configRef = useRef();
  const nodeId = useNodeId();
  const [showModal, setShowModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const interfaceData = useSelector(
    (state) =>
      state?.Interface_reducer?.interfaceData?.interfaceList || EMPTY_ARRAY
  );

  const pro_getingressgroupdata = useSelector(
    (state) =>
      state?.AdvancedPP_reducer?.pro_getingressgroupdata?.["ingressId"] ||
      EMPTY_ARRAY
  );

  const edges = useStore((store) => store.edges);

  const connectedToSource = useMemo(
    () => edges.some((edge) => edge.source === nodeId),
    [edges, nodeId]
  );

  const connectedToTarget = useMemo(
    () => edges.some((edge) => edge.target === nodeId),
    [edges, nodeId]
  );

  const pro_getinterfacephy =
    pro_getingressgroupdata && Object.keys(pro_getingressgroupdata).length > 0
      ? pro_getingressgroupdata
      : EMPTY_ARRAY;

  useMemo(() => {
    if (deviceId) {
      dispatch(getIngressConfigData({ deviceId }));
    }
  }, [deviceId]);

  const matchingInterface = useMemo(() => {
    if (selectedDeviceOSVersion === "OCTEONTX") {
      return pro_getinterfacephy?.[data?.label]?.["Port Info"] || {};
    } else {
      return interfaceData.find((iface) => iface?.name === data?.label) || {};
    }
  }, [
    interfaceData,
    data?.label,
    selectedDeviceOSVersion,
    pro_getinterfacephy,
  ]);

  const getSpeed = () => {
    return selectedDeviceOSVersion === "OCTEONTX"
      ? matchingInterface?.Speed || "N/A"
      : matchingInterface?.speed || "N/A";
  };

  const getStatus = () => {
    return selectedDeviceOSVersion === "OCTEONTX"
      ? matchingInterface?.["Link Status"]?.toLowerCase() === "up"
        ? "up"
        : "down"
      : matchingInterface?.operationStatus?.toLowerCase() === "up"
      ? "up"
      : "down";
  };

  const handleClose = () => setShowModal(false);

  const handleRefresh = () => {
    if (configRef.current?.handleFirstAPi) {
      setRefreshing(true);
      Promise.resolve(configRef.current.handleFirstAPi()).finally(() =>
        setRefreshing(false)
      );
    }
  };

  const handleSave = () => {
    if (configRef.current?.handleSave) {
      setIsSaving(true);
      Promise.resolve(configRef.current.handleSave()).finally(() =>
        setIsSaving(false)
      );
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
          onClick={() => {
            setShowModal(true);
          }}
        >
          <InterfaceSVG />
        </div>
        {matchingInterface?.Speed && (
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
        )}
        <div style={{ marginBottom: "5px", textAlign: "center" }}>
          <strong>{data.label}</strong>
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
        <Modal
          isOpen={showModal}
          toggle={handleClose}
          size="lg"
          onOpened={() => {
            if (data?.label?.includes("IG")) {
              configRef.current?.handleReferesh();
            } else {
              dispatch(
                getActionDataById({
                  deviceId,
                  id: data?.label?.split(" ")[1],
                })
              );
            }
          }}
        >
          <ModalHeader toggle={handleClose}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                {data.label}
                {data?.label?.includes("IG") && (
                  <Button
                    onClick={handleRefresh}
                    disabled={refreshing}
                    style={{
                      marginLeft: "10px",
                      height: "28px",
                      width: "28px",
                      padding: 0,
                      background: "#e6f3ff",
                      border: "1px solid #0d6efd",
                      color: "#0d6efd",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {refreshing ? (
                      <Spinner
                        size="sm"
                        style={{ width: "14px", height: "14px" }}
                      />
                    ) : (
                      <i className="ri-refresh-line" />
                    )}
                  </Button>
                )}
              </div>
              {data?.label?.includes("IG") && (
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  style={{
                    width: "28px",
                    marginLeft: "6px",
                    height: "28px",
                    padding: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "4px",
                    background: "#e6fff0",
                    border: "1px solid #10b981",
                    color: "#10b981",
                  }}
                >
                  {isSaving ? (
                    <Spinner
                      size="sm"
                      style={{ width: "14px", height: "14px" }}
                    />
                  ) : (
                    <i className="ri-save-line" style={{ fontSize: "14px" }} />
                  )}
                </Button>
              )}
            </div>
          </ModalHeader>

          <ModalBody>
            {data?.label?.includes("IG") ? (
              <IngressGroupConfig
                ref={configRef}
                activeTab={data.label}
                deviceId={deviceId}
              />
            ) : (
              <ActionConfiguration
                actionId={data?.label?.split(" ")[1]}
                isNewAction={false}
                handleRefresh={() => {}}
              />
            )}
          </ModalBody>
        </Modal>
      )}
    </>
  );
}

export default memo(ExistingIG);
