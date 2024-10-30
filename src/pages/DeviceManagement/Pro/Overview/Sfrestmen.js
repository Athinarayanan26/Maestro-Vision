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
            <Row className='mt-2'>
                <Col>
                        <div className="table-responsive">
                            <Table bordered>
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
                </Col>
            </Row>
    );
};

export default Sfrestmen;
