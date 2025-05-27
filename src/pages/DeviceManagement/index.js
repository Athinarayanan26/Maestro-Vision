import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import DeviceComponents from "./DeviceComponents";
import DeviceComponentsPro from "./DeviceComponents_pro";
import { DeviceManagementProvider } from "./Context/DeviceManagementContext";

const DeviceManagement = () => {
  const { osVersion } = useParams();

  useEffect(() => {
    const title =
      process.env.REACT_APP_NMS === "DPB_MODE_NMS"
        ? "MV-NMS"
        : "MV-NMS | Device Management";
    document.title = title;
  }, []);

  return osVersion === "sonic" ? (
    <DeviceComponents />
  ) : (
    <DeviceManagementProvider>
      <DeviceComponentsPro />
    </DeviceManagementProvider>
  );
};

export default DeviceManagement;
