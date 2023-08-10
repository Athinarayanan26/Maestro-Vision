import React, { useEffect, useState } from 'react';
import OcnosLdfPeers from './ocnosLdfPeersTable';
import GlobalSettings from './ocnosLdfGlobalTable';
import OcnosLdfInterfaces from './ocnosLdfInterfacesTable';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const OcnosLdf = () => {
    const [showComponents, setShowComponents] = useState(false);
    const [globalSettingData, setGlobalSettingData] = useState();
    console.log("globalSettingData",globalSettingData)
    const deviceIpAddress = useParams().id;
    

    const handleClick = () => {
        setShowComponents(true);
    };


    useEffect(() => {
        console.log("deviceIpAddress", deviceIpAddress)
        // Request body
        const requestBody = {
            deviceId: deviceIpAddress
        };

        // Make the API call
        axios.post('http://localhost:8081/device/ocnos/ldp/list', requestBody)
            .then(response => {
                setGlobalSettingData(response?.ocnosLdpInstance);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
            });
    }, [deviceIpAddress]);

    return (
        <>
            {!showComponents && (
                <div class="row">
                    <div class="col-12" style={{ height: '100%' }}>
                        <div class="card">
                            <div class="card text-center">
                                <div class="card-body">
                                    <h3>This Device does not have any instances</h3>
                                    <p>Click the button below to create a new instance.</p>
                                    <button
                                        type="button"
                                        class="btn btn-primary btn-sm"
                                        onClick={handleClick}
                                    >
                                        <i class="ri-lightbulb-line" /> Update Instance
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showComponents && (
                <>
                    <div className='row'>
                        <GlobalSettings  globalSettingData = {globalSettingData}/>
                    </div>
                    <div className='row'>
                        <OcnosLdfPeers />
                    </div>
                    <div className='row'>
                        <OcnosLdfInterfaces />
                    </div>
                </>
            )}
        </>
    );
};

export default OcnosLdf;
