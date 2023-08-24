/**
@Description      : This file contain Sonic config form 
**/
import { sonicspeedOptions, FecMode } from "./interfaceCommonConfigData";
import React, { useState, useEffect } from "react";
import { Form, Row, Col } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import { Formik, Field } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { updateInterfaceConfigData } from "../../../store/Interfaces/action";
import { getInterfaceData } from "../../../store/Interfaces/action";
import { isEmpty } from "lodash";
import { useParams } from "react-router-dom";
import axios from 'axios';

import {
    portSpeedOptions
} from "./interfaceCommonConfigData";
import { toast } from "react-toastify";
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../helpers/url_helper";
function PortchannelConfig(props) {


    const deviceIpAddress = useParams().id;

    const dispatch = useDispatch();

    const PortchannelDatas = useSelector(
        (state) => state.Interface_reducer?.interfaceData?.portChannelDTOList
    );
    const closeModal = () => props.setShowModal(false);

    const [PortchannelBody, setPortChannelRequestBody] = useState({
        deviceId: null,
        name: null,
        adminStatus: false,
        speed: null,
        memberPorts: null,
    });

    const handleDelete = async () => {
        const requestBody = {
            deviceId: deviceIpAddress,
            portId: props?.goldstonemodalProps?.name
        };
    
        try {
            const response = await axios.delete(
                `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/port-channel`,
                {
                    data: requestBody,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );
    
            if (response?.statusCode === 200) {
                toast.success('Port channel deleted successfully');
                closeModal();
            } else {
                toast.error('Error in deleting this port channel');
            }
        } catch (error) {
            toast.error('An error occurred while deleting the port channel');
        }
    };
    

    const { user, success, error } = useSelector(state => ({
        user: state.Profile.user,
    }));
    const PortChannelData = props?.goldstonemodalProps

    useEffect(() => {
        if (sessionStorage.getItem("authUser")) {
            const obj = JSON.parse(sessionStorage.getItem("authUser"));

            if (!isEmpty(user)) {
                obj.data.username = user.username;
                sessionStorage.removeItem("authUser");
                sessionStorage.setItem("authUser", JSON.stringify(obj));
            }

        }
    }, [user]);


    const { usersDataList } = useSelector((state) => ({
        usersDataList: state.Users.usersDataList,
    }));
    const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
    const sessionUsername = sessionstoragedata.username

    const currentUser = usersDataList.find((user) => user.username === sessionUsername);

    const isAdmin = currentUser && currentUser.roles.includes("ROLE_ADMIN");


    // useEffect(() => {
    //     if (props) {
    //         setPortChannelRequestBody((prevState) => ({
    //             ...prevState,
    //             deviceId: props?.deviceID || "",
    //             name: props?.goldstonemodalProps?.name || "",
    //             adminStatus: props?.goldstonemodalProps?.adminStatus || false,
    //             speed: props?.goldstonemodalProps?.speed || "",
    //         }));


    //     }
    // }, [PortchannelBody, props?.goldstonemodalProps]);

    // const handleSubmit = (event) => {
    //     if (props?.goldstonemodalProps?.name.startsWith("piu")) {
    //         dispatch(updateInterfaceConfigData(piurequestBody));
    //     } else {
    //         dispatch(updateInterfaceConfigData(interfaceRequestBody));
    //     }
    //     setTimeout(() => {
    //         dispatch(getInterfaceData(props?.deviceID));
    //     }, 3000);
    //     closeModal();
    // };

    return (
        <>
            {isAdmin && (
                <Modal
                    show={props.showModal}
                    onHide={closeModal}
                    dialogClassName="modal-90w"
                    size="xl"
                    fullscreen="true"
                >
                    <Modal.Header closeButton>
                        <Modal.Title>PortChannel Configuration</Modal.Title>
                        {/* Add the delete icon here */}
                        <button
                            className="btn btn-danger ms-2"
                            style={{ fontSize: '15px', cursor: 'pointer' }}
                            onClick={handleDelete}
                        >
                            Delete
                        </button>

                        {/* <i
                            className="ri-delete-bin-6-fill"
                            style={{
                                fontSize: '1.5rem',
                                cursor: 'pointer',
                                color: 'red', // Add your desired color here
                            }}
                            onClick={handleDelete} // Don't forget to define this function
                        /> */}
                    </Modal.Header>
                    <Modal.Body>
                        <label className="form-label fw-bold badge fs-4 bg-info">
                            <span>{PortChannelData?.name}</span>
                        </label>{" "}
                        <Modal.Body>
                            <Formik
                            // initialValues={interfaceRequestBody}
                            //  onSubmit={handleSubmit}
                            >
                                {({ }) => (
                                    <Form>
                                        <Row className="d-flex justify-content-between">
                                            <Col>
                                                <div className="mb-3">
                                                    <label
                                                        htmlFor="adminStatus"
                                                        className="form-label fw-bold"
                                                    >
                                                        Admin Status:
                                                    </label>
                                                    <div className="form-check form-switch">
                                                        <Field
                                                            disabled
                                                            type="checkbox"
                                                            className="form-check-input"
                                                            id="adminStatus"
                                                            name="adminStatus"
                                                            checked={PortChannelData?.adminStatus}
                                                        // onChange={(e) => {
                                                        //     setInterfaceRequestBody({
                                                        //         ...PortchannelBody,
                                                        //         adminStatus: e.target.checked,
                                                        //     });
                                                        // }}
                                                        />
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col>
                                                <div className="mb-3">
                                                    <label htmlFor="mtu" className="form-label">
                                                        Bandwidth:
                                                    </label>
                                                    <Field
                                                        disabled
                                                        type="text"
                                                        className="form-control"
                                                        id="mtu"
                                                        name="mtu"
                                                        placeholder="Bandwidth"

                                                    />
                                                </div>
                                            </Col>

                                        </Row>
                                        <Row>

                                            <div className="col">
                                                <label htmlFor="description" className="form-label">
                                                    Member Ports:
                                                </label>
                                                <Field
                                                    disabled
                                                    as="textarea"
                                                    className="form-control"
                                                    id="description"
                                                    name="description"
                                                    placeholder="Member Ports"
                                                    value={PortChannelData?.memberPorts}
                                                />
                                            </div>
                                        </Row>


                                    </Form>
                                )}
                            </Formik>
                        </Modal.Body>
                    </Modal.Body>
                    {/* <Modal.Footer>
                        <button type="button" class="btn btn-light" onClick={closeModal}>
                            Cancel
                        </button>
                                <button type="button" class="btn btn-success" onClick={handleSubmit}>
                                Save
                            </button>
                    </Modal.Footer> */}
                </Modal >
            )
            }
        </>
    );
}

export default PortchannelConfig;
