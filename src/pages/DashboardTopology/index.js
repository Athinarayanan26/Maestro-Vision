import React, { useState } from "react";
import TopologyViewer from "./TopologyViewer";
import Flow from "./Flow";
import Tree from "./Tree";
import { ReactFlowProvider } from "@xyflow/react";
import FlowComponent from "./FlowComponent";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Row,
  UncontrolledTooltip,
} from "reactstrap";
import Graph from "./TopologyNew";
import GraphComponent from "./TopologyNew";

const DashboardTopology = () => {
  document.title = "MV-NMS" + " | Topology Viewer";

  const [rightColumn, setRightColumn] = useState(true);
  const toggleRightColumn = () => {
    setRightColumn(!rightColumn);
  };

  return (
    <React.Fragment>
      <ReactFlowProvider>
      <div className="page-content mb-1 pb-1">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Card className="border border-3 rounded-3">
                <CardHeader className="border-0 ">
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Topology Viewer
                      <i className="ri-information-line" id="topologyViewer"></i>
                    </span>
                  </div>
                </CardHeader>

                <UncontrolledTooltip
                  innerClassName="tooltip-style"
                  placement="bottom"
                  target="topologyViewer"
                >
                  Topology with device connection details
                </UncontrolledTooltip>
                <CardBody>
                  {/* <TopologyViewer /> */}
                  <GraphComponent/>
                </CardBody>
              </Card>
            </Col>
{/* 
            <Col lg={12}>
              <Card className="border border-3 rounded-3" style={{height:"800px"}}>
                <CardHeader className="border-0 ">
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Topology Viewer
                      <i className="ri-information-line" id="topologyViewer"></i>
                    </span>
                  </div>
                </CardHeader>

                <UncontrolledTooltip
                  innerClassName="tooltip-style"
                  placement="bottom"
                  target="topologyViewer"
                >
                  Topology with device connection details
                </UncontrolledTooltip>
                <CardBody>
                  <Flow  style={{  width: '100vw',height: '100vh'}}/>
                </CardBody>
              </Card>
            </Col>
             */}
          </Row>
        </Container>
      </div>
      </ReactFlowProvider>
    </React.Fragment>
  );
};

export default DashboardTopology;
