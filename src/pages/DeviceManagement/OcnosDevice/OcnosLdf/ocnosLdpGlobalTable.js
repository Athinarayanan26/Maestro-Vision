import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";
import { Col, Row } from 'reactstrap';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const GlobalSettings = (props) => {
    console.log("props", props?.globalSettingData)

    const [editingId, setEditingId] = useState(null);
    const deviceIpAddress = useParams().id;
    const [formValues, setFormValues] = useState({})

    useEffect(() => {
        if (props?.globalSettingData || props?.globalSettingData === null) {
            setFormValues((prevState) => ({
                ...prevState,
                "ldpInstance": props?.globalSettingData?.ldpInstance || "",
                "routerIdentifier": props?.globalSettingData?.["routerIdentifier"] || props?.globalSettingData === null || undefined ? "5.5.5.5" : "",
                "pseudowireStatusTlv": props?.globalSettingData?.["pseudowireStatusTlv"] || "",
                "entropyLabelCapabilityEnable": props?.globalSettingData?.["entropyLabelCapabilityEnable"] || "",
                "multicastHelloDisable": props?.globalSettingData?.["multicastHelloDisable"] || "",
                "advertiseLabelForDefaultRoute": props?.globalSettingData?.["advertiseLabelForDefaultRoute"] || "",
                "importBgpRoutes": props?.globalSettingData?.["importBgpRoutes"] || "",
                "ldpOptimization": props?.globalSettingData?.["ldpOptimization"] || "",
                "explicitNull": props?.globalSettingData?.["explicitNull"] || "",
                "globalMerge": props?.globalSettingData?.["globalMerge"] || props?.globalSettingData === null || undefined ? "merge-capable" : "",
                "propagateRelease": props?.globalSettingData?.["propagateRelease"] || props?.globalSettingData === null || undefined ? false : "",
                "fastReroute": props?.globalSettingData?.["fastReroute"] || "",
                "autoTargetedSession": props?.globalSettingData?.["autoTargetedSession"] || props?.globalSettingData === null || undefined ? false : "",
                "controlMode": props?.globalSettingData?.["controlMode"] || props?.globalSettingData === null || undefined ? "independent" : "",
                "retentionMode": props?.globalSettingData?.["retentionMode"] || props?.globalSettingData === null || undefined ? "liberal" : "",
                "advertisementMode": props?.globalSettingData?.["advertisementMode"] || props?.globalSettingData === null || undefined ? "downstream-unsolicited" : "",
                "requestRetryTimeout": props?.globalSettingData?.["requestRetryTimeout"] || props?.globalSettingData === null || undefined ? "5" : "",
                "requestRetry": props?.globalSettingData?.["requestRetry"] || props?.globalSettingData === null || undefined ? false : "",
                "labelRequestPolicyIpv4": props?.globalSettingData?.["labelRequestPolicyIpv4"] || "",
                "labelRequestPolicyIpv6": props?.globalSettingData?.["labelRequestPolicyIpv6"] || "",
                "loopDetectionEnable": props?.globalSettingData?.["loopDetectionEnable"] || props?.globalSettingData === null || undefined ? false : "",
                "keepaliveTimeout": props?.globalSettingData?.["keepaliveTimeout"] || props?.globalSettingData === null || undefined ? "30" : "",
                "pathVectorLimit": props?.globalSettingData?.["pathVectorLimit"] || "",
                "keepaliveInterval": props?.globalSettingData?.["keepaliveInterval"] || props?.globalSettingData === null || undefined ? "10" : "",
                "hopCountLimit": props?.globalSettingData?.["hopCountLimit"] || "",
                "helloInterval": props?.globalSettingData?.["helloInterval"] || props?.globalSettingData === null || undefined ? "5" : "",
                "helloHoldtime": props?.globalSettingData?.["helloHoldtime"] || props?.globalSettingData === null || undefined ? "15" : "",
            }));
        }
    }, [props?.globalSettingData]);

    const handleEdit = (id) => {
        setEditingId(id);
    };

    const handleSave = async () => {
        const cleanedRequestBody = removeEmptyFields(formValues);
        setEditingId(null);
        // Prepare the updatedData to be sent as the request body
        const apiUrl = "http://localhost:8081/device/ocnos/ldp/instance";

        try {
            const response = await axios.post(apiUrl, cleanedRequestBody, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            console.log('Response:', response);
            props?.onChildApiCallComplete(response)
            response?.statusCode === 200 ? toast.success('Instance configured successfully!') : toast.error('Error saving Instance!');
        } catch (error) {
            console.error('Error:', error.message);
            toast.error('Error saving Instance!');
        }

    };


    // Utility function to remove empty or falsy fields from an object
    const removeEmptyFields = (obj) => {
        const cleanedObj = { deviceId: deviceIpAddress };
        for (const key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key) && obj[key]) {
                cleanedObj[key] = obj[key];
            }
        }
        return cleanedObj;
    };

    const handleCancel = () => {
        setEditingId(null);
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

    const { usersDataList } = useSelector((state) => ({ usersDataList: state.Users.usersDataList, }));
    const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
    const sessionUsername = sessionstoragedata.username
    const currentUser = usersDataList.find((user) => user.username === sessionUsername);
    const isAdmin = currentUser && currentUser.roles.includes("ROLE_ADMIN");

    // useEffect(() => {
    //     // Function to calculate and set the width and height dynamically
    //     const updateDimensions = () => {
    //         const screenWidth = window.innerWidth;
    //         const inputCount = 3; // Change this to the actual count of input elements in the div
    //         let width, height;

    //         if (screenWidth <= 576) { // Extra small screens
    //             width = '100%';
    //             height = `${inputCount * 60}px`; // Adjust the factor as needed
    //         } else if (screenWidth <= 768) { // Small screens
    //             width = '100%';
    //             height = `${inputCount * 50}px`; // Adjust the factor as needed
    //         } else { // Medium and larger screens
    //             width = '24.3333%';
    //             height = 'auto';
    //         }

    //         const colDiv = document.getElementById('col-div');
    //         colDiv.style.width = width;
    //         colDiv.style.height = height;
    //     };

    //     // Call the function on initial load and window resize
    //     updateDimensions();
    //     window.addEventListener('resize', updateDimensions);

    //     // Clean up the event listener
    //     return () => {
    //         window.removeEventListener('resize', updateDimensions);
    //     };
    // }, []);

    return (
        <div>
            <div >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <h3 style={{ textAlign: 'left' }} className='mt-2'>Global Settings</h3>
                    {isAdmin && (
                        <div>
                            {editingId || props?.globalSettingData === null ? (
                                <div>
                                    <button className="btn btn-success ms-4" onClick={() => handleSave(props?.globalSettingData?.deviceId)}>Save</button>
                                    <button className="btn btn-light ms-4" onClick={handleCancel}>Close</button>
                                </div>
                            ) : (
                                <button className="btn btn-warning ms-4" onClick={() => handleEdit(props?.globalSettingData?.deviceId)}>Edit</button>
                            )}
                        </div>
                    )}

                </div>
            </div>
            <div className='row mt-3'>
                <div className='col-6'>
                    <table className="table">
                        <thead>
                            <tr>
                                <th className="col-md-3 col-sm-6" scope="col">Setting</th>
                                <th className="col-md-3 col-sm-6" scope="col">Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>ldpInstance</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <div className="input-container">
                                            <input
                                                type="text"
                                                id="ldpInstanceInput"
                                                value={formValues['ldpInstance']}
                                                className="form-control"
                                                style={{ fontSize: "1em", minWidth: "140px" }}
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'ldpInstance': e.target.value
                                                }))}
                                            />
                                        </div>
                                    ) : (
                                        <span>{formValues?.['ldpInstance']}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>routerIdentifier</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <div className="input-container">
                                            <input
                                                type="text"
                                                id="routerIdentifierInput"
                                                className="form-control"
                                                value={formValues['routerIdentifier']}
                                                style={{ fontSize: "1em", minWidth: "140px" }}
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'routerIdentifier': e.target.value
                                                }))}
                                            />
                                        </div>
                                    ) : (
                                        <span>{formValues['routerIdentifier']}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>globalMerge</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <div style={{ position: 'relative', width: '100%' }}>
                                            <select
                                                id="globalMergeSelect"
                                                value={formValues['globalMerge']}
                                                className="form-control"
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'globalMerge': e.target.value
                                                }))}
                                                style={{ width: '100%', fontSize: '1em', minWidth: "140px" }}
                                            >
                                                <option value=""></option>
                                                <option value="merge-capable">merge-capable</option>
                                                <option value="non-merge-capable">non-merge-capable</option>
                                            </select>
                                            <i className="ri-arrow-down-s-line" style={{ position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)', fontSize: '18px', color: '#555' }}></i>
                                        </div>
                                    ) : (
                                        <span>{formValues['globalMerge']}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>controlMode</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <div style={{ position: 'relative', width: '100%' }}>
                                            <select
                                                style={{ width: "100%", borderRadius: "4px", padding: "8px" }}
                                                value={formValues['controlMode']}
                                                className="form-control"
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'controlMode': e.target.value
                                                }))}
                                            >
                                                <option value=""></option>
                                                <option value="independent">Independent</option>
                                                <option value="ordered">Ordered</option>
                                            </select>
                                            <i className="ri-arrow-down-s-line" style={{ position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)', fontSize: '18px', color: '#555' }}></i>
                                        </div>
                                    ) : (
                                        <span>{formValues['controlMode']}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>retentionMode</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <div style={{ position: 'relative', width: '100%' }}>
                                            <select
                                                style={{ width: "100%", borderRadius: "4px", padding: "8px" }}
                                                value={formValues['retentionMode']}
                                                className="form-control"
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'retentionMode': e.target.value
                                                }))}
                                            >
                                                <option value=""></option>
                                                <option value="conservative">Conservative</option>
                                                <option value="liberal">Liberal</option>
                                            </select>
                                            <i className="ri-arrow-down-s-line" style={{ position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)', fontSize: '18px', color: '#555' }}></i>
                                        </div>

                                    ) : (
                                        <span>{formValues['retentionMode']}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>advertisementMode</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <div style={{ position: 'relative', width: '100%' }}>
                                            <select
                                                style={{ width: "100%", borderRadius: "4px", padding: "8px" }}
                                                value={formValues['advertisementMode']}
                                                className="form-control"
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'advertisementMode': e.target.value
                                                }))}
                                            >
                                                <option value=""></option>
                                                <option value="downstream-on-demand">Downstream On Demand</option>
                                                <option value="downstream-unsolicited">Downstream Unsolicited</option>
                                            </select>
                                            <i className="ri-arrow-down-s-line" style={{ position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)', fontSize: '18px', color: '#555' }}></i>
                                        </div>
                                    ) : (
                                        <span>{formValues['advertisementMode']}</span>
                                    )}
                                </td>
                            </tr>
                        </tbody>
                    </table>

                </div>
                <div className='col-6'>
                    <table className="table mt-1">
                        <thead>
                            <tr>
                                <th className="col-md-3 col-sm-6" scope="col">Setting</th>
                                <th className="col-md-3 col-sm-6" scope="col">Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>entropyLabelCapabilityEnable</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="checkbox"
                                            checked={formValues['entropyLabelCapabilityEnable']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'entropyLabelCapabilityEnable': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['entropyLabelCapabilityEnable'] ? 'Enabled' : 'Disabled'}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>multicastHelloDisable</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="checkbox"
                                            checked={formValues['multicastHelloDisable']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'multicastHelloDisable': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['multicastHelloDisable'] ? 'Enabled' : 'Disabled'}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>importBgpRoutes</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="checkbox"
                                            checked={formValues['importBgpRoutes']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'importBgpRoutes': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['importBgpRoutes'] ? 'Enabled' : 'Disabled'}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>ldpOptimization</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="checkbox"
                                            checked={formValues['ldpOptimization']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'ldpOptimization': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['ldpOptimization'] ? 'Enabled' : 'Disabled'}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>explicitNull</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="checkbox"
                                            checked={formValues['explicitNull']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'explicitNull': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['explicitNull'] ? 'Enabled' : 'Disabled'}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>pseudowireStatusTlv</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="checkbox"
                                            checked={formValues['pseudowireStatusTlv']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'pseudowireStatusTlv': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['pseudowireStatusTlv'] ? 'Enabled' : 'Disabled'}</span>
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td className="col-md-3 col-sm-6">
                                    <span style={{ color: "#333", fontSize: "14px" }}>propagateRelease</span>
                                </td>
                                <td className="col-md-3 col-sm-6">
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="checkbox"
                                            checked={formValues['propagateRelease']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'propagateRelease': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['propagateRelease'] ? 'Enabled' : 'Disabled'}</span>
                                    )}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className='row'>

                    <table>
                        <tbody>
                            <tr>
                                <td className="col-md-4">
                                    <h4>Label Request Policy</h4>
                                    <table className="table">
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">requestRetry:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            className='form-check-input'
                                                            type="checkbox"
                                                            checked={formValues['requestRetry']}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'requestRetry': e.target.checked
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{formValues['requestRetry'] ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">requestRetryTimeout:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                                            className="form-control"
                                                            value={formValues['requestRetryTimeout']}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'requestRetryTimeout': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{formValues['requestRetryTimeout']}</span>
                                                    )}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">labelRequestPolicyIpv4:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                                            className="form-control"
                                                            value={formValues['labelRequestPolicyIpv4']}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'labelRequestPolicyIpv4': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{formValues['labelRequestPolicyIpv4']}</span>
                                                    )}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">labelRequestPolicyIpv6:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                                            className="form-control"
                                                            value={formValues['labelRequestPolicyIpv6']}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'labelRequestPolicyIpv6': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{formValues['labelRequestPolicyIpv6']}</span>
                                                    )}
                                                </td>
                                            </tr>
                                            {/* ...Other fields */}
                                        </tbody>
                                    </table>
                                </td>
                                <td className="col-md-">
                                    <h4>Timers</h4>
                                    <table className="table">
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">keepaliveTimeout:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                                            value={formValues['keepaliveTimeout']}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'keepaliveTimeout': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{formValues['keepaliveTimeout']}</span>
                                                    )}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">keepaliveInterval:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                                            value={formValues['keepaliveInterval']}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'keepaliveInterval': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{formValues['keepaliveInterval']}</span>
                                                    )}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">helloInterval:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                                            value={formValues['helloInterval']}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'helloInterval': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{formValues['helloInterval']}</span>
                                                    )}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">helloHoldtime:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                                            value={formValues['helloHoldtime']}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'helloHoldtime': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{formValues['helloHoldtime']}</span>
                                                    )}
                                                </td>
                                            </tr>

                                        </tbody>
                                    </table>
                                </td>



                                <td className="col-md-4">
                                    <h4 className='ms-3'>Loop Detection Policy</h4>
                                    <table className="table ms-5">
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">loopDetectionEnable:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            className='form-check-input'
                                                            type="checkbox"

                                                            checked={formValues['loopDetectionEnable']}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'loopDetectionEnable': e.target.checked
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{formValues['loopDetectionEnable'] ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">pathVectorLimit:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                                            value={formValues['pathVectorLimit']}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'pathVectorLimit': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{formValues['pathVectorLimit']}</span>
                                                    )}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <label className="setting-label">hopCountLimit:</label>
                                                </td>
                                                <td>
                                                    {editingId || props?.globalSettingData === null ? (
                                                        <input
                                                            type="text"
                                                            style={{ maxWidth: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                                            value={formValues['hopCountLimit']}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'hopCountLimit': e.target.value
                                                            }))}
                                                            className="form-control"
                                                        />
                                                    ) : (
                                                        <span>{formValues['hopCountLimit']}</span>
                                                    )}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <label className="setting-label"></label>
                                                </td>
                                                <td>
                                                    <label className="setting-label"></label>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </td>

                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div >
    );
};

export default GlobalSettings;
