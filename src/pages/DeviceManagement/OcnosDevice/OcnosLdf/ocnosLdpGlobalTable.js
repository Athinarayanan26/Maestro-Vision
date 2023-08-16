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
    const [formValues, setFormValues] = useState(props?.globalSettingData === null ? {
        "ldpInstance": "",
        "routerIdentifier": "",
        "pseudowireStatusTlv": "",
        "entropyLabelCapabilityEnable": "",
        "multicastHelloDisable": "",
        "advertiseLabelForDefaultRoute": "",
        "importBgpRoutes": "",
        "ldpOptimization": "",
        "explicitNull": "",
        "globalMerge": "",
        "propagateRelease": "",
        "fastReroute": "",
        "autoTargetedSession": "",
        "controlMode": "",
        "retentionMode": "",
        "advertisementMode": "",
        "requestRetryTimeout": "",
        "requestRetry": "",
        "labelRequestPolicyIpv4": "",
        "labelRequestPolicyIpv6": "",
        "loopDetectionEnable": "",
        "keepaliveTimeout": "",
        "pathVectorLimit": "",
        "keepaliveInterval": "",
        "hopCountLimit": "",
        "helloInterval": "",
        "helloHoldtime": "",
    } : {})

    useEffect(() => {
        if (props?.globalSettingData) {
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

    useEffect(() => {
        // Function to calculate and set the width and height dynamically
        const updateDimensions = () => {
            const screenWidth = window.innerWidth;
            const inputCount = 3; // Change this to the actual count of input elements in the div
            let width, height;

            if (screenWidth <= 576) { // Extra small screens
                width = '100%';
                height = `${inputCount * 60}px`; // Adjust the factor as needed
            } else if (screenWidth <= 768) { // Small screens
                width = '100%';
                height = `${inputCount * 50}px`; // Adjust the factor as needed
            } else { // Medium and larger screens
                width = '24.3333%';
                height = 'auto';
            }

            const colDiv = document.getElementById('col-div');
            colDiv.style.width = width;
            colDiv.style.height = height;
        };

        // Call the function on initial load and window resize
        updateDimensions();
        window.addEventListener('resize', updateDimensions);

        // Clean up the event listener
        return () => {
            window.removeEventListener('resize', updateDimensions);
        };
    }, []);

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
                <Row className='mt-3'>

                    <ul className="list-group">
                        <div className="row">
                            <div cclassName="col-md-3 col-sm-6" id="col-div">
                                <li className="list-group-item d-flex align-items-center">
                                    <span className="field-label" style={{ color: "#333", fontSize: "14px", minWidth: "120px" }}>ldpInstance:</span>
                                    <div className="flex-grow-1">
                                        {editingId || props?.globalSettingData === null ? (
                                            <div className="input-container">
                                                <input
                                                    type="text"
                                                    value={formValues['ldpInstance']}
                                                    className="form-control"
                                                    style={{ fontSize: "1em" }} // Use a relative font size here
                                                    onChange={e => setFormValues(prevValues => ({
                                                        ...prevValues,
                                                        'ldpInstance': e.target.value
                                                    }))}
                                                />
                                            </div>
                                        ) : (
                                            <span className="field-value" style={{ fontSize: "1em" }}>{formValues?.['ldpInstance']}</span>
                                        )}
                                    </div>
                                </li>
                                <li className="list-group-item d-flex align-items-center">
                                    <span className="field-label" style={{ color: "#333", fontSize: "14px", minWidth: "120px" }}>routerIdentifier:</span>
                                    <div className="flex-grow-1">
                                        {editingId || props?.globalSettingData === null ? (
                                            <div className="input-container">
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={formValues['routerIdentifier']}
                                                    style={{ fontSize: "1em" }} // Relative font size
                                                    onChange={e => setFormValues(prevValues => ({
                                                        ...prevValues,
                                                        'routerIdentifier': e.target.value
                                                    }))}
                                                />
                                            </div>
                                        ) : (
                                            <span className="field-value" style={{ fontSize: "1em" }}>{formValues['routerIdentifier']}</span>
                                        )}
                                    </div>
                                </li>

                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ color: "#333", fontSize: "14px", minWidth: "120px" }}>globalMerge:</span>
                                    <div className="flex-grow-1">
                                        {editingId || props?.globalSettingData === null ? (
                                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                                <select
                                                    style={{ width: "100%", maxWidth: "240px", borderRadius: "4px", padding: "8px", fontSize: "1em" }}
                                                    value={formValues['globalMerge']}
                                                    className="form-control d-flex"
                                                    onChange={e => setFormValues(prevValues => ({
                                                        ...prevValues,
                                                        'globalMerge': e.target.value
                                                    }))}
                                                >
                                                    <option value=""></option>
                                                    <option value="merge-capable">merge-capable</option>
                                                    <option value="non-merge-capable">non-merge-capable</option>
                                                </select>
                                                <i className="ri-arrow-down-s-line" style={{ marginLeft: '-30px', fontSize: '18px', color: '#555' }}></i>
                                            </div>
                                        ) : (
                                            <span style={{ fontWeight: "bold", color: "#555", fontSize: "1em" }}>{formValues?.['globalMerge']}</span>
                                        )}
                                    </div>
                                </li>
                            </div>

                            <div className="col-md-3 col-sm-6">
                                <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>entropyLabelCapabilityEnable :
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "11%" }}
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
                                    )}</span> </li>
                                <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>multicastHelloDisable :
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "27%" }}
                                            type="checkbox"
                                            checked={formValues['multicastHelloDisable']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'multicastHelloDisable': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>
                                            {formValues['multicastHelloDisable'] ? 'Enabled' : 'Disabled'}
                                        </span>
                                    )}</span> </li>

                                {/* <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>advertiseLabelForDefaultRoute : 
                                    {editingId || props?.globalSettingData === null  ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "9%" }}
                                            type="checkbox"
                                            checked={formValues['advertiseLabelForDefaultRoute']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'advertiseLabelForDefaultRoute': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['advertiseLabelForDefaultRoute'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li> */}
                            </div>
                            <div className="col-md-3 col-sm-6">
                                <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>importBgpRoutes :
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "9%" }}
                                            type="checkbox"
                                            checked={formValues['importBgpRoutes']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'importBgpRoutes': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['importBgpRoutes'] ? 'Enabled' : 'disabled'}</span>
                                    )}</span>
                                </li>
                                <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>ldpOptimization :
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "14%" }}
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
                                    )}</span> </li>

                                <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>explicitNull :
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "23%" }}
                                            type="checkbox"
                                            checked={formValues['explicitNull']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'explicitNull': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span >
                                            {formValues['explicitNull'] ? 'Enabled' : 'Disabled'}
                                        </span>

                                    )}</span> </li>

                            </div>
                            <div className="col-md-3 col-sm-6">
                                <li className="list-group-item d-flex align-items-center">
                                    <span style={{ marginRight: "27%", color: "#333", fontSize: "14px" }}>pseudowireStatusTlv :</span>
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
                                </li>
                                <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>propagateRelease :
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "29%" }}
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
                                    )}</span> </li>

                                {/* <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>fastReroute : {editingId ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "43%" }}
                                            type="checkbox"
                                            checked={formValues['fastReroute']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'fastReroute': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['fastReroute'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li> */}

                                {/* <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>autoTargetedSession : {editingId  ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "22%" }}
                                            type="checkbox"
                                            checked={formValues['autoTargetedSession']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'autoTargetedSession': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['autoTargetedSession'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li> */}
                            </div>
                        </div>
                    </ul>

                    <Row>
                        <Col className='mt-5'>
                            <h4>Label Management</h4>
                            <ul className="list-group">
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "22%", color: "#333", fontSize: "14px" }} >controlMode:</span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <select
                                                style={{ width: "200px", borderRadius: "4px", padding: "8px" }}
                                                value={formValues['controlMode']}
                                                className="form-control d-flex"
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'controlMode': e.target.value
                                                }))}
                                            >
                                                <option value=""></option>
                                                <option value="independent">Independent</option>
                                                <option value="ordered">Ordered</option>
                                            </select>
                                            <i className="ri-arrow-down-s-line" style={{ marginLeft: '-30px', fontSize: '18px', color: '#555' }}></i>
                                        </div>
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['controlMode']}</span>
                                    )}

                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "17%", color: "#333", fontSize: "14px" }} >retentionMode:</span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <select
                                                style={{ width: "200px", borderRadius: "4px", padding: "8px" }}
                                                value={formValues['retentionMode']}
                                                className="form-control d-flex"
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'retentionMode': e.target.value
                                                }))}
                                            >
                                                <option value=""></option>
                                                <option value="conservative">conservative</option>
                                                <option value="liberal">liberal</option>
                                            </select>
                                            <i className="ri-arrow-down-s-line" style={{ fontSize: '18px', color: '#555', marginLeft: '-30px' }}></i>
                                        </div>
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['retentionMode']}</span>
                                    )}

                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "6%", color: "#333", fontSize: "14px" }} >advertisementMode:</span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <select
                                                style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                                value={formValues['advertisementMode']}
                                                className="form-control d-flex"
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'advertisementMode': e.target.value
                                                }))}
                                            >
                                                <option value=""></option>
                                                <option value="downstream-on-demand">Downstream On Demand</option>
                                                <option value="downstream-unsolicited">Downstream Unsolicited</option>
                                            </select>
                                            <i className="ri-arrow-down-s-line" style={{ marginLeft: '-17%', fontSize: '18px', color: '#555' }}></i>
                                        </div>
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['advertisementMode']}</span>
                                    )}

                                </li>
                            </ul>
                        </Col>
                        <Col className='mt-5'>
                            <h4>Label Request Policy</h4>
                            <ul className="list-group">
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "17%", color: "#333", fontSize: "14px" }} >
                                        requestRetry:
                                    </span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "29%" }}
                                            type="checkbox"
                                            checked={formValues['requestRetry']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'requestRetry': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['requestRetry'] ? 'Enabled' : 'Disabled'}</span>
                                    )}
                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}> <span style={{ marginRight: "13%", color: "#333", fontSize: "14px" }} >
                                    requestRetryTimeout:</span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['requestRetryTimeout']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'requestRetryTimeout': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['requestRetryTimeout']}</span>
                                    )}
                                </li>

                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "42px", color: "#333", fontSize: "14px" }} >
                                        labelRequestPolicyIpv4:
                                    </span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['labelRequestPolicyIpv4']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'labelRequestPolicyIpv4': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['labelRequestPolicyIpv4']}</span>
                                    )}
                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "42px", color: "#333", fontSize: "14px" }} >
                                        labelRequestPolicyIpv6:
                                    </span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['labelRequestPolicyIpv6']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'labelRequestPolicyIpv6': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['labelRequestPolicyIpv6']}</span>
                                    )}
                                </li>
                            </ul>
                        </Col >
                        <Col className='mt-5'>
                            <h4>Loop Detection Policy</h4>
                            <ul className="list-group">
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "13px", color: "#333", fontSize: "14px" }} >
                                        loopDetectionEnable:
                                    </span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "29%" }}
                                            type="checkbox"
                                            checked={formValues['loopDetectionEnable']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'loopDetectionEnable': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{formValues['loopDetectionEnable'] ? 'Enabled' : 'Disabled'}</span>
                                    )}


                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "12%", color: "#333", fontSize: "14px" }} >
                                        pathVectorLimit:
                                    </span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['pathVectorLimit']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'pathVectorLimit': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['pathVectorLimit']}</span>
                                    )}

                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "14%", color: "#333", fontSize: "14px" }} >
                                        hopCountLimit:
                                    </span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['hopCountLimit']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'hopCountLimit': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['hopCountLimit']}</span>
                                    )}
                                </li>
                            </ul>
                        </Col>
                        <Col className='mt-5'>
                            <h4>Timers</h4>
                            <ul className="list-group" >
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "7%", color: "#333", fontSize: "14px" }} >
                                        keepaliveTimeout:
                                    </span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['keepaliveTimeout']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'keepaliveTimeout': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['keepaliveTimeout']}</span>
                                    )}
                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "9%", color: "#333", fontSize: "14px" }} >
                                        keepaliveInterval:
                                    </span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['keepaliveInterval']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'keepaliveInterval': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['keepaliveInterval']}</span>
                                    )}
                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "18%", color: "#333", fontSize: "14px" }} >
                                        helloInterval:
                                    </span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['helloInterval']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'helloInterval': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['helloInterval']}</span>
                                    )}
                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "15%", color: "#333", fontSize: "14px" }} >
                                        helloHoldtime:
                                    </span>
                                    {editingId || props?.globalSettingData === null ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['helloHoldtime']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'helloHoldtime': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{formValues['helloHoldtime']}</span>
                                    )}
                                </li>
                            </ul>
                        </Col>
                    </Row>
                </Row>
            </div>

        </div >
    );
};

export default GlobalSettings;
