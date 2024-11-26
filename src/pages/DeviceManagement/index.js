import React, { useState } from "react";
import { useParams } from "react-router-dom";
import DeviceComponents from "./DeviceComponents";
import DeviceComponents_pro from "./DeviceComponents_pro";
import { DeviceManagementProvider } from "./Context/DeviceManagementContext";

const DeviceManagement = () => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS" 
      ? "MV-NMS"
      : "MV-NMS" + " | Device Management";

  const deviceosVersion = useParams().osVersion;

  return (
    <React.Fragment>
      {deviceosVersion == 'sonic' ? (
        <DeviceComponents />
      ) : (
        <DeviceManagementProvider>
          <DeviceComponents_pro />
        </DeviceManagementProvider>
      )}
    </React.Fragment>
  );
};

export default DeviceManagement;
