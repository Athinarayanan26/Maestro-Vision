import React from "react";

import {
    Container, Row,
} from "reactstrap";
import OcnosL2VpnForm from "./OcnosL2VpnForm";
import OcnosL2VpnConfig from "./OcnosL2VpnConfig";


const OcnosL2Vpn = () => {



    return (
        <>
            <Container fluid>
                <Row >
                    <div class="col-3" style={{ height: "auto" }}>
                        <OcnosL2VpnForm />
                    </div>
                    <div class="col-9" >
                        <OcnosL2VpnConfig />
                    </div>
                </Row>
            </Container>
        </>
    );
};

export default OcnosL2Vpn;
