import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Row, Col, Table, Spinner, Button, UncontrolledTooltip } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';

const Sfrestmen = () => {
    document.title = "MV-NMS | SF Rest Memory"
    const [sfrestmenData, setSfrestmenData] = useState({
        Chunks: '',
        Free: '',
        'Int Size': '',
        Top: '',
        Total: '',
        Used: ''
    });
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const deviceIpAddress = useParams().id;

    const fetchData = async () => {
        try {
            const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/sfrestmem`, {
                deviceId: deviceIpAddress
            });
            setSfrestmenData({
                Chunks: response?.Chunks || '',
                Free: response?.Free || '',
                'Int Size': response?.['Int Size'] || '',
                Top: response?.Top || '',
                Total: response?.Total || '',
                Used: response?.Used || ''
            });
        } catch (error) {
            console.error("Error fetching sfrestmen data:", error);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchData().finally(() => setLoading(false));
    }, [deviceIpAddress]);

    const handleRefresh = async () => {
        setRefreshing(true);
        await fetchData();
        setRefreshing(false);
    };

    return (
        <Row className='mt-2'>
            <Col>
                <div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    marginBottom: '10px'
                }}>
                    <Button
                        id="refreshButton"
                        onClick={handleRefresh}
                        disabled={refreshing}
                        style={{
                            width: '28px',
                            height: '28px',
                            padding: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '4px',
                            background: '#e6f3ff',
                            border: '1px solid #0d6efd',
                            color: '#0d6efd'
                        }}
                    >
                        <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="refreshButton">
                        Refresh
                    </UncontrolledTooltip>
                </div>

                <div className="table-responsive">
                    <Table bordered hover striped>
                        <tbody>
                            {Object.entries(sfrestmenData).map(([key, value], index) => (
                                <tr key={key}>
                                    <td className="align-middle text-center">{key}</td>
                                    <td className="align-middle text-center">
                                        {loading || refreshing ? (
                                            <Spinner size="sm" />
                                        ) : (
                                            value || ''
                                        )}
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
