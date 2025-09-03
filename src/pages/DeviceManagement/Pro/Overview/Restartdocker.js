import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, CardBody } from 'reactstrap';
import { DOMAIN, GET_SYSTEM_SLOT_DATA, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';
import { APIClient } from '../../../../helpers/api_helper';

const api = new APIClient();

const RestartDocker = () => {
    const [slotData, setSlotData] = useState(null);
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        api.create(GET_SYSTEM_SLOT_DATA, {
            deviceId: deviceIpAddress
        })
            .then(response => {
                setSlotData(response);
               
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

export default RestartDocker;
