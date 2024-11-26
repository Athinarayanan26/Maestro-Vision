import React from "react";

const DevicePacketBroker = (props) => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "MV-NMS"
      : "MV-NMS" + " | Packet Brocker";
  return <div>DevicePacketBroker</div>;
};

export default DevicePacketBroker;
