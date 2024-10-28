import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, CardHeader, Table } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';


const Sfrestmen = () => {
    const [sfrestmenData, setSfrestmenData] = useState(null);
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/sfrestmem`, {
            deviceId: deviceIpAddress
        })
        .then(response => {
            setSfrestmenData(response);
        })
        .catch(error => {
            console.error("Error fetching sfrestmen data:", error);
        });
    }, []);

    if (!sfrestmenData) {
        return <div>Loading...</div>;
    }

    return (
        <Container fluid>
            <Row className='mt-2'>
                <Col>
                    <Card>
                        <CardHeader>Sfrestmen Information</CardHeader>
                        <div className="table-responsive">
                            <Table bordered>
                                <thead>
                                    <tr>
                                        <th>Property</th>
                                        <th>Value</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.entries(sfrestmenData).map(([key, value]) => (
                                        <tr key={key}>
                                            <td>{key}</td>
                                            <td style={{wordWrap: 'break-word', maxWidth: '200px'}}>
                                                {typeof value === 'object' ? JSON.stringify(value) : value}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Sfrestmen;
