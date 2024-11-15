import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Button, Input } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';
import { GET_SYSTEM_SLOT_DATA , UPDATE_SYSTEM_SLOT_DATA } from "../../../../helpers/url_helper";
import { toast } from 'react-toastify';
import { buttonStyles } from '../CommonStyle';

const SystemSlot = () => {
    const [slotData, setSlotData] = useState(null);
    const [editedSlotId, setEditedSlotId] = useState('');
    const [editedControlBoardIp, setEditedControlBoardIp] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const deviceIpAddress = useParams().id;

    const fetchSlotData = async () => {
        try {
            const response = await axios.post(GET_SYSTEM_SLOT_DATA, {
                deviceId: deviceIpAddress
            });
            setSlotData(response);
            setEditedSlotId(response["Slot Id"]);
            setEditedControlBoardIp(response["Control Board Ip"]);
        } catch (error) {
            console.error("Error fetching slot data:", error);
            toast.error("Failed to fetch slot data", {
                toastId: "slot-fetch-error",
                pauseOnFocusLoss: false
            });
        }
    };

    useEffect(() => {
        fetchSlotData();
    }, [deviceIpAddress]);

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
                await fetchSlotData(); // Refresh data after successful update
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

    if (!slotData) {
        return <div>Loading...</div>;
    }

    const hasChanges = editedSlotId !== slotData["Slot Id"] || editedControlBoardIp !== slotData["Control Board Ip"];

    return (
        <div className="card border-2 p-2">
            <div className="row mb-2">
                <div className="col-4">
                    <span>Control Board IP:</span>
                </div>
                <div className="col-4">
                    <Input
                        type="text"
                        value={editedControlBoardIp}
                        onChange={(e) => setEditedControlBoardIp(e.target.value)}
                    />
                </div>
            </div>
            <div className="row">
                <div className="col-4">
                    <span>Slot ID:</span>
                </div>
                <div className="col-4">
                    <Input
                        type="number"
                        value={editedSlotId}
                        onChange={(e) => setEditedSlotId(e.target.value)}
                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                    />
                </div>
                <div className="col-4 d-flex justify-content-end">
                    <Button 
                        style={{...buttonStyles.base, ...buttonStyles.saveButton}}
                        onClick={handleSave}
                        disabled={!hasChanges || isSaving}
                    >
                        {isSaving ? <span className="spinner-border spinner-border-sm" /> : <i className="ri-save-line"></i>}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default SystemSlot;
