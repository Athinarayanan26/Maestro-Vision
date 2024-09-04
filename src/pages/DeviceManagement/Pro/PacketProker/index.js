import React, { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import BreadCrumb from "../../../../Components/Common/BreadCrumb";

const PacketBroker = (props) => {
  document.title = "Advanced Packet Broker";

  const [rightColumn, setRightColumn] = useState(true);
  const toggleRightColumn = () => {
    setRightColumn(!rightColumn);
  };

  return (
    <React.Fragment>
      <Container fluid>
        <Row>
          <Col>
            <div className="h-100">
              <Row>
                <Col xl={12}>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </React.Fragment>
  );
};

export default PacketBroker;
