import React, { useState, useEffect,useRef } from "react";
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
    const navigate = useNavigate();
    const [modal_list, setmodal_list] = useState(false);
    const [deviceSettingModal, setDeviceSettingModal] = useState(false);
    const [pollingData, setPollingData] = useState([]);
    const [syslogMgmtIP, setSyslogMgmtIP] = useState("");
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);
    const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
    const settingButtonRef = useRef(null);
    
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

    const handleSettingClick = () => {
        if (settingButtonRef.current) {
            const rect = settingButtonRef.current.getBoundingClientRect();
            setMenuPosition({
                top: rect.bottom + window.scrollY,
                left: rect.left + (rect.width / 2)
            });
        }
        setShowMenu(!showMenu);
    };

    const handleOptionClick = (option) => {
        setShowMenu(false);
        if (option === "device") {
            setDeviceSettingModal(true);
        } else if (option === "users") {
            navigate("/user");
        }
    };

    return (
        <React.Fragment>
            <>
                <div
                 ref={settingButtonRef}
                    className="btn btn-icon btn-topbar btn-ghost-secondary rounded-circle"
                    onClick={ handleSettingClick}
                >
                   <i
                        className="ri-settings-3-line fs-3 rounded p-2 cursor-pointer"
                        id="deviceSetting"
                    ></i>
                    <UncontrolledTooltip
                        placement="left"
                        target="deviceSetting"
                    >
                         Settings
                    </UncontrolledTooltip>

                     {showMenu && (
                <div
                    ref={menuRef}
                    style={{
                        display: 'flex',
                        // flexDirection: 'column',
                        position: "fixed",
                        top: `${menuPosition.top}px`,
                        left: `${menuPosition.left}px`,
                        transform: 'translateX(-50%)',
                        backgroundColor: "#f3f3f9",
                        boxShadow: "0px 8px 16px 0px rgba(0, 0, 0, 0.2)",
                        zIndex: 1000,
                        borderRadius: "4px",
                        padding: "2px 0",
                        minWidth: "100px",
                        marginTop: "10px"
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            top: "-10px",
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: 0,
                            height: 0,
                            borderLeft: "10px solid transparent",
                            borderRight: "10px solid transparent",
                            borderBottom: "10px solid #f3f3f9",
                        }}
                    />
                        
                        <div
                            style={{
                                padding: "6px 12px",
                                cursor: "pointer",
                                fontSize: '14px',
                                color: "#6d7080",
                                fontSize:'10px',
                                textAlign: "center", // Center-align text
                            }}
                            onClick={() => handleOptionClick("device")}
                        >
                            Device
                        </div>
                        <div
                            style={{
                                padding: "6px 12px",
                                cursor: "pointer",
                                fontSize: '14px',
                                color: "#6d7080",
                                fontSize:'10px',
                                textAlign: "center", // Center-align text
                            }}
                            onClick={() => handleOptionClick("users")}
                        >
                            Users
                        </div>
                    </div>
                )}
                </div>
            </>

            {/* Device Setting Modal */}
            <Modal
    isOpen={deviceSettingModal}
    toggle={() => setDeviceSettingModal(!deviceSettingModal)}
    // centered
    // className="modal-dialog-centered"
>
    <ModalHeader toggle={() => setDeviceSettingModal(!deviceSettingModal)}>
        <label>Device Setting</label>
    </ModalHeader>
    <ModalBody>
        <div className="d-flex flex-column gap-4">
            <div className="row">
                <div className="col-6">
                    <div className="d-flex align-items-center mb-2">
                        <Form.Label htmlFor="pollingInterval" className="fs-5 mb-0 me-2">
                            Fast Poll
                        </Form.Label>
                        <i className="ri-question-line fs-5 cursor-pointer" id="fastPollTooltip"></i>
                        <UncontrolledTooltip placement="right" target="fastPollTooltip">
                            Traffic and topology information
                        </UncontrolledTooltip>
                    </div>
                    <InputGroup>
                        <Form.Control
                            id="pollingInterval"
                            placeholder=""
                            aria-label="Fast Poll Interval"
                            value={pollingData?.devicePollingInterval}
                            onChange={(event) =>
                                setPollingData({
                                    ...pollingData,
                                    devicePollingInterval: event.target.value,
                                })
                            }
                            className="w-50"
                        />
                        <button
                            type="button"
                            id="updatePollingInterval"
                            className="btn btn-secondary bg-light"
                            onClick={() => updatePollingInterval()}
                        >
                            <i className="ri-save-2-line text-dark"></i>
                        </button>
                        <UncontrolledTooltip placement="bottom" target="updatePollingInterval">
                            Save
                        </UncontrolledTooltip>
                    </InputGroup>
                </div>
                <div className="col-6">
                    <div className="d-flex align-items-center mb-2">
                        <Form.Label htmlFor="processInterval" className="fs-5 mb-0 me-2">
                            System Poll Interval
                        </Form.Label>
                        <i className="ri-question-line fs-5 cursor-pointer" id="systemPollTooltip"></i>
                        <UncontrolledTooltip placement="right" target="systemPollTooltip">
                            Polling Interval for CPU, Memory, Transponder Info
                        </UncontrolledTooltip>
                    </div>
                    <InputGroup>
                        <Form.Control
                            id="processInterval"
                            placeholder=""
                            aria-label="System Poll Interval"
                            value={pollingData?.deviceProcessPollingInterval}
                            onChange={(event) =>
                                setPollingData({
                                    ...pollingData,
                                    deviceProcessPollingInterval: event.target.value,
                                })
                            }
                            className="w-50"
                        />
                        <Button
                            variant="outline-secondary"
                            id="updateProcessInterval"
                            className="bg-light"
                            onClick={() => updateProcessInterval()}
                        >
                            <i className="ri-save-2-line text-dark"></i>
                        </Button>
                        <UncontrolledTooltip placement="bottom" target="updateProcessInterval">
                            Save
                        </UncontrolledTooltip>
                    </InputGroup>
                </div>
            </div>
        </div>
    </ModalBody>
    <ModalFooter></ModalFooter>
</Modal>
        </React.Fragment>
    );
};
export default SettingModel;
