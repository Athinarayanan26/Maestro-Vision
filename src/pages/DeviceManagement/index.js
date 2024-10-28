import React, { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import DeviceComponents from "./DeviceComponents";
import DeviceComponents_pro from "./DeviceComponents_pro";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  useParams,
} from "react-router-dom";

const DeviceManagement = () => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS" 
      ? "PM-NMS"
      : "PM-NMS" + " | Device Management";

  const [rightColumn, setRightColumn] = useState(true);
  const toggleRightColumn = () => {
    setRightColumn(!rightColumn);
  };

  const deviceIpAddress = useParams().id;
  const deviceosVersion = useParams().osVersion;
  return (
    <React.Fragment>
      {/* <div className="page-content"> */}
        {/* <Container fluid> */}
        {deviceosVersion == 'sonic' ?  <DeviceComponents />: <DeviceComponents_pro/>}
        
        {/* </Container> */}
      {/* </div> */}
    </React.Fragment>
  );
};

export default DeviceManagement;
