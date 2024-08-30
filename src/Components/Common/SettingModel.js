import React, { useState, useEffect } from "react";
import {
    Button,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
    Tooltip,
    UncontrolledTooltip
} from "reactstrap";
//redux
import { useSelector, useDispatch } from "react-redux";

import { useNavigate } from "react-router-dom";
import {
    deleteDevicesData,
    getDevicesData,
    setDevicePollingInterval,
    setDeviceProcessInterval,
    setDevicePolling,
    getDevicePolling,
    registerDeviceaction,
    syslogDeviceaction,
} from "../../store/DevicesList/action";
import { InputGroup, Form } from "react-bootstrap";

const SettingModel = () => {
    const dispatch = useDispatch();
    const [modal_list, setmodal_list] = useState(false);
    const [deviceSettingModal, setDeviceSettingModal] = useState(false);
    const [pollingData, setPollingData] = useState([]);
    const [syslogMgmtIP, setSyslogMgmtIP] = useState("");

    useEffect(() => {
        dispatch(getDevicePolling());
    }, []);

    const pollingValue = useSelector(
        (state) => state.DevicesListData.devicePolling
    );

    useEffect(() => {
        let key = "statusCode";
        if (
            Object.prototype.hasOwnProperty.call(pollingValue, key) &&
            pollingValue.statusCode === 200
        ) {
            dispatch(getDevicePolling());
            setPollingData(pollingValue[0]);
        } else {
            setPollingData(pollingValue[0]);
        }
    }, [pollingValue]);

    const updatePollingInterval = (e) => {
        dispatch(setDevicePollingInterval(pollingData?.devicePollingInterval));
        let pollingResData = {
            devicePollingId: pollingData?.id,
            devicePollingInterval: pollingData?.devicePollingInterval,
            devicePollingProcessInterval: pollingData?.deviceProcessPollingInterval,
            syslogId: pollingData?.syslogId,
        };
        dispatch(setDevicePolling(pollingResData));
        setDeviceSettingModal(false);
    };

    const updateProcessInterval = (e) => {
        dispatch(
            setDeviceProcessInterval(pollingData?.deviceProcessPollingInterval)
        );
        let procesResData = {
            devicePollingId: pollingData?.id,
            devicePollingInterval: pollingData?.devicePollingInterval,
            devicePollingProcessInterval: pollingData?.deviceProcessPollingInterval,
            syslogId: pollingData?.syslogId,
        };
        dispatch(setDevicePolling(procesResData));
        setDeviceSettingModal(false);
    };

    const handleDeviceSettingModal = () => {
        setDeviceSettingModal(true);
    };

    return (
        <React.Fragment>
            <>
                <div
                    className="col-auto"
                    onClick={() => handleDeviceSettingModal()}
                >
                    <i
                        className="ri-settings-3-line fs-3  rounded p-2"
                        id="deviceSetting"
                    ></i>
                    <UncontrolledTooltip
                        placement="bottom"
                        target="deviceSetting"
                    >
                        Device Setting
                    </UncontrolledTooltip>
                </div>
            </>

            {/* Device Setting Modal */}
            <Modal
                isOpen={deviceSettingModal}
                toggle={() => setDeviceSettingModal(!deviceSettingModal)}
            >
                <ModalHeader toggle={() => setDeviceSettingModal(!deviceSettingModal)}>
                    <label>Device Setting</label>
                </ModalHeader>
                <ModalBody>
                    <div className="d-flex flex-column justify-content-around align-items-start mt-2">
                        <>
                            <Form.Label htmlFor="pollingInterval" className="fs-5">
                                Fast Poll{" "}
                                <p className="fs-6 mb-2 text-muted">
                                    Traffic and topology information
                                </p>
                            </Form.Label>
                            <InputGroup className="mb-4">
                                <Form.Control
                                    id="pollingInterval"
                                    placeholder=""
                                    aria-label="Recipient's username"
                                    aria-describedby="basic-addon2"
                                    value={pollingData?.devicePollingInterval}
                                    onChange={(event) =>
                                        setPollingData({
                                            ...pollingData,
                                            devicePollingInterval: event.target.value,
                                        })
                                    }
                                />
                                <button
                                    type="button"
                                    id="updatePollingInterval"
                                    className="btn btn-secondary bg-light"
                                    onClick={() => updatePollingInterval()}
                                >
                                    <span>
                                        <i className="ri-save-2-line fs-4 text-dark"></i>
                                    </span>
                                </button>
                                <UncontrolledTooltip
                                    placement="bottom"
                                    target="updatePollingInterval"
                                >
                                    Save
                                </UncontrolledTooltip>
                            </InputGroup>
                        </>

                        <>
                            <Form.Label htmlFor="processInterval" className="fs-5">
                                System Poll Interval
                                <p className="fs-6 mb-2 text-muted">
                                    Polling Interval for CPU, Memory, Transponder Info
                                </p>
                            </Form.Label>
                            <InputGroup className="mb-4">
                                <Form.Control
                                    id="processInterval"
                                    placeholder=""
                                    aria-label="Recipient's username"
                                    aria-describedby="basic-addon2"
                                    value={pollingData?.deviceProcessPollingInterval}
                                    onChange={(event) =>
                                        setPollingData({
                                            ...pollingData,
                                            deviceProcessPollingInterval: event.target.value,
                                        })
                                    }
                                />
                                <Button
                                    variant="outline-secondary"
                                    id="updateProcessInterval"
                                    className="bg-light"
                                    onClick={() => updateProcessInterval()}
                                >
                                    <span>
                                        <i className="ri-save-2-line fs-4 text-dark"></i>
                                    </span>
                                </Button>
                                <UncontrolledTooltip
                                    placement="bottom"
                                    target="updateProcessInterval"
                                >
                                    Save
                                </UncontrolledTooltip>
                            </InputGroup>
                        </>
                        <>
                            <Form.Label htmlFor="syslogserverip" className="fs-5">
                                NMS MGMT IP{" "}
                                <p className="fs-6 mb-2 text-muted">
                                    NMS MGMT IP to receive logs from device.
                                </p>
                            </Form.Label>
                            <InputGroup className="mb-4">
                                <Form.Control
                                    id="syslogserverip"
                                    placeholder=""
                                    aria-label="Recipient's username"
                                    aria-describedby="basic-addon2"
                                    value={pollingData?.syslogId}
                                    onChange={(event) =>
                                        setPollingData({
                                            ...pollingData,
                                            syslogId: event.target.value,
                                        })
                                    }
                                />
                                <Button
                                    variant="outline-secondary"
                                    id="updateSyslogIP"
                                    className="bg-light"
                                    onClick={() => updateProcessInterval()}
                                >
                                    <span>
                                        <i className="ri-save-2-line fs-4 text-dark"></i>
                                    </span>
                                </Button>
                                <UncontrolledTooltip
                                    placement="bottom"
                                    target="updateSyslogIP"
                                >
                                    Save
                                </UncontrolledTooltip>
                            </InputGroup>
                        </>
                    </div>
                </ModalBody>
                <ModalFooter></ModalFooter>
            </Modal>
        </React.Fragment>
    );
};
export default SettingModel;
