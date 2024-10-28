import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Button, Input } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';
import { GET_SYSTEM_SLOT_DATA , UPDATE_SYSTEM_SLOT_DATA } from "../../../../helpers/url_helper";

const SystemSlot = () => {
    const [slotData, setSlotData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedSlotId, setEditedSlotId] = useState('');
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        axios.post(GET_SYSTEM_SLOT_DATA, {
            deviceId: deviceIpAddress
        })
            .then(response => {
                setSlotData(response);
                setEditedSlotId(response["Slot Id"]);
                console.log('slotData', response);
            })
            .catch(error => {
                console.error("Error fetching slot data:", error);
            });
    }, [deviceIpAddress]);

    const handleSave = () => {
        axios.post(UPDATE_SYSTEM_SLOT_DATA, {
            deviceId: deviceIpAddress,
            slotId: editedSlotId
        })
            .then(response => {
                setSlotData(prevData => ({ ...prevData, "Slot Id": editedSlotId }));
                setIsEditing(false);
                console.log('Updated slotData', response);
            })
            .catch(error => {
                console.error("Error updating slot data:", error);
            });
    };

    if (!slotData) {
        return <div>Loading...</div>;
    }

    return (
        <div className="card  border-2 p-2">
            <div className="row mb-2">
                <div className="col-4">
                    <span>Control Board IP:</span>
                </div>
                <div className="col-4">
                    <span className='fw-bold'>{slotData["Control Board Ip"]}</span>
                </div>
            </div>
            <div className="row">
                <div className="col-4">
                    <span>Slot ID:</span>
                </div>
                <div className="col-4">
                    {isEditing ? (
                        <Input
                            type="text"
                            value={editedSlotId}
                            onChange={(e) => setEditedSlotId(e.target.value)}
                        />
                    ) : (
                        <span className='fw-bold'>{slotData["Slot Id"]}</span>
                    )}
                </div>
                <div className="col-4 d-flex justify-content-end">
                    {isEditing ? (
                        <>
                            <Button color="primary" size="sm" onClick={handleSave}><i className="ri-save-line"></i></Button>
                            <Button color="secondary" size="sm" onClick={() => setIsEditing(false)}><i className="ri-close-line"></i></Button>
                        </>
                    ) : (
                        <Button color="secondary" size="sm" onClick={() => setIsEditing(true)}><i className="ri-edit-line"></i></Button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SystemSlot;
