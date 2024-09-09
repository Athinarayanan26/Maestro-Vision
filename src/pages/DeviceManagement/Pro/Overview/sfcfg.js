import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, CardHeader, Table, Input } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';

const Sfcfg = () => {
    const [sfcfgData, setSfcfgData] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [itemsPerTable, setItemsPerTable] = useState(5);
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/sfcfg`, {
            deviceId: deviceIpAddress
        })
        .then(response => {
            setSfcfgData(response);
            console.log('sfcfgData', response);
        })
        .catch(error => {
            console.error("Error fetching sfcfg data:", error);
        });
    }, [deviceIpAddress]);

    useEffect(() => {
        const updateItemsPerTable = () => {
            const width = window.innerWidth;
            if (width < 576) {
                setItemsPerTable(1);
            } else if (width < 768) {
                setItemsPerTable(2);
            } else if (width < 992) {
                setItemsPerTable(3);
            } else if (width < 1200) {
                setItemsPerTable(4);
            } else {
                setItemsPerTable(5);
            }
        };

        updateItemsPerTable();
        window.addEventListener('resize', updateItemsPerTable);

        return () => window.removeEventListener('resize', updateItemsPerTable);
    }, []);

    if (!sfcfgData) {
        return <div>Loading...</div>;
    }

    const keys = Object.keys(sfcfgData).map(key => key.replace('Sfcfg', ''));
    const values = Object.values(sfcfgData);

    const filteredData = keys.reduce((acc, key, index) => {
        const value = values[index];
        if (key.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (typeof value === 'string' && value.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (typeof value === 'number' && value.toString().includes(searchTerm)) ||
            (typeof value === 'boolean' && value.toString().toLowerCase().includes(searchTerm.toLowerCase()))) {
            acc.push({ key, value });
        }
        return acc;
    }, []);

    const renderTable = (startIndex, endIndex) => {
        return (
            <Table responsive striped bordered hover>
                <thead>
                    <tr>
                        {filteredData.slice(startIndex, endIndex).map(({ key }, index) => (
                            <th key={index}>{key}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        {filteredData.slice(startIndex, endIndex).map(({ value }, index) => (
                            <td key={index}>
                                {typeof value === 'boolean' ? value.toString() : value}
                            </td>
                        ))}
                    </tr>
                </tbody>
            </Table>
        );
    };

    const renderTables = () => {
        const tables = [];
        for (let i = 0; i < filteredData.length; i += itemsPerTable) {
            tables.push(
                <Row key={i}>
                    <Col>
                        <div className="border">
                            {renderTable(i, Math.min(i + itemsPerTable, filteredData.length))}
                        </div>
                    </Col>
                </Row>
            );
        }
        return tables;
    };

    return (
        <Container fluid>
            <Card>
                <CardHeader>
                    <Input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </CardHeader>
                {renderTables()}
            </Card>
        </Container>
    );
};

export default Sfcfg;
