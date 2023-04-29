import React, { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import TopologyViewer from "../DashboardTopology/TopologyViwer";
import TopologyLogs from "../DashboardTopology/TopologyLogs";
// import Widget from "./Widgets";
// import BestSellingProducts from "./BestSellingProducts";
// import RecentActivity from "./RecentActivity";
// import RecentOrders from "./RecentOrders";
// import Revenue from "./Revenue";
// import SalesByLocations from "./SalesByLocations";
// import Section from "./Section";
// import StoreVisits from "./StoreVisits";
// import TopSellers from "./TopSellers";

const DashboardTopology = () => {
  document.title = "PALC | Topology Viewer";

  const [rightColumn, setRightColumn] = useState(true);
  const toggleRightColumn = () => {
    setRightColumn(!rightColumn);
  };

  return (
    <React.Fragment>
      <div className="page-content">
        {/* <Container fluid> */}

        <Row style={{ resize: "both", overflow: "scroll", height:"70vh" }}>
          <Col>
            <TopologyViewer />
          </Col>
        </Row>
        <Row>
          <hr></hr>
        </Row>
        <Row style={{ resize: "both", overflow: "scroll", height:"30vh" }}>
          <Col>
            <TopologyLogs />
          </Col>
        </Row>
        {/* </Container> */}
      </div>
    </React.Fragment>
  );
}; 

export default DashboardTopology;
