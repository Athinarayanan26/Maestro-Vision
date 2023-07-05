import React from "react";
import { Container, Row, Col } from "reactstrap";
import OcnosL2VpnForm from "./OcnosL2VpnForm";
import OcnosL2VpnConfig from "./OcnosL2VpnConfig";

const OcnosL2Vpn = () => {
    return (
        <Container fluid>
            <Row>
                <Col xs="3" style={{ height: "auto" }}>
                    <OcnosL2VpnForm />
                </Col>
                <Col xs="9">
                    <OcnosL2VpnConfig />
                </Col>
            </Row>
        </Container>
    );
};

export default OcnosL2Vpn;
