import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, CardBody } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';

const Systemconfiguration = () => {
    const [slotData, setSlotData] = useState(null);
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/slot`, {
            deviceId: deviceIpAddress
        })
            .then(response => {
                setSlotData(response);
                console.log('slotData', response);
            })
            .catch(error => {
                console.error("Error fetching slot data:", error);
            });
    }, [deviceIpAddress]);

    if (!slotData) {
        return <div>Loading...</div>;
    }

    return (

        <div className="card border-2 p-2">
            <div className="d-flex justify-content-between align-items-center mb-2">
                <span>Control Board IP:</span>
                <span className='fw-bold'>{slotData["Control Board Ip"]}</span>
            </div>
            <div className="d-flex justify-content-between align-items-center">
                <span>Slot ID:</span>
                <span className='fw-bold'>{slotData["Slot Id"]}</span>
            </div>
        </div>
    );
};

export default Systemconfiguration;
