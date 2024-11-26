import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Input , Spinner, FormFeedback, UncontrolledTooltip} from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_SYSTEM_SLOT_DATA , UPDATE_SYSTEM_SLOT_DATA } from "../../../../helpers/url_helper";
import { toast } from 'react-toastify';
import { buttonStyles } from '../CommonStyle';
import { useDeviceManagement } from '../../../DeviceManagement/Context/DeviceManagementContext';
const SystemSlot = () => {
    document.title = "MV-NMS | System Slot";
    const [slotData, setSlotData] = useState({
        "Slot Id": '',
        "Control Board Ip": ''
    });
    const [editedSlotId, setEditedSlotId] = useState('');
    const [editedControlBoardIp, setEditedControlBoardIp] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const deviceIpAddress = useParams().id;
    const { isAdmin } = useDeviceManagement();
    const [formFeedback, setFormFeedback] = useState({
        slotId: '',
        controlBoardIp: ''
    });

    const fetchSlotData = async () => {
        setIsLoading(true);
        setIsRefreshing(false);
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
            setIsLoading(false);
            setIsRefreshing(false);
            console.error("Error fetching slot data:", error);
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    };

    useEffect(() => {
        fetchSlotData();
    }, [deviceIpAddress]);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await fetchSlotData();
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const response = await axios.post(UPDATE_SYSTEM_SLOT_DATA, {
                deviceId: deviceIpAddress,
                isUpdate: true,
                "Slot Id": parseInt(editedSlotId),
                "Control Board Ip": editedControlBoardIp
            });

            if(response?.statusCode === 200) {
                toast.success("System slot updated successfully", {
                    toastId: "slot-update-success",
                    pauseOnFocusLoss: false
                });
                setSlotData(prev => ({
                    ...prev,
                    "Slot Id": editedSlotId,
                    "Control Board Ip": editedControlBoardIp
                }));
            } else {
                toast.error(response?.message || "Failed to update system slot", {
                    toastId: "slot-update-error",
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            console.error("Error updating slot data:", error);
            toast.error(error.response?.message || "Failed to update system slot", {
                toastId: "slot-update-error",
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
        setFormFeedback(prev => ({...prev, [type]: ''}));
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

    const hasChanges = editedSlotId !== slotData["Slot Id"]?.toString() || editedControlBoardIp !== slotData["Control Board Ip"];

    return (
        <div className="p-2">
            {isAdmin && (
                <div className="d-flex justify-content-end gap-2 mb-3">
                    <Button
                        id="refreshButton"
                        style={{...buttonStyles.base, ...buttonStyles.refreshButton}}
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                    >
                        <i className="ri-refresh-line" />
                    </Button>
                    <UncontrolledTooltip placement="top" target="refreshButton">
                        Refresh data
                    </UncontrolledTooltip>
                    <Button
                        id="saveButton"
                        style={{...buttonStyles.base, ...buttonStyles.saveButton}}
                        onClick={handleSave}
                        disabled={!hasChanges || isSaving || !!formFeedback.slotId || !!formFeedback.controlBoardIp}
                    >
                        {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line" />}
                    </Button>
                    <UncontrolledTooltip placement="top" target="saveButton">
                        Save changes
                    </UncontrolledTooltip>
                </div>
            )}
            <div className="row g-3" style={{
                display: 'flex',
                alignItems: 'center',
                width: '100%'
            }}>
                {[
                    { key: "Control Board Ip", value: editedControlBoardIp, type: 'controlBoardIp' },
                    { key: "Slot Id", value: editedSlotId, type: 'slotId' }
                ].map((item, index) => (
                    <div key={item.key} className="col-md-6" style={{flex: 1}}>
                        <div style={{
                            padding: '8px 16px',
                            background: '#fff',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            height: '100%',
                            borderLeft: index === 1 ? '1px solid #dee2e6' : 'none',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                            <span style={{
                                fontSize: '14px',
                                color: '#333',
                                fontWeight: '500'
                            }}>
                                {item.key}:
                            </span>
                            <div style={{ width: '200px' }}>
                                {isLoading ? (
                                    <div className="d-flex align-items-center justify-content-center" style={{height: '32px'}}>
                                        <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                                    </div>
                                ) : (
                                    <>
                                        <Input
                                            type={item.type === 'slotId' ? 'number' : 'text'}
                                            value={item.value}
                                            onChange={(e) => handleInputChange(e, item.type)}
                                            onFocus={item.type === 'slotId' ? (e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false }) : undefined}
                                            invalid={!!formFeedback[item.type]}
                                            style={{
                                                height: '32px',
                                                fontSize: '14px'
                                            }}
                                            disabled={isSaving}
                                        />
                                        <FormFeedback>{formFeedback[item.type]}</FormFeedback>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SystemSlot;
