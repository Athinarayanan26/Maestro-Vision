import React, { useState, useEffect,useRef } from "react";
import {
    Button,
    Dropdown,
    DropdownItem,
    DropdownMenu,
    DropdownToggle,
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
    const dropdownRef = useRef(null);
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

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && 
                !dropdownRef.current.contains(event.target) && 
                !settingButtonRef.current.contains(event.target)) {
                setShowMenu(false);
            }
        }
    
        // Handle tab change
        function handleTabChange() {
            setShowMenu(false);
        }
    
        // Add event listeners
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('visibilitychange', handleTabChange);
    
        // Cleanup
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('visibilitychange', handleTabChange);
        };
    }, []);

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
        <div ref={dropdownRef}>
            <Dropdown
         
            isOpen={showMenu}
            toggle={() => setShowMenu(!showMenu)}
            className="ms-sm-3"
            style={{
                position: "absolute",
                top:'45px',
                right:'370px',
                zIndex: 1000,
            }}
        >
            <DropdownMenu className="dropdown-menu-end">
                <DropdownItem onClick={() => handleOptionClick("device")}>
                    <i className="mdi mdi-devices text-muted fs-16 align-middle me-1"></i>
                    <span className="align-middle">Device</span>
                </DropdownItem>
                <DropdownItem onClick={() => handleOptionClick("users")}>
                    <i className="mdi mdi-account-group text-muted fs-16 align-middle me-1"></i>
                    <span className="align-middle">Users</span>
                </DropdownItem>
            </DropdownMenu>
        </Dropdown>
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
