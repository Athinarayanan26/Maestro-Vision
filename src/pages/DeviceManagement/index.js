import React, { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import DeviceManagementSetup from "../DeviceManagement/DeviceManagementSetup";
import BreadCrumb from "../../Components/Common/BreadCrumb";

const DeviceManagement = (props) => {
    document.title ="PALC | Topology Viewer";

    const [rightColumn, setRightColumn] = useState(true);
    const toggleRightColumn = () => {
      setRightColumn(!rightColumn);
    };
    
    return (
      <React.Fragment>
        <div className="page-content">
          <Container fluid>
          <BreadCrumb title="Inventory" pageTitle="Dashboards" />
            <Row>
              <Col>
                <div className="h-100">
                  <Row>
                    <Col xl={12}>
                      <DeviceManagementSetup/>
                    </Col>
                  </Row>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </React.Fragment>
    )
  };
  
export default DeviceManagement;
