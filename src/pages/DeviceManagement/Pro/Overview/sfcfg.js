import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Row, Col, Spinner } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';
import NoDataFound from "../NoData";

const Sfcfg = () => {
    const [sfcfgData, setSfcfgData] = useState(null);
    const [loading, setLoading] = useState(true);
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        setLoading(true);
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/sfcfg`, {
            deviceId: deviceIpAddress
        })
        .then(response => {
            setSfcfgData(response);
            setLoading(false);
        })
        .catch(error => {
            console.error("Error fetching sfcfg data:", error);
            setLoading(false);
        });
    }, [deviceIpAddress]);

    if (loading) {
        return (
            <div className="text-center">
                <Spinner color="primary" />
            </div>
        );
    }

    if (!sfcfgData || Object.keys(sfcfgData).length === 0) {
        return <NoDataFound />;
    }

    const keys = Object.keys(sfcfgData).map(key => key.replace('Sfcfg', ''));
    const values = Object.values(sfcfgData);

    const tableData = keys.map((key, index) => ({
        key,
        value: values[index]
    }));

    return (
        <Row>
            <Col>
                <div style={{ 
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    padding: '1rem'
                }}>
                    {tableData.map(({ key, value }, index) => (
                        <div 
                            key={index}
                            style={{
                                border: '1px solid #dee2e6',
                                borderRadius: '4px',
                                padding: '0.75rem',
                                backgroundColor: '#fff',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                display: 'flex',
                                alignItems: 'center',
                              
                            }}
                        >
                            <div style={{ fontWeight: 'bold' }}>
                                {key}:
                            </div>
                            <div style={{ 
                                color: '#666'
                            }}>
                                {typeof value === 'boolean' ? value.toString() : value}
                            </div>
                        </div>
                    ))}
                </div>
            </Col>
        </Row>
    );
};

export default Sfcfg;
