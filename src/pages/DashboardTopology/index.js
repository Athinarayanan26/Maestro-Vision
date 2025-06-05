import { useEffect } from "react";
import { ReactFlowProvider } from "@xyflow/react";
import {
  Card,
  CardBody,
  CardHeader,
  Container,
  UncontrolledTooltip,
} from "reactstrap";
import GraphComponent from "./TopologyNew";

const DashboardTopology = () => {
  
  document.title = "MV-NMS | Topology Viewer";

  return (
    <ReactFlowProvider>
      <div className="page-content mb-1 pb-1">
        <Container fluid>
          <Card className="border border-3 rounded-3">
            <CardHeader className="border-0">
              <div className="d-flex align-items-center justify-content-between">
                <div className="card-title mb-0">Topology Viewer </div>
                <i className="ri-information-line ms-1" id="topologyViewer"></i>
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
              <GraphComponent />
            </CardBody>
          </Card>
        </Container>
      </div>
    </ReactFlowProvider>
  );
};

export default DashboardTopology;
