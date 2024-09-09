import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, CardHeader, Table } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';

const SystemMode = () => {
    const [modeData, setModeData] = useState(null);
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/mode`, {
            deviceId: deviceIpAddress
        })
        .then(response => {
            setModeData(response);
            console.log('modeData', response);
        })
        .catch(error => {
            console.error("Error fetching mode data:", error);
        });
    }, [deviceIpAddress]);

    if (!modeData) {
        return <div>Loading...</div>;
    }

    return (
        <Container fluid>
            <Row>
                <Col>
                    <Card>
                        <CardHeader>System Mode Information</CardHeader>
                        <div className="table-responsive">
                            <Table bordered>
                                <tbody>
                                    <tr>
                                        <td>System Mode</td>
                                        <td>{modeData["System Mode"] || "license"}</td>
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

export default SystemMode;
