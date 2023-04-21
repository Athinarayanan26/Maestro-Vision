import React, { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import PacketProkerSetup from "../PacketProker/PacketProkerSetup";
import BreadCrumb from "../../../Components/Common/BreadCrumb";

const PacketBroker = (props) => {
    document.title ="PALC | Topology Viewer";

    const [rightColumn, setRightColumn] = useState(true);
    const toggleRightColumn = () => {
      setRightColumn(!rightColumn);
    };
    
    return (
      <React.Fragment>
        <div className="page-content">
          <Container fluid>
          <BreadCrumb title="Packet Broker" pageTitle="Dashboards" />
            <Row>
              <Col>
                <div className="h-100">
                  <Row>
                    <Col xl={12}>
                      <PacketProkerSetup/>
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
  
export default PacketBroker;
