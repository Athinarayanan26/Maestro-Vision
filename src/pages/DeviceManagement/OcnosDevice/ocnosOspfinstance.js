import React, { useState, useEffect } from 'react';
import { useSelector } from "react-redux";
import { isEmpty } from "lodash";
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Loader } from 'feather-icons-react/build/IconComponents';
import { PROTOCOL, DOMAIN, PORT_8081, PORT_8082 } from '../../../helpers/url_helper';

const OcnosOspfInstance = (props) => {
    const deviceIpAddress = useParams().id;
    const [isOpen, setIsOpen] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [ospfInterfaceList, setOspfInterfaceList] = useState(props?.globalSettingData);

    useEffect(() => {
        setOspfInterfaceList(props?.globalSettingData);
    }, [props?.globalSettingData]);

    const [editingIndex, setEditingIndex] = useState(-1);
    const defaultFormValues = {
        areaBorderType: "",
        bfdEnableAllInterfaces: "",
        contextName: "",
        databaseSummary: "",
        deviceId: "",
        disableCspf: "",
        disableGracefulRestart: "",
        disableOpaqueLsa: "",
        disableTrafficEngineering: "",
        enableVrfLite: "",
        floodReduction: "",
        instance: "",
        linkLocalSignaling: "",
        logAdjacencyChanges: "",
        maxDatabaseDescriptors: "",
        ospfId: "",
        p2pRfcIncompatible: "",
        referenceBandwidth: "",
        rfc1583Compatibility: "" ,
        routerId: "",
        shutdown: "",
        vrfName: "",
        /*--------------------
        deviceId: "",
        instance: '',
        vrfName: '',*/
    };
    const initialFormValues = ospfInterfaceList && ospfInterfaceList.length > 0 ? ospfInterfaceList[0] : defaultFormValues;
    const [formValues, setFormValues] = useState({
        "deviceId": deviceIpAddress,
        ...initialFormValues
    });

    const handleEdit = (index) => {
        setEditingIndex(index);
        const interfaeToEdit = ospfInterfaceList[index];
        if (interfaeToEdit) {
            setFormValues({
                areaBorderType: interfaeToEdit?.areaBorderType || "",
                bfdEnableAllInterfaces: interfaeToEdit?.bfdEnableAllInterfaces || "",
                contextName: interfaeToEdit?.contextName || "",
                databaseSummary: interfaeToEdit?.databaseSummary || "",
                deviceId: interfaeToEdit?.deviceId || "",
                disableCspf: interfaeToEdit?.disableCspf || "",
                disableGracefulRestart: interfaeToEdit?.disableGracefulRestart || "",
                disableOpaqueLsa: interfaeToEdit?.disableOpaqueLsa || "",
                disableTrafficEngineering: interfaeToEdit?.disableTrafficEngineering || "",
                enableVrfLite: interfaeToEdit?.enableVrfLite || "",
                floodReduction: interfaeToEdit?.floodReduction || "",
                instance: interfaeToEdit?.instance || "",
                linkLocalSignaling: interfaeToEdit?.linkLocalSignaling || "",
                logAdjacencyChanges: interfaeToEdit?.logAdjacencyChanges || "",
                maxDatabaseDescriptors: interfaeToEdit?.maxDatabaseDescriptors || "",
                ospfId: interfaeToEdit?.ospfId || "",
                p2pRfcIncompatible: interfaeToEdit?.p2pRfcIncompatible || "",
                referenceBandwidth: interfaeToEdit?.referenceBandwidth || "",
                rfc1583Compatibility: interfaeToEdit?.rfc1583Compatibility || "",
                routerId: interfaeToEdit?.routerId || "",
                shutdown: interfaeToEdit?.shutdown || "",
                vrfName: interfaeToEdit?.vrfName || "",
                /*------------
                deviceId: interfaeToEdit?.deviceId || "",
                instance: interfaeToEdit?.instance || "",
                vrfName: interfaeToEdit?.vrfName || "",*/
            });
        }
        setOspfInterfaceList(props?.globalSettingData)
    };

    const handlegetData = async (index) => {
        const requestBody = {
            deviceId: deviceIpAddress
        };

        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/ospf/list`, requestBody)
            .then(response => {
                //ospfInterfaceDTOList
                setOspfInterfaceList(response.ospfInstanceDTOList);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
            });
    };

    const handleSave = async (index) => {
        const updatedInterfaceList = [...ospfInterfaceList];
        const interfaeToEdit = ospfInterfaceList[index];
        const editedInterface = {};
        for (const key in formValues) {
            if (formValues[key] !== interfaeToEdit[key]) {
                editedInterface[key] = formValues[key];
            }
        }
        updatedInterfaceList[index] = {
            ...interfaeToEdit,
            ...editedInterface
        };
        const InterfaceToUpdate = updatedInterfaceList.filter((peer, idx) => idx === index || !peer.id);
        const url = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/ospf/instance`;
        const requestBody = {
            deviceId: deviceIpAddress,
            ...editedInterface
        };
        const cleanedRequestBody = removeEmptyFields(requestBody);

        setIsLoading(true);
        try {
            const response = await axios.post(url, cleanedRequestBody);

            if (response?.statusCode === 200) {
                toast.success('Interface updated successfully!');
                setTimeout(() => {
                    handlegetData();
                }, 3000);
            } else {
                toast.error('Error saving Interface!');
                setOspfInterfaceList(props.globalSettingData);
            }
            props?.handleInterfaceRefresh(response);

        } catch (error) {
            console.error('Error:', error);
        }

        setEditingIndex(-1);

        setFormValues({
            areaBorderType: "",
            bfdEnableAllInterfaces: false,
            contextName: "",
            databaseSummary: false,
            deviceId: deviceIpAddress,
            disableCspf: false,
            disableGracefulRestart: false,
            disableOpaqueLsa: false,
            disableTrafficEngineering: false,
            enableVrfLite: false,
            floodReduction: false,
            instance: "",
            linkLocalSignaling: false,
            logAdjacencyChanges: breif,
            maxDatabaseDescriptors: 64,
            ospfId: "",
            p2pRfcIncompatible: false,
            referenceBandwidth: "",
            rfc1583Compatibility: "",
            routerId: "",
            shutdown: "",
            vrfName: "",
            /*------------------
            deviceId: deviceIpAddress,
            instance: '',
            vrfName: ''*/
        });
        setIsLoading(false);
    };



    const resetEditing = () => {
        const originalInterfaceData = ospfInterfaceList[editingIndex];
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
            const response = await axios.delete(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/ospf/instance`, {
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
        setOspfInterfaceList(props?.globalSettingData);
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
            <div class="accordion" id="accordionExample">
                <div className={`accordion-item ${isOpen ? 'show' : ''}`}>
                    <h2 class="accordion-header" id="headingOne">
                        <button class="accordion-button" className="accordion-button"

                            onClick={handleToggle}
                            aria-expanded={isOpen ? 'true' : 'false'}
                            aria-controls="collapseOne" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne"  >
                            OSPF Instance

                        </button>
                    </h2>
                    <div
                        id="collapseOne"
                        className={`accordion-collapse collapse ${isOpen ? 'show' : ''}`}
                        aria-labelledby="headingOne"
                    >
                        <div class="accordion-body">
                            <div className='row'>

                                <div className='col-2 d-flex justify-content-end mt-2 mb-4'>
                                    {/* {isAdmin && (
                                        <button class="d-flex justify-content-end" style={{ position: 'relative' }} className="btn btn-success" onClick={handleAdd}>
                                            <i class="ri-menu-add-line   align-middle me-1"></i>ADD INSTANCE
                                        </button>
                                    )} */}
                                </div>
                            </div>
                            <div style={{ overflowX: "auto", maxHeight: "710px" }}>
                                <table className="table align-middle table-nowrap table-bordered">
                                    <thead className="table-light" style={{ position: "sticky", top: 0, zIndex: 1 }}>
                                        <tr>
                                            <th style={{ position: 'sticky', right: "0px", }}>S No</th>
                                            <th > Ospf Id</th>
                                            <th > Vrf Name</th>
                                            <th > Router Id</th>
                                            <th > Area Border</th>
                                            <th > Bfd </th>
                                            <th > Context Name</th>
                                            <th > Database Summary</th>
                                            <th > Disable Cspf</th>
                                            <th > Disable Graceful Restart</th>
                                            <th > Disable Opaque Lsa</th>
                                            <th > Disable Traffic Engineering</th>
                                            <th > Enable Vrf Lite</th>
                                            <th > Flood Reduction</th>
                                            <th > Instance</th>
                                            <th > Link Local Signaling</th>
                                            <th > Log Adjacency Changes</th>
                                            <th > Max Database Descriptors</th>
                                            <th > p2pRfcIncompatible</th>
                                            <th > referenceBandwidth</th>
                                            <th > rfc1583Compatibility</th>
                                            <th > shutdown</th>
                                            
                                            <>
                                                {isAdmin && (
                                                    <th style={{ position: 'sticky', right: "0px", }}>Action</th>
                                                )}
                                            </>
                                        </tr>
                                    </thead>
                                    <tbody className="text-center">

                                        {ospfInterfaceList?.map((inter, index) => (

                                            <tr key={inter.deviceId}>

                                                <td style={{ position: 'sticky', left: "0px" }}>

                                                    <span>{index}</span>

                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            name="ospfId"
                                                            style={{ width: "200px" }}
                                                            className={`form-control d-flex`}
                                                            value={formValues?.ospfId}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'instance': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.instance}</span>
                                                    )}
                                                </td>

                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px" }}
                                                            name="vrfName"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.vrfName}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'vrfName': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.vrfName}</span>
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

export default OcnosOspfInstance;


