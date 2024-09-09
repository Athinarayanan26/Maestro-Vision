import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardBody } from 'reactstrap';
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
        <div className="card bg-light border-2 p-2">        
                <div className="d-flex justify-content-between align-items-center">
                    <span>System Mode:</span>
                    <span > <strong>{modeData["System Mode"] || "N/A"}</strong></span>
                </div>         
        </div>
    );
};

export default SystemMode;
