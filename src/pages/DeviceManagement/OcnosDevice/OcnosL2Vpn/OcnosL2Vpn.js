import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from 'react-toastify';
import { Container, Row, Col } from "reactstrap";
import { useParams } from "react-router-dom";
import axios from 'axios';
import OcnosL2VpnForm from "./OcnosL2VpnForm";
import OcnosL2VpnConfig from "./OcnosL2VpnConfig";
import { getInterfaceData } from "../../../../store/Interfaces/action";
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import OcnosServiceTemplate from "./OcnosL2vpnServiceTemplate";


const OcnosL2Vpn = () => {

    const deviceIpAddress = useParams().id;
    const dispatch = useDispatch();
    const [serviceTemplates, setServiceTemplates] = useState([]);

    const interfaceDataSet = useSelector((state) => state.Interface_reducer?.interfaceData?.interfaceList);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const requestBody = {
                    deviceId: deviceIpAddress
                };
                const response = await axios.post(
                    `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/l2vpn/list`,
                    requestBody
                );
                console.log("response", response)
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);



    useEffect(() => {
        const requestBody = {
            deviceId: deviceIpAddress
        };
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/service-template/list`, requestBody
        )
            .then(response => {
                setServiceTemplates(response);

            })
            .catch(error => {
                console.error('Error:', error);
            });
        dispatch(getInterfaceData(deviceIpAddress));
    }, [deviceIpAddress]);

    document.title = "DPB-NMS | L2vpn";
    return (
        <Container fluid>
            <Row>
                <ToastContainer />
                <Col xs="4" style={{ height: "auto" }}>
                    <OcnosL2VpnForm serviceTemplateList={serviceTemplates} InterfaceList={interfaceDataSet} />
                </Col>
                <Col xs="8">
                    <OcnosL2VpnConfig serviceTemplateList={serviceTemplates} />
                </Col>
            </Row>
            <Row>
            <OcnosServiceTemplate serviceTemplateList={serviceTemplates} />
            </Row>
        </Container>
    );
};

export default OcnosL2Vpn;
