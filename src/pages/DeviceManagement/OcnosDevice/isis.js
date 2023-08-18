import React, { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';

import { useSelector } from "react-redux";
import { isEmpty } from "lodash";
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Loader } from 'feather-icons-react/build/IconComponents';
import OcnosIsisInterfaces from "../OcnosDevice/isisinterfaces";
import OcnosIsisInstance from './isisinstance';
import { PROTOCOL, DOMAIN, PORT_8081, PORT_8082 } from '../../../helpers/url_helper';

const OcnosIsis = (props) => {

    document.title = "DPB-NMS | Isis";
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

        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/isis/list`, requestBody)
            .then(response => {
                setGlobalSettingData(response);
                response?.ocnosLdpInstance !== null ? setShowComponents(true) : setShowComponents(false)
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                setGlobalSettingData([]);
            });

    }, [deviceIpAddress, Instancerefresh, peersRefresh, interfaceRefresh]);

    return (

        <>
            <div className='row'>
                <ToastContainer />
                <OcnosIsisInstance globalSettingData={globalSettingData?.isisInstanceDTOList} />
            </div>
            <div className='row' style={{ marginTop: '20px' }}>
                <OcnosIsisInterfaces globalSettingData={globalSettingData?.isisInterfaceDTOList} />
            </div>
        </>

    );
};

export default OcnosIsis;


