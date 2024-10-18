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

const DashboardTopology = () => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | Topology Viewer";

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
                  <TopologyViewer />
                </CardBody>
              </Card>
            </Col>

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
                  <Flow />
                </CardBody>
              </Card>
            </Col>
            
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
                  <Tree />
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
      </ReactFlowProvider>
    </React.Fragment>
  );
};

export default DashboardTopology;
