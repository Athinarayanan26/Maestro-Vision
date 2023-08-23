import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ENVIRONMENT_URL } from "../../../../helpers/url_helper";
import { Loader } from "feather-icons-react/build/IconComponents";
import { isEmpty } from "lodash";
import axios from "axios";

const OcnosServiceTemplate = (props) => {
    console.log("propswewee", props)

    const deviceIpAddress = useParams().id;
    const [isOpen, setIsOpen] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [serviceTemplateList, setServiceTemplateList] = useState(props?.serviceTemplateList);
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

    });

    console.log("formValues", formValues)
    const defaultPeer = {
        deviceId: deviceIpAddress,
        helloInterval: "",
        holdTime: "",
        targetAddress: ""
    };

    const handleAdd = () => {
        setServiceTemplateList([defaultPeer, ...serviceTemplateList]);
        setEditingIndex(0);
        setFormValues([defaultPeer])
        setAdd(true)
    };

    const handleEdit = (index) => {

        setEditingIndex(index);
        const peerToEdit = serviceTemplateList[index];


        if (peerToEdit) {
            setFormValues({
                deviceId: deviceIpAddress,
                helloInterval: peerToEdit.helloInterval,
                holdTime: peerToEdit.holdTime,
                targetAddress: peerToEdit.targetAddress
            });
        }
        setServiceTemplateList(props?.PeersData);
    };

    const handleSave = async (index) => {


        const updatedPeerList = [...serviceTemplateList];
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
            "serviceTemplateList": peersToUpdate // Send the edited/newly added peers to the server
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


        } catch (error) {
            console.error('Error:', error);
        }
        console.log("2", serviceTemplateList)
        setEditingIndex(-1);
        setFormValues();
        setIsLoading(false);

    };

    useEffect(() => {
        setServiceTemplateList(props?.PeersData);
    }, [props?.PeersData]);

    const resetEditing = () => {
        const originalPeer = serviceTemplateList[editingIndex];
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
    };

    // const handleDelete = async (address) => {
    //     const requestBody = {
    //         deviceId: deviceIpAddress,
    //         targetAddress: address
    //     };
    //     setIsLoading(true);
    //     try {
    //         const response = await axios.delete(`${ENVIRONMENT_URL}/device/ocnos/ldp/targeted-peer`, {
    //             data: requestBody
    //         });

    //         if (response?.statusCode === 200) {
    //             toast.success('Peers Deleted successfully!');
    //         } else {
    //             toast.error('Error in deleting Peer!');
    //         }
    //         props?.handlepeersRefresh(response);
    //     } catch (error) {
    //         console.error('Error deleting peer:', error);
    //     }
    //     setIsLoading(false);
    //     setServiceTemplateList(props?.PeersData);
    // };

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
            {/* <div class="accordion" id="accordionExample">
                <div className={`accordion-item ${isOpen ? 'show' : ''}`}>
                    <h2 class="accordion-header" id="headingOne">
                        <button class="accordion-button" className="accordion-button"
                            onClick={handleToggle}
                            aria-expanded={isOpen ? 'true' : 'false'}
                            aria-controls="collapseOne" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne"  >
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
                                        {serviceTemplateList?.map((peer, index) => (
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
                                                                    <button className="btn btn-danger ms-2" disabled={isLoading}>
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
            </div> */}
        </>
    );
};


export default OcnosServiceTemplate;