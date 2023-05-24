import React from "react";
import DeviceOverview from "./DeviceOverview";
import DeviceInterface from "./DeviceInterface";
import DeviceXconnect from "./DeviceXconnect";
import DevicePacketBroker from "./DevicePacketBroker";

const DeviceComponents = (props) => {
  return (
    <div>
      Device Components
      <DeviceOverview />
      <DeviceInterface />
      <DeviceXconnect />
      <DevicePacketBroker />
    </div>
  );
};

export default DeviceComponents;
