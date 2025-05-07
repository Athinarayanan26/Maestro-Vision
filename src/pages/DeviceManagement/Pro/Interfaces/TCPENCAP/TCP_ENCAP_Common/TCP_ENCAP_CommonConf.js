import React, { forwardRef, useImperativeHandle, useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_COMMON } from '../../../../../../helpers/url_helper';
import { Spinner, Row, Col, Button, Input, UncontrolledTooltip } from 'reactstrap';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const TCP_ENCAP_CommonConf = forwardRef((props, ref) => {
    const [commonData, setCommonData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const deviceId = useParams().id;

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axios.post(GET_TCP_ENCAP_COMMON, {
                deviceId: deviceId
            });
            setCommonData(response);
            setLoading(false);
            setHasChanges(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setError(error);
           
            setLoading(false);
        }
    };

    useImperativeHandle(ref, () => ({
        fetchData
    }));

    // useEffect(() => {
    //     fetchData();
    // }, [deviceId]);



    const handleInputChange = (key, value) => {
        setCommonData(prev => ({
            ...prev,
            [key]: value
        }));
        setHasChanges(true);
    };

    const fields = [
        {
            label: 'Feature On',
            key: "Feature On",
            type: 'switch',
            value: commonData["Feature On"]
        },
        {
            label: 'Server Count',
            key: "Server Cnt",
            value: commonData["Server Cnt"]
        },
        {
            label: 'MAC Stream Count',
            key: "Mac Stream Cnt", 
            value: commonData["Mac Stream Cnt"]
        },
        {
            label: 'Server Group Count',
            key: "Server Grp Cnt",
            value: commonData["Server Grp Cnt"]
        }
    ];

    return (
        <div className="p-2">

            <Row className="g-3 mb-4">
                {fields.map((field, index) => (
                    <Col md={6} key={index}>
                        <div style={{
                            padding: '8px 16px',
                            background: '#fff',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            height: '100%',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                            <span style={{
                                fontSize: '14px',
                                color: '#333',
                                fontWeight: '500'
                            }}>
                                {field.label}
                            </span>
                            {loading ? (
                                <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                            ) : field.type === 'switch' ? (
                                <div className="form-check form-switch d-flex align-items-center" style={{ margin: 0 }}>
                                    <Input
                                        type="switch"
                                        className="form-check-input"
                                        checked={field.value === true}
                                        onChange={(e) => handleInputChange(field.key, e.target.checked)}
                                        disabled={true}
                                        style={{
                                            width: '40px',
                                            height: '20px',

                                            cursor: loading ? 'not-allowed' : 'pointer',
                                            marginBottom: 0,
                                            marginTop: 0
                                        }}
                                    />
                                </div>
                            ) : (
                                <span>
                                    {field.value === undefined || field.value === null ? 'N/A' : field.value}
                                </span>
                            )}
                        </div>
                    </Col>
                ))}
            </Row>
        </div>
    );
});

TCP_ENCAP_CommonConf.displayName = 'TCP_ENCAP_CommonConf';

export default TCP_ENCAP_CommonConf
