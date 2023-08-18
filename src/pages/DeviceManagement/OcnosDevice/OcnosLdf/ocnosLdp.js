import React, { useEffect, useState } from 'react';

import { ToastContainer } from 'react-toastify';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import GlobalSettings from './ocnosLdpGlobalTable';
import OcnosLdfPeers from './ocnosLdpPeersTable';
import OcnosLdfInterfaces from './ocnosLdpInterfacesTable';
import { ENVIRONMENT_URL } from '../../../../helpers/url_helper';

const OcnosLdf = () => {
    document.title = "DPB-NMS | Ldp";
    const [showComponents, setShowComponents] = useState(false);
    const [globalSettingData, setGlobalSettingData] = useState()
    const [Instancerefresh, setInstanceRefresh] = useState();
    const [peersRefresh, setPeersRefresh] = useState();
    const [interfaceRefresh, setInterfaceRefresh] = useState();
    const deviceIpAddress = useParams().id;

    const handleClick = () => {
        setShowComponents(true);
    };

    const handleChildApiCallComplete = (data) => {
        setInstanceRefresh(data)
    };

    const handlepeersRefresh = (data) => {
        setPeersRefresh(data)
    };

    const handleInterfaceRefresh = (data) => {
        setInterfaceRefresh(data)
    };

    useEffect(() => {

        const requestBody = {
            deviceId: deviceIpAddress
        };

        axios.post(`${ENVIRONMENT_URL}/device/ocnos/ldp/list `, requestBody)
            .then(response => {
                setGlobalSettingData(response);
                if (response?.ocnosLdpInstance !== null) {
                    setShowComponents(true)
                }

            })
            .catch(error => {
                console.error('Error fetching data:', error);
                setGlobalSettingData([]);
            });

    }, [deviceIpAddress, Instancerefresh, peersRefresh, interfaceRefresh]);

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
                                        <i class="ri-lightbulb-line" /> Create Instance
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
                        <ToastContainer />
                        <GlobalSettings globalSettingData={globalSettingData?.ocnosLdpInstance} onChildApiCallComplete={handleChildApiCallComplete} />
                    </div>
                    <div className='row'>
                        <OcnosLdfPeers PeersData={globalSettingData?.ocnosLdpTargetedPeers === null ? [] : globalSettingData?.ocnosLdpTargetedPeers} handlepeersRefresh={handlepeersRefresh} />
                    </div>
                    <div className='row'>
                        <OcnosLdfInterfaces IntefaceList={globalSettingData?.ocnosLdpInterface} handleInterfaceRefresh={handleInterfaceRefresh} />
                    </div>
                </>
            )}
        </>
    );
};

export default OcnosLdf;
