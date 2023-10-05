import React, { useState } from "react";
import { Col, Container, Row } from "reactstrap";

const DashboardTopology = () => {
  document.title = "DPB-NMS | Topology Viewer";

  const [rightColumn, setRightColumn] = useState(true);
  const toggleRightColumn = () => {
    setRightColumn(!rightColumn);
  };

  return (
    <React.Fragment>
      <div className="page-content">
      </div>
    </React.Fragment>
  );
};

export default DashboardTopology;
