import React, { useState, useEffect } from 'react';
import { useSelector } from "react-redux";
import { isEmpty } from "lodash";
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Loader } from 'feather-icons-react/build/IconComponents';
import { ENVIRONMENT_URL } from '../../../../helpers/url_helper';


const OcnosLdfInterfaces = (props) => {
    const deviceIpAddress = useParams().id;
    const [isOpen, setIsOpen] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [ldpInterfaceList, setLdpInterfaceList] = useState(props?.IntefaceList === null ? [] :props?.IntefaceList);
    const [editingIndex, setEditingIndex] = useState(-1);

    const [formValues, setFormValues] = useState({
        "deviceId": deviceIpAddress,
        ...(ldpInterfaceList[0] === undefined ? {
            deviceId: "",
            enableLdpIpv4: false,
            enableLdpIpv6: false,
            helloHoldtime: "",
            helloInterval: "",
            interfaceAdvertisementMode: "",
            interfaceRetentionMode: "",
            keepaliveInterval: "",
            keepaliveTimeout: "",
            ldpIgpSyncDelayInterval: "",
            maximumPduLength: "",
            multicastHelloDisable: "",
            name:  ""
        } : ldpInterfaceList[0])
    });

    const handleEdit = (index) => {
        setEditingIndex(index);
        const interfaeToEdit = ldpInterfaceList[index];
        if (interfaeToEdit) {
            setFormValues({
                deviceId: interfaeToEdit?.deviceId || "",
                enableLdpIpv4: interfaeToEdit?.enableLdpIpv4 || false,
                enableLdpIpv6: interfaeToEdit?.enableLdpIpv6 || false,
                helloHoldtime: interfaeToEdit?.helloHoldtime || "",
                helloInterval: interfaeToEdit?.helloInterval || "",
                interfaceAdvertisementMode: interfaeToEdit?.interfaceAdvertisementMode || "",
                interfaceRetentionMode: interfaeToEdit?.interfaceRetentionMode || "",
                keepaliveInterval: interfaeToEdit?.keepaliveInterval || "",
                keepaliveTimeout: interfaeToEdit?.keepaliveTimeout || "",
                ldpIgpSyncDelayInterval: interfaeToEdit?.ldpIgpSyncDelayInterval || "",
                maximumPduLength: interfaeToEdit?.maximumPduLength || "",
                multicastHelloDisable: interfaeToEdit?.multicastHelloDisable || "",
                name: interfaeToEdit?.name || "",

            });
        }
        setLdpInterfaceList(props?.IntefaceList)
    };

    const handleSave = async (index) => {
        const updatedInterfaceList = [...ldpInterfaceList];
        const editedInterface = {
        };

        updatedInterfaceList[index] = editedInterface;
        const InterfaceToUpdate = updatedInterfaceList.filter((peer, idx) => idx === index || !peer.id);
        const url = `${ENVIRONMENT_URL}/device/ocnos/ldp/interface`;
        const requestBody = formValues;
        const cleanedRequestBody = removeEmptyFields(requestBody);

        setIsLoading(true);
        try {
            const response = await axios.post(url, cleanedRequestBody);

            if (response?.statusCode === 200) {
                toast.success('Interface updated successfully!');
            } else {
                toast.error('Error saving Interface!');
            }
            props?.handleInterfaceRefresh(response);

        } catch (error) {
            console.error('Error:', error);
        }
        setLdpInterfaceList();
        setEditingIndex(-1);
        setLdpInterfaceList(props?.IntefaceList);
        setFormValues();
        setIsLoading(false);
    };



    const resetEditing = () => {
        const originalInterfaceData = ldpInterfaceList[editingIndex];
        if (originalInterfaceData) {
            setFormValues({
                deviceId: deviceIpAddress,
            });
        }
    };


    const handleCancel = (index) => {
        if (index === editingIndex) {
            resetEditing();
            setEditingIndex(-1);

        }
    };

    const handleDelete = async (name) => {

        const requestBody = {
            deviceId: deviceIpAddress,
            name: name
        };
        setIsLoading(true);
        try {
            const response = await axios.delete( `${ENVIRONMENT_URL}/device/ocnos/ldp/interface `, {
                data: requestBody
            });

            if (response?.statusCode === 200) {
                toast.success('Interface Deleted successfully!');
            } else {
                toast.error('Error in deleting Interface!');
            }
            props?.handleInterfaceRefresh(response);
        } catch (error) {
            console.error('Error deleting peer:', error);
        }
        setIsLoading(false);
        setLdpInterfaceList(props?.IntefaceList);
    };

    const handleToggle = () => {
        setIsOpen((prevState) => !prevState); // Toggle the isOpen state
    };

    const { user, success, error } = useSelector(state => ({
        user: state.Profile.user,
        success: state.Profile.success,
        error: state.Profile.error
    }));

    // Utility function to remove empty or falsy fields from an object
    const removeEmptyFields = (obj) => {
        const cleanedObj = {};
        for (const key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key) && obj[key]) {
                cleanedObj[key] = obj[key];
            }
        }
        return cleanedObj;
    };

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
            <div class="accordion" id="accordionExample" className='mt-5'>
                <div className={`accordion-item ${isOpen ? 'show' : ''}`}>
                    <h2 class="accordion-header" id="headingOne">
                        <button class="accordion-button" className="accordion-button"

                            onClick={handleToggle}
                            aria-expanded={isOpen ? 'true' : 'false'}
                            aria-controls="collapseOne" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne"  >
                            LDP Interfaces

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

                                </div>
                            </div>
                            <div style={{ overflowX: "auto", maxHeight: "710px" }}>
                                <table className="table align-middle table-nowrap table-bordered">
                                    <thead className="table-light" style={{ position: "sticky", top: 0, zIndex: 1 }}>
                                        <tr className="text-center">
                                            <th style={{ position: 'sticky', left: "0px" }} className='table-primary' >Name</th>
                                            <th > Enable Ldp Ipv4</th>
                                            <th > Enable Ldp Ipv6</th>
                                            <th >Hello Holdtime</th>
                                            <th >Hello Interval</th>
                                            <th >Advertisement mode</th>
                                            <th >Retention Mode</th>
                                            <th>Keepalive Interval</th>
                                            <th >Keepalive Timeout</th>
                                            <th>ldp Igp Sync DelayInterval</th>
                                            <th > Max pdu Length</th>
                                            <th > Multcast Hello Disable</th>
                                            {isAdmin && (
                                                <th style={{ position: 'sticky', right: "0px", }}>Action</th>
                                            )}
                                        </tr>
                                    </thead>
                                    <tbody className="text-center">
                                        {ldpInterfaceList.map((inter, index) => (
                                            <tr key={inter.deviceId}>
                                                <td style={{ position: 'sticky', left: "0px" }}>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            name="name"
                                                            style={{ width: "200px" }}
                                                            className={`form-control d-flex`}
                                                            value={formValues?.name}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'name': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.name}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues['enableLdpIpv4']}
                                                            name="enableLdpIpv4"
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'enableLdpIpv4': e.target.checked
                                                            }))}
                                                        />

                                                    ) : (
                                                        <span>{inter.enableLdpIpv4 ? "Enabled" : "Disabled"}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues['enableLdpIpv6']}
                                                            name="enableLdpIpv6"
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'enableLdpIpv6': e.target.checked
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.enableLdpIpv6 ? "Enable" : "Disabled"}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="helloHoldtime"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.helloHoldtime}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'helloHoldtime': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.helloHoldtime}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="helloHoldtime"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.helloInterval}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'helloInterval': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.helloInterval}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="interfaceAdvertisementMode"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.interfaceAdvertisementMode}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'interfaceAdvertisementMode': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.interfaceAdvertisementMode}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px" }}
                                                            name="interfaceRetentionMode"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.interfaceRetentionMode}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'interfaceRetentionMode': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.interfaceRetentionMode}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="keepaliveInterval"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.keepaliveInterval}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'keepaliveInterval': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.keepaliveInterval}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="keepaliveTimeout"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.keepaliveTimeout}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'keepaliveTimeout': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.keepaliveTimeout}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="ldpIgpSyncDelayInterval"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.ldpIgpSyncDelayInterval}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'ldpIgpSyncDelayInterval': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.ldpIgpSyncDelayInterval}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="maximumPduLength"
                                                            className={`form-control d-flex`}
                                                            value={formValues.maximumPduLength}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'maximumPduLength': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.maximumPduLength}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="multicastHelloDisable"
                                                            className={`form-control d-flex`}
                                                            value={formValues.multicastHelloDisable}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'multicastHelloDisable': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.multicastHelloDisable}</span>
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
                                                                    <button className="btn btn-danger ms-2" onClick={() => handleDelete(inter?.name)} disabled={isLoading}>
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

export default OcnosLdfInterfaces;


