import React, { useState, useEffect } from 'react';
import { useSelector } from "react-redux";
import { isEmpty } from "lodash";
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Loader } from 'feather-icons-react/build/IconComponents';
import { ENVIRONMENT_URL } from '../../../../helpers/url_helper';

const OcnosLdfPeers = (props) => {

    const deviceIpAddress = useParams().id;
    const [isOpen, setIsOpen] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [peerList, setPeerList] = useState(props?.PeersData);
    const [editingIndex, setEditingIndex] = useState(-1);
    const [add, setAdd] = useState(false);


    const defaultFormValues = {
        deviceId: deviceIpAddress,
        helloInterval: "",
        holdTime: "",
        targetAddress: ""
    };

    const [formValues, setFormValues] = useState({
        "deviceId": deviceIpAddress,
        ...(peerList[0] === undefined ? {
            helloInterval: "",
            holdTime: "",
            targetAddress: ""
        } : peerList[0])
    });
    console.log("formValues", formValues?.helloInterval)

    const defaultPeer = {
        deviceId: deviceIpAddress,
        helloInterval: "",
        holdTime: "",
        targetAddress: ""
    };

    const handleAdd = () => {
        // Check if the first item (0th index) doesn't have an 'id' property
        const shouldRemoveFirstItem = peerList.length > 0 && !peerList[0].id;

        // Create a copy of the peer list
        const updatedPeerList = [...peerList];

        // If the condition is met, remove the first item from the list
        if (shouldRemoveFirstItem) {
            updatedPeerList.shift(); // Remove the first item
        }

        // Add the new default peer to the list
        updatedPeerList.unshift(defaultPeer);

        // Update state
        setPeerList(updatedPeerList);
        setEditingIndex(0);
        setFormValues([defaultPeer]);
        setAdd(true);
    };

    const handleEdit = (index) => {

        setEditingIndex(index);
        const peerToEdit = peerList[index];


        if (peerToEdit) {
            setFormValues({
                deviceId: deviceIpAddress,
                helloInterval: peerToEdit.helloInterval,
                holdTime: peerToEdit.holdTime,
                targetAddress: peerToEdit.targetAddress
            });
        }
        setPeerList(props?.PeersData);
    };

    const handleSave = async (index) => {


        const updatedPeerList = [...peerList];
        const editedPeer = {
            deviceId: deviceIpAddress,
            helloInterval: formValues.helloInterval,
            holdTime: formValues.holdTime,
            targetAddress: formValues.targetAddress
        };

        updatedPeerList[index] = editedPeer;
        const peersToUpdate = updatedPeerList.filter((peer, idx) => idx === index || !peer.id);
        const url = `${ENVIRONMENT_URL}/device/ocnos/ldp/targeted-peer`;
        const requestBody = {
            "deviceId": deviceIpAddress,
            "peerList": peersToUpdate // Send the edited/newly added peers to the server
        };
        setIsLoading(true);
        setAdd(false)
        try {
            const response = await axios.post(url, requestBody);

            if (response?.statusCode === 200) {
                toast.success('Peers updated successfully!');
            } else {
                toast.error('Error saving Peers!');
            }
            props?.handlepeersRefresh(response);

        } catch (error) {
            console.error('Error:', error);
        }
        console.log("2", peerList)
        setEditingIndex(-1);
        setFormValues();
        setIsLoading(false);

    };

    useEffect(() => {
        setPeerList(props?.PeersData);
    }, [props?.PeersData]);

    const resetEditing = () => {
        const originalPeer = peerList[editingIndex];
        if (originalPeer) {
            setFormValues({
                deviceId: deviceIpAddress,
                helloInterval: originalPeer.helloInterval,
                holdTime: originalPeer.holdTime,
                targetAddress: originalPeer.targetAddress
            });
        }
    };


    const handleCancel = (index) => {
        
        if (index === editingIndex) {
            resetEditing();
            setEditingIndex(-1);

        }
        setAdd(false)
        setPeerList(props?.PeersData);
    };

    const handleDelete = async (address) => {
        const requestBody = {
            deviceId: deviceIpAddress,
            targetAddress: address
        };
        setIsLoading(true);
        try {
            const response = await axios.delete(`${ENVIRONMENT_URL}/device/ocnos/ldp/targeted-peer`, {
                data: requestBody
            });

            if (response?.statusCode === 200) {
                toast.success('Peers Deleted successfully!');
            } else {
                toast.error('Error in deleting Peer!');
            }
            props?.handlepeersRefresh(response);
        } catch (error) {
            console.error('Error deleting peer:', error);
        }
        setIsLoading(false);
        setPeerList(props?.PeersData);
    };

    const handleToggle = () => {
        setIsOpen((prevState) => !prevState); // Toggle the isOpen state
    };

    const { user, success, error } = useSelector(state => ({
        user: state.Profile.user,
        success: state.Profile.success,
        error: state.Profile.error
    }));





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

    return (

        <>
            <div className='row mt-5'></div>
            <div class="accordion" id="accordionExample">
                <div className={`accordion-item ${isOpen ? 'show' : ''}`}>
                    <h2 class="accordion-header" id="headingOne">
                        <button class="accordion-button" className="accordion-button"
                            onClick={handleToggle}
                            aria-expanded={isOpen ? 'true' : 'false'}
                            aria-controls="collapseOne" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" >
                            LDP Peers
                        </button>
                    </h2>
                    <div
                        id="collapseOne"
                        className={`accordion-collapse collapse ${isOpen ? 'show' : ''}`}
                        aria-labelledby="headingOne"
                    >
                        <div class="accordion-body">
                            <div className='row'>
                                <div className='col-10'></div>
                                <div className='col-2 d-flex justify-content-end mt-2 mb-4'>
                                    {isAdmin && (
                                        <button class="d-flex justify-content-end" style={{ position: 'relative' }} className="btn btn-success" onClick={handleAdd}>
                                            <i class="ri-menu-add-line   align-middle me-1"></i>ADD Peers
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div style={{ overflowX: "auto", maxHeight: "710px" }}>
                                <table className="table align-middle table-nowrap table-bordered">
                                    <thead className="table-light" style={{ position: "sticky", top: 0, zIndex: 1 }}>
                                        <tr className="text-center">
                                            <th >TargetAddress</th>
                                            <th>Hello Interval</th>
                                            <th >Hello Hold Time</th>
                                            <th style={{ position: 'sticky', right: "0px" }}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-center">
                                        {peerList?.map((peer, index) => (
                                            <tr key={peer?.id}>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            name="targetAddress"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.targetAddress === undefined ? "" : formValues?.targetAddress}
                                                            readOnly={add === true ? false : true}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'targetAddress': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{peer?.targetAddress}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            name="helloInterval"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.helloInterval === undefined ? "" : formValues.helloInterval}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'helloInterval': e.target.value
                                                            }))}
                                                        />
                                                    ) : (

                                                        <span>{peer?.helloInterval}</span>
                                                    )}
                                                </td>
                                                <td >
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            name="holdTime"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.holdTime === undefined ? "" : formValues.holdTime}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'holdTime': e.target.value
                                                            }))}
                                                        />
                                                    ) : (

                                                        <span>{peer?.holdTime}</span>
                                                    )}
                                                </td>

                                                {isAdmin && (
                                                    <td style={{ position: 'sticky', right: "0px" }}>
                                                        <div className="d-flex justify-content-center">
                                                            {index === editingIndex ? (
                                                                <>
                                                                    <button className="btn btn-light" onClick={() => handleSave(index)} disabled={isLoading}>
                                                                        {isLoading ? <Loader size={16} /> : <i className="ri-save-line"></i>}
                                                                    </button>
                                                                    <button className='btn btn-danger ms-2' onClick={() => handleCancel(index)} disabled={isLoading}>
                                                                        {isLoading ? null : <i className="ri-close-circle-line" style={{ fontSize: "15px" }}></i>}
                                                                    </button>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <button className="btn btn-warning" onClick={() => handleEdit(index)} disabled={isLoading}>
                                                                        <i className="ri-file-edit-line"></i>
                                                                    </button>
                                                                    <button className="btn btn-danger ms-2" onClick={() => handleDelete(peer?.targetAddress)} disabled={isLoading}>
                                                                        <i className="ri-delete-bin-2-line"></i>
                                                                    </button>
                                                                </>
                                                            )}
                                                        </div>
                                                    </td>
                                                )}

                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default OcnosLdfPeers;
