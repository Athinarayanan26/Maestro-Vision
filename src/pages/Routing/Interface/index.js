import React, { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import InterfaceSetup from "../Interface/InterfaceSetup";
import BreadCrumb from "../../../Components/Common/BreadCrumb";

const Interface = (props) => {
    document.title ="PALC | Interface";
    const [rightColumn, setRightColumn] = useState(true);
    const toggleRightColumn = () => {
      setRightColumn(!rightColumn);
    };
  return (
    <React.Fragment>
    <div className="page-content">
      <Container fluid>
      <BreadCrumb title="Interface" pageTitle="Dashboards" />
        <Row>
          <Col className="col-xxl-9 order-xxl-0 order-first">
              <Row>
                  <InterfaceSetup/>
              </Row>
          </Col>
        </Row>
      </Container>
    </div>
  </React.Fragment>
  )
};

export default Interface;
