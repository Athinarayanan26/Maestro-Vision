import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Input, Spinner, FormFeedback, UncontrolledTooltip } from 'reactstrap';
import { Form } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_SYSTEM_SLOT_DATA, UPDATE_SYSTEM_SLOT_DATA, UPDATE_SYSTEM_MODE_DATA, GET_SYSTEM_MODE_DATA } from "../../../../helpers/url_helper";
import { toast } from 'react-toastify';
import { buttonStyles } from '../CommonStyle';
import { useDeviceManagement } from '../../../DeviceManagement/Context/DeviceManagementContext';

const SystemSettings = () => {
    document.title = "MV-NMS | System Settings";
    const { isAdmin } = useDeviceManagement();
    // Slot States
    const [slotData, setSlotData] = useState({
        "Slot Id": '',
        "Control Board Ip": ''
    });
    const [editedSlotId, setEditedSlotId] = useState('');
    const [editedControlBoardIp, setEditedControlBoardIp] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [isLoadingSlot, setIsLoadingSlot] = useState(false);
    const [formFeedback, setFormFeedback] = useState({
        slotId: '',
        controlBoardIp: ''
    });

    // Mode States
    const [modeData, setModeData] = useState(null);
    const [selectedMode, setSelectedMode] = useState('');
    const [currentMode, setCurrentMode] = useState('');
    const [isLoadingMode, setIsLoadingMode] = useState(false);

    // Edit States
    const [isEditing, setIsEditing] = useState(false);

    // Common States
    const [isRefreshing, setIsRefreshing] = useState(false);
    const deviceIpAddress = useParams().id;
    const systemModeOptions = ['license', 'single', 'cluster'];

    // Fetch Functions
    const fetchSlotData = async () => {
        setIsLoadingSlot(true);
        try {
            const response = await axios.post(GET_SYSTEM_SLOT_DATA, {
                deviceId: deviceIpAddress
            });
            if (response) {
                setSlotData(response);
                if (!isSaving) {
                    setEditedSlotId(response["Slot Id"]?.toString() || '');
                    setEditedControlBoardIp(response["Control Board Ip"] || '');
                }
            }
        } catch (error) {
            console.error("Error fetching slot data:", error);
        } finally {
            setIsLoadingSlot(false);
        }
    };

    const fetchModeData = async () => {
        setIsLoadingMode(true);
        try {
            const response = await axios.post(GET_SYSTEM_MODE_DATA, {
                deviceId: deviceIpAddress
            });
            setModeData(response);
            setSelectedMode(response["System Mode"]);
            setCurrentMode(response["System Mode"]);
        } catch (error) {
            console.error("Error fetching mode data:", error);
        } finally {
            setIsLoadingMode(false);
        }
    };

    useEffect(() => {
        fetchSlotData();
        fetchModeData();
    }, [deviceIpAddress]);

    // Handlers
    const handleRefresh = async () => {
        setIsRefreshing(true);
        await Promise.all([fetchSlotData(), fetchModeData()]);
        setIsRefreshing(false);
    };

    const handleReset = () => {
        setEditedSlotId(slotData["Slot Id"]?.toString() || '');
        setEditedControlBoardIp(slotData["Control Board Ip"] || '');
        setSelectedMode(currentMode);
        setIsEditing(false);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            if (hasSlotChanges) {
                const slotResponse = await axios.post(UPDATE_SYSTEM_SLOT_DATA, {
                    deviceId: deviceIpAddress,
                    isUpdate: true,
                    "Slot Id": parseInt(editedSlotId),
                    "Control Board Ip": editedControlBoardIp
                });

                if (slotResponse?.statusCode === 200) {
                    toast.success("System slot updated successfully", {
                        toastId: "slot-update-success",
                        pauseOnFocusLoss: false
                    });
                    fetchSlotData();
                } else {
                    toast.error(slotResponse?.message || "Failed to update system slot", {
                        toastId: "slot-update-error",
                        pauseOnFocusLoss: false
                    });
                }
            }

            if (hasModeChanges) {
                const modeResponse = await axios.post(UPDATE_SYSTEM_MODE_DATA, {
                    deviceId: deviceIpAddress,
                    isUpdate: false,
                    "System Mode": selectedMode
                });

                if (modeResponse?.statusCode === 200) {
                    toast.success("System mode updated successfully", {
                        toastId: "mode-update-success",
                        pauseOnFocusLoss: false
                    });
                    fetchModeData();
                } else {
                    toast.error(modeResponse?.message || "Failed to update system mode", {
                        toastId: "mode-update-error",
                        pauseOnFocusLoss: false
                    });
                }
            }
            setIsEditing(false);
        } catch (error) {
            toast.error("Failed to update settings", {
                toastId: "update-error",
                pauseOnFocusLoss: false
            });
        } finally {
            setIsSaving(false);
        }
    };

    const validateInput = (value, type) => {
        if (type === 'slotId') {
            if (value < 0 || value > 100) {
                setFormFeedback(prev => ({
                    ...prev,
                    slotId: 'Slot ID must be between 0 and 100'
                }));
                return false;
            }
        }
        if (type === 'controlBoardIp') {
            const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
            if (!ipRegex.test(value)) {
                setFormFeedback(prev => ({
                    ...prev,
                    controlBoardIp: 'Please enter a valid IP address'
                }));
                return false;
            }
        }
        setFormFeedback(prev => ({ ...prev, [type]: '' }));
        return true;
    };

    const handleInputChange = (e, type) => {
        const value = e.target.value;
        if (type === 'slotId') {
            setEditedSlotId(value);
            validateInput(value, 'slotId');
        } else {
            setEditedControlBoardIp(value);
            validateInput(value, 'controlBoardIp');
        }
    };

    const hasSlotChanges = editedSlotId !== slotData["Slot Id"]?.toString() ||
        editedControlBoardIp !== slotData["Control Board Ip"];
    const hasModeChanges = selectedMode !== currentMode;
    const hasChanges = hasSlotChanges || hasModeChanges;

    return (
        <div className="p-3">
            {isAdmin && (
                <div className="d-flex justify-content-end gap-2 mb-3">
                    <Button
                        id="refreshButton"
                        style={{ ...buttonStyles.base, ...buttonStyles.refreshButton }}
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                    >
                        <i className="ri-refresh-line" />
                    </Button>
                    <UncontrolledTooltip placement="top" target="refreshButton">
                        Refresh data
                    </UncontrolledTooltip>

                    {!isEditing ? (
                        <Button
                            id="editButton"
                            style={{ ...buttonStyles.base, ...buttonStyles.saveButton }}
                            onClick={() => setIsEditing(true)}
                        >
                            <i className="ri-edit-line" />
                        </Button>
                    ) : (
                        <>
                            <Button
                                id="resetButton"
                                style={{ ...buttonStyles.base, ...buttonStyles.resetButton }}
                                onClick={handleReset}
                                disabled={isSaving}
                            >
                                <i className="ri-restart-line" />
                            </Button>
                            <Button
                                id="saveButton"
                                style={{ ...buttonStyles.base, ...buttonStyles.saveButton }}
                                onClick={handleSave}
                                disabled={!hasChanges || isSaving || !!formFeedback.slotId || !!formFeedback.controlBoardIp}
                            >
                                {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line" />}
                            </Button>
                        </>
                    )}
                </div>
            )}

            <div className="d-flex justify-content-center">
                <div style={{ width: '400px' }}>
                    {/* Slot Settings */}
                    <div className="mb-4">
                        {[
                            { key: "Control Board Ip", value: editedControlBoardIp, displayValue: slotData["Control Board Ip"], type: 'controlBoardIp' },
                            { key: "Slot Id", value: editedSlotId, displayValue: slotData["Slot Id"], type: 'slotId' }
                        ].map((item) => (
                            <div key={item.key} className="mb-3">
                                <div style={{
                                    padding: '8px 16px',
                                    background: '#fff',
                                    borderRadius: '6px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                                }}>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div style={{
                                            fontSize: '14px',
                                            color: '#333',
                                            fontWeight: '500'
                                        }}>
                                            {item.key}:
                                        </div>
                                        <div style={{ width: '200px', textAlign: 'center' }}>
                                            {isLoadingSlot ? (
                                                <div className="d-flex align-items-center justify-content-center" style={{ height: '32px' }}>
                                                    <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                                                </div>
                                            ) : isEditing ? (
                                                <>
                                                    <Input
                                                        type={item.type === 'slotId' ? 'number' : 'text'}
                                                        value={item.value}
                                                        onChange={(e) => handleInputChange(e, item.type)}
                                                        onFocus={item.type === 'slotId' ? (e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false }) : undefined}
                                                        invalid={!!formFeedback[item.type]}
                                                        style={{
                                                            height: '32px',
                                                            fontSize: '14px',
                                                            textAlign: 'center'
                                                        }}
                                                        disabled={isSaving}
                                                    />
                                                    <FormFeedback>{formFeedback[item.type]}</FormFeedback>
                                                </>
                                            ) : (
                                                <div style={{ height: '32px', lineHeight: '32px' }}>
                                                    {item.displayValue}
                                                </div>
                                            )}
                                        </div>
                                        <div style={{ width: '20px' }}></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Mode Settings */}
                    <div>
                        <div style={{
                            padding: '16px 24px',
                            background: '#fff',
                            borderRadius: '6px',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                            <div className="d-flex justify-content-between align-items-center">
                                <div style={{
                                    fontSize: '14px',
                                    color: '#333',
                                    fontWeight: '500'
                                }}>
                                    System Mode:
                                </div>
                                <div style={{ width: '200px', textAlign: 'center' }}>
                                    {isLoadingMode ? (
                                        <div className="d-flex justify-content-center">
                                            <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                                        </div>
                                    ) : isEditing ? (
                                        <Form.Select
                                            value={selectedMode}
                                            onChange={(e) => setSelectedMode(e.target.value)}
                                            style={{
                                                height: '32px',
                                                padding: '4px 8px',
                                                fontSize: '14px',
                                                textAlign: 'center'
                                            }}
                                            disabled={isSaving}
                                        >
                                            {systemModeOptions.map((option) => (
                                                <option key={option} value={option}>
                                                    {option}
                                                </option>
                                            ))}
                                        </Form.Select>
                                    ) : (
                                        <div style={{ height: '32px', lineHeight: '32px' }}>
                                            {currentMode}
                                        </div>
                                    )}
                                </div>
                                <div style={{ width: '20px' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SystemSettings;