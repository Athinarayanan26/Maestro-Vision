import React from "react";
import { Container, Row, Col } from "reactstrap";
import OcnosL2VpnForm from "./OcnosL2VpnForm";
import OcnosL2VpnConfig from "./OcnosL2VpnConfig";
import { ToastContainer } from 'react-toastify';
const OcnosL2Vpn = () => {
    return (
        <Container fluid>
            <Row>
                <ToastContainer/>
                <Col xs="4" style={{ height: "auto" }}>
                    <OcnosL2VpnForm />
                </Col>
                <Col xs="8">
                    <OcnosL2VpnConfig />
                </Col>
            </Row>
        </Container>
    );
};

export default OcnosL2Vpn;
