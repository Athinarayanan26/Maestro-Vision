import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";
import { useParams } from 'react-router-dom';
import axios from 'axios';

const OcnosLdfPeers = (props) => {
    console.log("props",props?.PeersData)
    const deviceIpAddress = useParams().id;
    const [isOpen, setIsOpen] = useState(true);
    const [peerList, setPeerList] = useState([]);
    console.log("peerList", peerList)

    const [editingId, setEditingId] = useState(null);


    const handleToggle = () => {
        setIsOpen((prevState) => !prevState); // Toggle the isOpen state
    };

    const [formValues, setFormValues] = useState({


        "deviceId": deviceIpAddress,
        peerList

    });

    console.log("formValues", formValues)

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormValues({
            ...formValues,
            [name]: value
        });
    };

    const handleEdit = (id) => {
        const peerToEdit = peerList.find(peer => peer.id === id);
        if (peerToEdit) {
            setFormValues({
                helloInterval: peerToEdit.helloInterval,
                holdTime: peerToEdit.holdTime,
                targetAddress: peerToEdit.targetAddress
            });
            setEditingId(id);
        }
    };

    const handleSave = () => {
        const url = 'http://localhost:8081/device/ocnos/ldp/targeted-peer';
        const requestBody = {
            "deviceId":deviceIpAddress ,
            peerList
        };

        axios.post(url, requestBody)
            .then(response => {
                console.log('Response:', response.data);
            })
            .catch(error => {
                console.error('Error:', error);
            });
            peerList([]);
    };

    const handleCancel = () => {
        setFormValues({
            helloInterval: "",
            holdTime: "",
            targetAddress: ""
        });
        setEditingId(null);
    };

    const handleRemove = () => {

    };

    const handleAdd = () => {
        const newPeer = {
            helloInterval: "",
            holdTime: "",
            targetAddress: ""
        };

        setPeerList([...peerList, newPeer]); // Add the new peer to the list
        setFormValues(newPeer); // Set the form values to the new peer
        setEditingId(null); // Clear the editingId
    };

    const handleInputChangeForPeer = (index, e) => {
        const { name, value } = e.target;
        const newPeerList = [...peerList];
        newPeerList[index][name] = value;
        setPeerList(newPeerList);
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
                            aria-controls="collapseOne" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne"  >
                            LDF Peers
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
                                            <th>Hello Interval</th>
                                            <th >Hold Time</th>
                                            <th >TargetAddress</th>
                                            <th style={{ position: 'sticky', right: "0px" }}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {peerList.map((peer, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <input
                                                        type="text"
                                                        name="helloInterval"
                                                        className="form-control d-flex"
                                                        value={peer.helloInterval}
                                                        onChange={(e) => handleInputChangeForPeer(index, e)}
                                                    />
                                                </td>
                                                <td>
                                                    <input
                                                        type="text"
                                                        name="holdTime"
                                                        className="form-control d-flex"
                                                        value={peer.holdTime}
                                                        onChange={(e) => handleInputChangeForPeer(index, e)}
                                                    />
                                                </td>
                                                <td>
                                                    <input
                                                        type="text"
                                                        name="targetAddress"
                                                        className="form-control d-flex"
                                                        value={peer.targetAddress}
                                                        onChange={(e) => handleInputChangeForPeer(index, e)}
                                                    />
                                                </td>
                                                {isAdmin && (
                                                    <td style={{ position: 'sticky', right: "0px" }}>
                                                        {handleAdd ? (
                                                            <>
                                                                <button className="btn btn-light ml-2" onClick={() => handleSave(index)}>
                                                                    <i className="ri-save-line"></i>
                                                                </button>
                                                                <button className='btn btn-danger ml-2' onClick={() => handleCancel(index)}>
                                                                    <i className="ri-close-circle-line" style={{ fontSize: "15px" }}></i>
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <button className="btn btn-warning ml-2" onClick={() => handleEdit(index)}>
                                                                    <i className="ri-file-edit-line"></i>
                                                                </button>
                                                                <button className="btn btn-danger ml-2" onClick={() => handleRemove(index)}>
                                                                    <i className="ri-delete-bin-2-line"></i>
                                                                </button>
                                                            </>
                                                        )}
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


