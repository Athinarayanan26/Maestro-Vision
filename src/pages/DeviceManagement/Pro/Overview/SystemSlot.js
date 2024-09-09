import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, CardHeader, Table } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';

const SystemSlot = () => {
    const [slotData, setSlotData] = useState(null);
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/slot`, {
            deviceId: deviceIpAddress
        })
        .then(response => {
            setSlotData(response);
            console.log('slotData',response);
        })
        .catch(error => {
            console.error("Error fetching slot data:", error);
        });
    }, [deviceIpAddress]);

    if (!slotData) {
        return <div>Loading...</div>;
    }

    return (
        <Container fluid>
            <Row>
                <Col>
                    <Card>
                        <CardHeader>System Slot Information</CardHeader>
                        <div className="table-responsive">
                            <Table bordered>
                                <thead>
                                    <tr>
                                        <th>Property</th>
                                        <th>Value</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Control Board IP</td>
                                        <td>{slotData["Control Board Ip"]}</td>
                                    </tr>
                                    <tr>
                                        <td>Slot ID</td>
                                        <td>{slotData["Slot Id"]}</td>
                                    </tr>
                                </tbody>
                            </Table>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default SystemSlot;
