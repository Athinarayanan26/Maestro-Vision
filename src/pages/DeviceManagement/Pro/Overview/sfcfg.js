import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, CardHeader, Table, Input , Placeholder } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';

const Sfcfg = () => {
    const [sfcfgData, setSfcfgData] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/sfcfg`, {
            deviceId: deviceIpAddress
        })
        .then(response => {
            setSfcfgData(response);
        })
        .catch(error => {
            console.error("Error fetching sfcfg data:", error);
        });
    }, [deviceIpAddress]);

    if (!sfcfgData) {
        return (
            <Container>
                <Row>
                    <Col><Placeholder xs={12} /></Col>
                    <Col><Placeholder xs={12} /></Col>
                    <Col><Placeholder xs={12} /></Col>
                    <Col><Placeholder xs={12} /></Col>
                    <Col><Placeholder xs={12} /></Col>
                </Row>
                <Row>
                    <Col><Placeholder xs={12} /></Col>
                    <Col><Placeholder xs={12} /></Col>
                    <Col><Placeholder xs={12} /></Col>
                    <Col><Placeholder xs={12} /></Col>
                    <Col><Placeholder xs={12} /></Col>
                </Row>
            </Container>
        );
    }

    const keys = Object.keys(sfcfgData).map(key => key.replace('Sfcfg', ''));
    const values = Object.values(sfcfgData);

    const filteredKeys = keys.filter(key => 
        key.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredData = filteredKeys.map((key, index) => ({
        key,
        value: values[keys.indexOf(key)]
    }));

    return (
            <Row>
                <Col>
                    <Table responsive striped bordered hover>
                        <thead>
                            <tr>
                                <th>Parameter</th>
                                <th>Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map(({ key, value }, index) => (
                                <tr key={index}>
                                    <td>{key}</td>
                                    <td>{typeof value === 'boolean' ? value.toString() : value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Col>
            </Row>
    );
};

export default Sfcfg;
