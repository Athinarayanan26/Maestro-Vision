import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import Select from "react-select";
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";

import axios from "axios";
import { useParams } from "react-router-dom";
import { getInterfaceData } from "../../../../store/Interfaces/action";
import { toast } from "react-toastify";
import { PROTOCOL, DOMAIN, PORT_8081 } from "../../../../helpers/url_helper";



const OcnosL2VpnForm = () => {
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const [isLoading, setIsLoading] = useState(false);
    const [serviceTemplates, setServiceTemplates] = useState([]);
    const interfaceDataSet = useSelector((state) => state.Interface_reducer?.interfaceData?.interfaceList);
    const [interfaceData, setInterfaceData] = useState([{ Interface: null, serviceTemplate: null }]);
    const serviceTemplateOptions = serviceTemplates?.map(item => ({ value: item.name, label: item.name }));
    const interfaceOptions = interfaceDataSet?.map(item => ({ value: item.name, label: item.name }));
    const transformedData = interfaceData.reduce((accumulator, data) => {
        if (data.Interface && data.serviceTemplate) {
            accumulator.push({
                interfaceName: data.Interface.value,
                serviceTemplateName: data.serviceTemplate.value
            });
        }
        return accumulator;
    }, []);


    const filteredInterfaceOptions = interfaceOptions?.filter(option => {
        return !transformedData.some(data => data.interfaceName === option.value);
    });

    const [l2vpnRequestBody, setL2vpnRequestBody] = useState({
        "deviceId": deviceIpAddress,
        "instanceName": "", // ("vpls" + vplsIdentifier)
        "instanceType": "",
        "vplsDescription": "",
        "vplsIdentifier": "",
        "interfaceList": [],
        "peerAddressList": [

        ],
        "peerType": "LDP"
    });


    console.log('%c⧭', 'color: #e57373', l2vpnRequestBody);


    const initialValues = {
        vplsIdentifier: "",
        vplsDescription: "",
        Type: "",
        Interface: "",
        NetworkInterfaces: "",
        Neighbour: "",
        peerType: "LDP"
    };

    const handleAddRow = () => {
        // Add a new row with default values
        setInterfaceData(prevData => [...prevData, { Interface: null, serviceTemplate: null }]);
    };

    const handleRemoveRow = (index) => {
        const newData = [...interfaceData];
        newData.splice(index, 1);
        setInterfaceData(newData);
    };

    const validateForm = (values) => {
        const errors = {};

        // Add validation logic for each field
        if (!values.vplsIdentifier) {
            errors.vplsIdentifier = "VPNID is required";
        }
        if (!values.vplsDescription) {
            errors.vplsDescription = "Description is required";
        }
        if (!values.Type) {
            errors.Type = "Type is required";
        }
        if (!values.ACInterface) {
            errors.ACInterface = "AC Interface is required";
        }
        if (!values.NetworkInterfaces) {
            errors.NetworkInterfaces = "Network Interfaces is required";
        }
        if (!values.Neighbour) {
            errors.Neighbour = "Negibour IP is required";
        }

        return errors;
    };

    const handleSave = async (index) => {
        try {
            const url = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/l2vpn`;

            // Make sure l2vpnRequestBody contains the required data
            const requestBody = {
                deviceId: l2vpnRequestBody.deviceId,
                instanceName: l2vpnRequestBody.instanceName,
                instanceType: l2vpnRequestBody.instanceType,
                vplsDescription: l2vpnRequestBody.vplsDescription,
                vplsIdentifier: l2vpnRequestBody.vplsIdentifier,
                interfaceList: l2vpnRequestBody.interfaceList,
                peerAddressList: l2vpnRequestBody.peerAddressList,
                peerType: l2vpnRequestBody.peerType 
            };
            
            if (l2vpnRequestBody.instanceType === "vpws") {
                requestBody.pseudowireLinkMode = "primary";
            }

            const response = await axios.post(url, requestBody);
            response?.statusCode === 200 ? toast.success('L2Vpn List Updated Successfully!') : toast.error('Error updating L2Vpn List!');
            console.log('Response:', response);
            if (response?.statusCode === 200) {
                setL2vpnRequestBody({
                    "deviceId": deviceIpAddress,
                    "instanceName": "", // ("vpls" + vplsIdentifier)
                    "instanceType": "",
                    "vplsDescription": "",
                    "vplsIdentifier": "",
                    "interfaceList": [],
                    "peerAddressList": [

                    ],
                    "peerType": "LDP"
                })
                setInterfaceData([{ Interface: null, serviceTemplate: null }])
            }


        } catch (error) {
            console.error('Error:', error);
            toast.error('Error updating L2Vpn List!');
        }
    };


    const handleSubmit = (values, { setSubmitting }) => {
        // Handle form submission logic
        setSubmitting(false);
    };
    const { user, success, error } = useSelector(state => ({
        user: state.Profile.user,
        success: state.Profile.success,
        error: state.Profile.error
    }));

    const handleReset = () => {
        // Reset the value to an initial state (e.g., empty string)
        setL2vpnRequestBody({
            "deviceId": deviceIpAddress,
            "instanceName": "", // ("vpls" + vplsIdentifier)
            "instanceType": "",
            "vplsDescription": "",
            "vplsIdentifier": "",
            "interfaceList": [],
            "peerAddressList": [

            ],
            "peerType": "LDP"
        })
        setInterfaceData([{ Interface: null, serviceTemplate: null }])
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


    useEffect(() => {
        const requestBody = {
            deviceId: deviceIpAddress
        };
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/service-template/list`, requestBody
        )
            .then(response => {
                setServiceTemplates(response);

            })
            .catch(error => {
                console.error('Error:', error);
            });
        dispatch(getInterfaceData(deviceIpAddress));
    }, [deviceIpAddress]);




    const { usersDataList } = useSelector((state) => ({
        usersDataList: state.Users.usersDataList,
    }));
    const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
    const sessionUsername = sessionstoragedata.username

    const currentUser = usersDataList.find((user) => user.username === sessionUsername);

    const isAdmin = currentUser && currentUser.roles.includes("ROLE_ADMIN");


    return (
        <Formik
            initialValues={l2vpnRequestBody}
            validate={validateForm}
            onSubmit={handleSubmit}
        >
            {({ isSubmitting }) => (
                <Form>
                    <div className="card">
                        <div className="card-body">
                            <table className="table ">
                                <tbody>
                                    <tr>
                                        <td className="fw-bold">Type*:</td>
                                        <td>
                                            <div className="mb-3 d-flex">
                                                <div className="form-check ms-2">
                                                    <Field
                                                        type="radio"
                                                        id="VPLS"
                                                        name="instanceType"
                                                        value="vpls"
                                                        className="form-check-input"
                                                        checked={l2vpnRequestBody?.instanceType === "vpls"}
                                                        onChange={(e) => {
                                                            setL2vpnRequestBody(prevState => ({
                                                                ...prevState,
                                                                instanceType: e.target.value
                                                            }));
                                                        }}
                                                    />
                                                    <label
                                                        htmlFor="vpls"
                                                        className={`form-check-label ms-2 ${l2vpnRequestBody.instanceType === "vpls" ? "selected" : ""
                                                            }`}
                                                    >
                                                        VPLS
                                                    </label>
                                                </div>
                                                <div className="form-check ms-3">
                                                    <Field
                                                        type="radio"
                                                        id="VPWS"
                                                        name="instanceType"
                                                        value="vpws"
                                                        checked={l2vpnRequestBody?.instanceType === "vpws"}
                                                        className="form-check-input"
                                                        onChange={() => {
                                                            setL2vpnRequestBody(prevState => ({
                                                                ...prevState,
                                                                instanceType: "vpws"
                                                            }));
                                                        }}
                                                    />
                                                    <label
                                                        htmlFor="VPWS"
                                                        className={`form-check-label ms-2 ${l2vpnRequestBody.instanceType === "vpws" ? "selected" : ""
                                                            }`}
                                                    >
                                                        VPWS
                                                    </label>
                                                </div>
                                            </div>
                                            {/* <ErrorMessage name="instanceType" component="div" className="text-danger" /> */}
                                        </td>

                                    </tr>
                                    <tr>
                                        <td className="fw-bold">VPN ID*:</td>
                                        <td>
                                            <div className="mb-3">
                                                <Field
                                                    type="number"
                                                    id="vplsIdentifier"
                                                    className="form-control"
                                                    name="vplsIdentifier"
                                                    placeholder="VPN ID"
                                                    value={l2vpnRequestBody?.vplsIdentifier}
                                                    onChange={(e) => {
                                                        setL2vpnRequestBody({
                                                            
                                                            ...l2vpnRequestBody,
                                                            vplsIdentifier: e.target.value,
                                                            instanceName: (l2vpnRequestBody.instanceType + e.target.value)
                                                        });
                                                    }}
                                                />
                                                {/* <ErrorMessage name="vplsIdentifier" component="div" className="text-danger" /> */}
                                            </div>
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
                            <div >
                                <div className="mb-3 d-flex align-items-end">
                                    <label htmlFor="Type" className="fw-bold me-2">
                                        Ac Interface*:
                                    </label>
                                    <button
                                        className="btn btn-light d-flex align-items-center justify-content-center"
                                        style={{ borderRadius: "10px", fontSize: "18px", padding: "5px 10px" }}
                                        onClick={handleAddRow}
                                    >
                                        <i className="ri-add-line"></i>
                                    </button>
                                </div>

                                <div className="">
                                    <table className="table align-middle table-nowrap table-bordered">
                                        <thead className="table-light table-responsive" style={{ position: "sticky", top: 0, zIndex: 1 }}>
                                            <tr className="text-center table-responsive">
                                                <th >Interface</th>
                                                <th>Service Template</th>
                                                <th >Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-center">
                                            {interfaceData.map((rowData, index) => (
                                                <tr key={index}>
                                                    <td>
                                                        <Select
                                                            options={filteredInterfaceOptions}
                                                            classNamePrefix="select"
                                                            className="dropdown-select"
                                                            placeholder="Select AC Interfaces"
                                                            value={rowData.Interface}
                                                            onChange={(selectedOptions) => {
                                                                const newData = [...interfaceData];
                                                                newData[index].Interface = selectedOptions;
                                                                setInterfaceData(newData);

                                                                // Update the l2vpnRequestBody with the modified interfaceList
                                                                setL2vpnRequestBody(prevState => ({
                                                                    ...prevState,
                                                                    interfaceList: newData.map(item => ({
                                                                        interfaceName: item.Interface ? item.Interface.value : "",
                                                                        serviceTemplateName: item.serviceTemplate ? item.serviceTemplate.value : ""
                                                                    }))
                                                                }));
                                                            }}
                                                        />
                                                    </td>
                                                    <td>
                                                        <Select
                                                            options={serviceTemplateOptions}
                                                            classNamePrefix="select"
                                                            className="dropdown-select"
                                                            placeholder="Select Service Template"
                                                            value={rowData.serviceTemplate}
                                                            onChange={(selectedOption) => {
                                                                const newData = [...interfaceData];
                                                                newData[index].serviceTemplate = selectedOption;
                                                                setInterfaceData(newData);

                                                                // Update the l2vpnRequestBody with the modified interfaceList
                                                                setL2vpnRequestBody(prevState => ({
                                                                    ...prevState,
                                                                    interfaceList: newData.map(item => ({
                                                                        interfaceName: item.Interface ? item.Interface.value : "",
                                                                        serviceTemplateName: item.serviceTemplate ? item.serviceTemplate.value : ""
                                                                    }))
                                                                }));
                                                            }}
                                                        />
                                                    </td>
                                                    <td>
                                                        <div className="d-flex justify-content-center">
                                                            <button
                                                                className='btn btn-danger ms-2'
                                                                disabled={isLoading}
                                                                onClick={() => handleRemoveRow(index)}
                                                            >
                                                                {isLoading ? null : <i className="ri-close-circle-line" style={{ fontSize: "15px" }}></i>}
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>

                                    </table>
                                </div>
                            </div>
                            <table className="table table-bordered">
                                <tbody>
                                    <tr>
                                        <td>
                                            <div className="mb-3">
                                                <label htmlFor="peersAddress" className="form-label fw-bold">
                                                    Peers Address*:
                                                </label>
                                                <Field
                                                    type="text"
                                                    style={{ maxWidth: '500px' }}
                                                    placeholder="Enter peerAddress separated by comma"
                                                    className="form-control"
                                                    value={l2vpnRequestBody.peerAddressList.join(',')} // Convert array to comma-separated string
                                                    onChange={(e) => {
                                                        const inputValue = e.target.value;
                                                        const valuesArray = inputValue
                                                            .split(',') // Split the input string by commas
                                                            .map(value => value.trim()); // Remove extra spaces around each value
                                                        setL2vpnRequestBody(prevState => ({
                                                            ...prevState,
                                                            peerAddressList: valuesArray,
                                                        }));
                                                    }}
                                                />

                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div className="mb-3">
                                                <label htmlFor="SignallingProtocol" className="form-label fw-bold">
                                                    Signalling Protocol*:
                                                </label>
                                                <div className="form-check mt-2">
                                                    <Field
                                                        type="radio"
                                                        id="peerTypeLDP"
                                                        name="peerType"
                                                        value="LDP"
                                                        className="form-check-input"
                                                        checked={l2vpnRequestBody?.peerType === "LDP"}
                                                        onChange={(e) => {
                                                            setL2vpnRequestBody(prevState => ({
                                                                ...prevState,
                                                                peerType: e.target.value
                                                            }));
                                                        }}
                                                    />
                                                    <label htmlFor="peerTypeLDP" className="form-check-label  ms-2">
                                                        LDP
                                                    </label>
                                                </div>
                                                <div className="form-check mt-2">
                                                    <Field
                                                        type="radio"
                                                        id="peerTypeBGP"
                                                        name="peerType"
                                                        value="BGP"
                                                        className="form-check-input"
                                                        checked={l2vpnRequestBody?.peerType === "BGP"}
                                                        onChange={(e) => {
                                                            setL2vpnRequestBody(prevState => ({
                                                                ...prevState,
                                                                peerType: e.target.value
                                                            }));
                                                        }}
                                                    />
                                                    <label htmlFor="peerTypeBGP" className="form-check-label  ms-2">
                                                        BGP
                                                    </label>
                                                </div>
                                                <div className="form-check mt-2">
                                                    <Field
                                                        type="radio"
                                                        id="peerTypeManual"
                                                        name="peerType"
                                                        value="Manual"
                                                        className="form-check-input"
                                                        checked={l2vpnRequestBody?.peerType === "Manual"}
                                                        onChange={(e) => {
                                                            setL2vpnRequestBody(prevState => ({
                                                                ...prevState,
                                                                peerType: e.target.value
                                                            }));
                                                        }}
                                                    />
                                                    <label htmlFor="peerTypeManual" className="form-check-label ms-2">
                                                        manual
                                                    </label>
                                                </div>
                                                {/* <ErrorMessage name="SignallingProtocol" component="div" className="text-danger" /> */}
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="mb-3">
                                <label htmlFor="vplsDescription" className="fw-bold">
                                    Description:
                                </label>
                                <Field
                                    as="textarea"
                                    id="vplsDescription"
                                    className="form-control"
                                    name="vplsDescription"
                                    placeholder="Description"
                                    value={l2vpnRequestBody?.vplsDescription}
                                    onChange={(e) => {
                                        setL2vpnRequestBody({
                                            ...l2vpnRequestBody,
                                            vplsDescription: e.target.value,
                                        });
                                    }}

                                />
                                {/* <ErrorMessage name="vplsDescription" component="div" className="text-danger" /> */}
                            </div>

                            {isAdmin && (
                                <div className="d-flex justify-content-end">
                                    <button
                                        type="submit"
                                        className="btn btn-primary me-4"
                                        disabled={isSubmitting}
                                        onClick={handleSave}
                                    >
                                        UPDATE
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-success"
                                        disabled={isSubmitting}
                                        onClick={handleReset}
                                    >
                                        Reset
                                    </button>
                                </div>
                            )}


                        </div>
                    </div>
                </Form>


            )}
        </Formik>


    );
};

export default OcnosL2VpnForm;
