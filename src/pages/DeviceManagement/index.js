import React from "react";
import DeviceComponents from "./DeviceComponents";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  useParams,
} from "react-router-dom";
const DeviceManagement = (props) => {
  let { id } = useParams();
  return (
    <div style={{ marginTop: "150px" }}>
      <span>{id}</span>
      <DeviceComponents />
    </div>
  );
};

export default DeviceManagement;
