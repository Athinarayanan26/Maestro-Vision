import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";
import { getUserData } from "../../../store/user/action";


const generateData = () => {

    const newData = [
        {
            "id": 1,
            "ospfId": "10",
            "vrfName": "myVRF",
            "routerId": "192.168.0.1",
            "floodReduction": "enabled",
            "rfc1583Compatibility": true,
            "databaseSummary": "sample summary",
            "bfdEnableAllInterfaces": true,
            "logAdjacencyChanges": "enabled",
            "shutdown": false,
            "areaBorderType": "ABR1",
            "referenceBandwidth": '10000',
            "maxDatabaseDescriptors": '50',
            "p2pRfcIncompatible": false,
            "contextName": "OSPF_Context",
            "disableCspf": false,
            "enableVrfLite": true,
            "disableOpaqueLsa": true,
            "disableTrafficEngineering": true,
            "disableGracefulRestart": false,
            "linkLocalSignaling": "enabled"
        },
        {
            "id": 2,
            "ospfId": "11",
            "vrfName": "myVRF",
            "routerId": "192.168.0.1",
            "floodReduction": "enabled",
            "rfc1583Compatibility": true,
            "databaseSummary": "sample summary",
            "bfdEnableAllInterfaces": true,
            "logAdjacencyChanges": "enabled",
            "shutdown": false,
            "areaBorderType": "ABR1",
            "referenceBandwidth": '10000',
            "maxDatabaseDescriptors": '50',
            "p2pRfcIncompatible": false,
            "contextName": "OSPF_Context",
            "disableCspf": false,
            "enableVrfLite": true,
            "disableOpaqueLsa": true,
            "disableTrafficEngineering": true,
            "disableGracefulRestart": false,
            "linkLocalSignaling": "enabled"
        },
        {
            "id": 3,
            "ospfId": "12",
            "vrfName": "myVRF",
            "routerId": "192.168.0.1",
            "floodReduction": "enabled",
            "rfc1583Compatibility": true,
            "databaseSummary": "sample summary",
            "bfdEnableAllInterfaces": true,
            "logAdjacencyChanges": "enabled",
            "shutdown": false,
            "areaBorderType": "ABR1",
            "referenceBandwidth": '10000',
            "maxDatabaseDescriptors": '50',
            "p2pRfcIncompatible": false,
            "contextName": "OSPF_Context",
            "disableCspf": false,
            "enableVrfLite": true,
            "disableOpaqueLsa": true,
            "disableTrafficEngineering": true,
            "disableGracefulRestart": false,
            "linkLocalSignaling": "enabled"
        },
        {
            "id": 4,
            "ospfId": "10",
            "vrfName": "myVRF",
            "routerId": "192.168.0.1",
            "floodReduction": "enabled",
            "rfc1583Compatibility": true,
            "databaseSummary": "sample summary",
            "bfdEnableAllInterfaces": true,
            "logAdjacencyChanges": "enabled",
            "shutdown": false,
            "areaBorderType": "ABR1",
            "referenceBandwidth": '10000',
            "maxDatabaseDescriptors": '50',
            "p2pRfcIncompatible": false,
            "contextName": "OSPF_Context",
            "disableCspf": false,
            "enableVrfLite": true,
            "disableOpaqueLsa": true,
            "disableTrafficEngineering": true,
            "disableGracefulRestart": false,
            "linkLocalSignaling": "enabled"
        },
        {
            "id": 5,
            "ospfId": "13",
            "vrfName": "myVRF",
            "routerId": "192.168.0.1",
            "floodReduction": "enabled",
            "rfc1583Compatibility": true,
            "databaseSummary": "sample summary",
            "bfdEnableAllInterfaces": true,
            "logAdjacencyChanges": "enabled",
            "shutdown": false,
            "areaBorderType": "ABR1",
            "referenceBandwidth": '10000',
            "maxDatabaseDescriptors": '50',
            "p2pRfcIncompatible": false,
            "contextName": "OSPF_Context",
            "disableCspf": false,
            "enableVrfLite": true,
            "disableOpaqueLsa": true,
            "disableTrafficEngineering": true,
            "disableGracefulRestart": false,
            "linkLocalSignaling": "enabled"
        },
        {
            "id": 6,
            "ospfId": "14",
            "vrfName": "myVRF",
            "routerId": "192.168.0.1",
            "floodReduction": "enabled",
            "rfc1583Compatibility": true,
            "databaseSummary": "sample summary",
            "bfdEnableAllInterfaces": true,
            "logAdjacencyChanges": "enabled",
            "shutdown": false,
            "areaBorderType": "ABR1",
            "referenceBandwidth": '10000',
            "maxDatabaseDescriptors": '50',
            "p2pRfcIncompatible": false,
            "contextName": "OSPF_Context",
            "disableCspf": false,
            "enableVrfLite": true,
            "disableOpaqueLsa": true,
            "disableTrafficEngineering": true,
            "disableGracefulRestart": false,
            "linkLocalSignaling": "enabled"
        },
        {
            "id": 7,
            "ospfId": "15",
            "vrfName": "myVRF",
            "routerId": "192.168.0.1",
            "floodReduction": "enabled",
            "rfc1583Compatibility": true,
            "databaseSummary": "sample summary",
            "bfdEnableAllInterfaces": true,
            "logAdjacencyChanges": "enabled",
            "shutdown": false,
            "areaBorderType": "ABR1",
            "referenceBandwidth": '10000',
            "maxDatabaseDescriptors": '50',
            "p2pRfcIncompatible": false,
            "contextName": "OSPF_Context",
            "disableCspf": false,
            "enableVrfLite": true,
            "disableOpaqueLsa": true,
            "disableTrafficEngineering": true,
            "disableGracefulRestart": false,
            "linkLocalSignaling": "enabled"
        },
    ];
    return newData;
};

const OcnosOspf = () => {
    const [data, setData] = useState(generateData());
    const [editingId, setEditingId] = useState(null);
    const [formValues, setFormValues] = useState({
        ospfId: '',
        vrfName: '',
        routerId: '',
        floodReduction: '',
        rfc1583Compatibility: '',
        databaseSummary: '',
        bfdEnableAllInterfaces: '',
        logAdjacencyChanges: '',
        shutdown: '',
        areaBorderType: '',
        referenceBandwidth: '',
        maxDatabaseDescriptors: '',
        p2pRfcIncompatible: '',
        contextName: '',
        disableCspf: '',
        enableVrfLite: '',
        disableOpaqueLsa: '',
        disableTrafficEngineering: '',
        disableGracefulRestart: '',
        linkLocalSignaling: '',
    });
    const dispatch = useDispatch();
    const [isOpen, setIsOpen] = useState(true);
    const [userId, setUserId] = useState("");
    const [userName, setUserName] = useState("");
    const [role, setRole] = useState("");
    const handleToggle = () => {
        setIsOpen((prevState) => !prevState); // Toggle the isOpen state
    };
    useEffect(() => {
        dispatch(getUserData());
    }, []);
    const handleEdit = (id) => {
        setEditingId(id);
        const selectedItem = data.find(item => item.id === id);
        setFormValues({
            ospfId: selectedItem.ospfId,
            vrfName: selectedItem.vrfName,
            routerId: selectedItem.routerId,
            floodReduction: selectedItem.floodReduction,
            rfc1583Compatibility: selectedItem.rfc1583Compatibility,
            databaseSummary: selectedItem.databaseSummary,
            bfdEnableAllInterfaces: selectedItem.bfdEnableAllInterfaces,
            logAdjacencyChanges: selectedItem.logAdjacencyChanges,
            shutdown: selectedItem.shutdown,
            areaBorderType: selectedItem.areaBorderType,
            referenceBandwidth: selectedItem.referenceBandwidth,
            maxDatabaseDescriptors: selectedItem.maxDatabaseDescriptors,
            p2pRfcIncompatible: selectedItem.p2pRfcIncompatible,
            contextName: selectedItem.contextName,
            disableCspf: selectedItem.disableCspf,
            enableVrfLite: selectedItem.enableVrfLite,
            disableOpaqueLsa: selectedItem.disableOpaqueLsa,
            disableTrafficEngineering: selectedItem.disableTrafficEngineering,
            disableGracefulRestart: selectedItem.disableGracefulRestart,
            linkLocalSignaling: selectedItem.linkLocalSignaling

        });

    };

    const handleSave = (id) => {
        const updatedData = data.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    ospfId: formValues.ospfId,
                    vrfName: formValues.vrfName,
                    routerId: formValues.routerId,
                    floodReduction: formValues.floodReduction,
                    rfc1583Compatibility: formValues.rfc1583Compatibility,
                    databaseSummary: formValues.databaseSummary,
                    bfdEnableAllInterfaces: formValues.bfdEnableAllInterfaces,
                    logAdjacencyChanges: formValues.logAdjacencyChanges,
                    shutdown: formValues.shutdown,
                    areaBorderType: formValues.areaBorderType,
                    referenceBandwidth: formValues.referenceBandwidth,
                    maxDatabaseDescriptors: formValues.maxDatabaseDescriptors,
                    p2pRfcIncompatible: formValues.p2pRfcIncompatible,
                    contextName: formValues.contextName,
                    disableCspf: formValues.disableCspf,
                    enableVrfLite: formValues.enableVrfLite,
                    disableOpaqueLsa: formValues.disableOpaqueLsa,
                    disableTrafficEngineering: formValues.disableTrafficEngineering,
                    disableGracefulRestart: formValues.disableGracefulRestart,
                    linkLocalSignaling: formValues.linkLocalSignaling,


                };

            }
            return item;
        });
        setData(updatedData);
        setEditingId(null);
        setFormValues({
            ospfId: '',
            vrfName: '',
            routerId: '',
            rfc1583Compatibility: '',
            databaseSummary: '',
            bfdEnableAllInterfaces: '',
            logAdjacencyChanges: '',
            shutdown: '',
            areaBorderType: '',
            referenceBandwidth: '',
            maxDatabaseDescriptors: '',
            p2pRfcIncompatible: '',
            contextName: '',
            disableCspf: '',
            enableVrfLite: '',
            disableOpaqueLsa: '',
            disableTrafficEngineering: '',
            disableGracefulRestart: '',
            linkLocalSignaling: '',
        });

    };


    const handleRemove = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormValues({
            ospfId: '',
            vrfName: '',
            routerId: '',
            floodReduction: '',
            rfc1583Compatibility: '',
            databaseSummary: '',
            bfdEnableAllInterfaces: '',
            logAdjacencyChanges: '',
            shutdown: '',
            areaBorderType: '',
            referenceBandwidth: '',
            maxDatabaseDescriptors: '',
            p2pRfcIncompatible: '',
            contextName: '',
            disableCspf: '',
            enableVrfLite: '',
            disableOpaqueLsa: '',
            disableTrafficEngineering: '',
            disableGracefulRestart: '',
            linkLocalSignaling: '',
        });

    };


    const handleAdd = () => {
        const newId = data.length + 1;
        const newRow = {
            id: newId,
            ospfId: formValues.ospfId,
            vrfName: formValues.ospfId ? formValues.vrfName : '',
            routerId: formValues.ospfId ? formValues.routerId : '',
            floodReduction: formValues.ospfId ? formValues.floodReduction : '',
            rfc1583Compatibility: formValues.ospfId ? formValues.rfc1583Compatibility : '',
            databaseSummary: formValues.ospfId ? formValues.databaseSummary : '',
            bfdEnableAllInterfaces: formValues.ospfId ? formValues.bfdEnableAllInterfaces : '',
            logAdjacencyChanges: formValues.ospfId ? formValues.logAdjacencyChanges : '',
            shutdown: formValues.ospfId ? formValues.shutdown : '',
            areaBorderType: formValues.ospfId ? formValues.areaBorderType : '',
            referenceBandwidth: formValues.ospfId ? formValues.referenceBandwidth : '',
            p2pRfcIncompatible: formValues.ospfId ? formValues.p2pRfcIncompatible : '',
            contextName: formValues.ospfId ? formValues.contextName : '',
            disableCspf: formValues.ospfId ? formValues.disableCspf : '',
            enableVrfLite: formValues.ospfId ? formValues.enableVrfLite : '',
            disableOpaqueLsa: formValues.ospfId ? formValues.disableOpaqueLsa : '',
            disableTrafficEngineering: formValues.ospfId ? formValues.disableTrafficEngineering : '',
            disableGracefulRestart: formValues.ospfId ? formValues.disableGracefulRestart : '',
            linkLocalSignaling: formValues.ospfId ? formValues.linkLocalSignaling : ''
        };

        setData([newRow, ...data]);
        setEditingId(newId);
        setFormValues(prevValues => ({
            ...prevValues,
            vrfName: formValues.ospfId ? prevValues.vrfName : '',
            routerId: formValues.ospfId ? prevValues.routerId : '',
            floodReduction: formValues.ospfId ? prevValues.floodReduction : '',
            rfc1583Compatibility: formValues.ospfId ? prevValues.rfc1583Compatibility : '',
            databaseSummary: formValues.ospfId ? prevValues.databaseSummary : '',
            bfdEnableAllInterfaces: formValues.ospfId ? prevValues.bfdEnableAllInterfaces : '',
            logAdjacencyChanges: formValues.ospfId ? prevValues.logAdjacencyChanges : '',
            shutdown: formValues.ospfId ? prevValues.shutdown : '',
            areaBorderType: formValues.ospfId ? prevValues.areaBorderType : '',
            referenceBandwidth: formValues.ospfId ? prevValues.referenceBandwidth : '',
            p2pRfcIncompatible: formValues.ospfId ? prevValues.p2pRfcIncompatible : '',
            contextName: formValues.ospfId ? prevValues.contextName : '',
            disableCspf: formValues.ospfId ? prevValues.disableCspf : '',
            enableVrfLite: formValues.ospfId ? prevValues.enableVrfLite : '',
            disableOpaqueLsa: formValues.ospfId ? prevValues.disableOpaqueLsa : '',
            disableTrafficEngineering: formValues.ospfId ? prevValues.disableTrafficEngineering : '',
            disableGracefulRestart: formValues.ospfId ? prevValues.disableGracefulRestart : '',
            linkLocalSignaling: formValues.ospfId ? prevValues.linkLocalSignaling : ''
        }));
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
            setUserId(obj.id);
            setUserName(obj.username);
            setRole(obj.roles);
        }
    }, [user]);

    const { usersDataList } = useSelector((state) => ({
        usersDataList: state.Users.usersDataList,
    }));
    const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
    const sessionUserId = sessionstoragedata.id
    const sessionUsername = sessionstoragedata.username

    const currentUser = usersDataList.find((user) => user.username === sessionUsername);

    console.log(currentUser, sessionUsername);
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
                                <div className='col-10'></div>
                                <div className='col-2 d-flex justify-content-end mt-2 mb-4'>
                                    {isAdmin && (
                                        <button class="d-flex justify-content-end" style={{ position: 'relative' }} className="btn btn-success" onClick={handleAdd}>
                                            <i class="ri-menu-add-line   align-middle me-1"></i>ADD INSTANCE
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div style={{ overflowX: "auto", maxHeight: "710px" }}>
                                <table className="table align-middle table-nowrap table-bordered">
                                    <thead className="table-light" style={{ position: "sticky", top: 0, zIndex: 1 }}>
                                        <tr>
                                            {/* {Object.keys(data[0]).map(key => (
                                                <th key={key}>{key}</th>
                                            ))} */}
                                            <th>S No</th>
                                            <th style={{ position: 'sticky', left: "0px", }} className='table-primary' >OSPF ID</th>
                                            <th > VRF Name</th>
                                            <th > Router ID</th>
                                            <th > Flood Reduction</th>
                                            <th > rfc1583Compatibility</th>
                                            <th > databaseSummary</th>
                                            <th >bfdEnableAllInterfaces</th>
                                            <th >logAdjacencyChanges</th>
                                            <th >shutdown</th>
                                            <th >areaBorderType</th>
                                            <th >referenceBandwidth</th>
                                            <th >maxDatabaseDescriptors</th>
                                            <th >p2pRfcIncompatible</th>
                                            <th >contextName</th>
                                            <th >disableCspf</th>
                                            <th >enableVrfLite</th>
                                            <th>disableOpaqueLsa</th>
                                            <th >disableTrafficEngineering</th>
                                            <th >disableGracefulRestart</th>
                                            <th >linkLocalSignaling</th>
                                            {isAdmin && (
                                                <th style={{ position: 'sticky', right: "0px", }}>Action</th>)}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map(item => (
                                            <tr key={item.id}>
                                                <td>{item.id.toString()}</td>
                                                <td style={{ position: 'sticky', left: "0px", }} className='table-primary'>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="text"

                                                            style={{ width: "100px" }}
                                                            value={formValues.ospfId}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                ospfId: e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        item.ospfId
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "100px" }}
                                                            type="text"
                                                            value={formValues.vrfName}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                vrfName: e.target.value
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        item.vrfName
                                                    )}
                                                </td>

                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "100px" }}
                                                            type="text"
                                                            value={formValues.routerId}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                routerId: e.target.value
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        item.routerId
                                                    )}
                                                </td>
                                                <td className='d-flex justify-content-center'>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ fontSize: "120%" }}
                                                            type="checkbox"
                                                            checked={formValues.floodReduction}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                floodReduction: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.floodReduction ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.rfc1583Compatibility}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                rfc1583Compatibility: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.rfc1583Compatibility ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues.databaseSummary}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                databaseSummary: e.target.value
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        item.databaseSummary
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.bfdEnableAllInterfaces}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                bfdEnableAllInterfaces: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.bfdEnableAllInterfaces ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.logAdjacencyChanges}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                logAdjacencyChanges: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.logAdjacencyChanges ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.shutdown}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                shutdown: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.shutdown ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "100px" }}
                                                            type="text"
                                                            value={formValues.areaBorderType}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                areaBorderType: e.target.value
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        item.areaBorderType
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "100px" }}
                                                            type="text"
                                                            value={formValues.referenceBandwidth}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                referenceBandwidth: e.target.value
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        item.referenceBandwidth
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "100px" }}
                                                            type="text"
                                                            value={formValues.maxDatabaseDescriptors}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                maxDatabaseDescriptors: e.target.value
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        item.maxDatabaseDescriptors
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.p2pRfcIncompatible}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                p2pRfcIncompatible: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.p2pRfcIncompatible ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "100px" }}
                                                            type="text"
                                                            value={formValues.contextName}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                contextName: e.target.value
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        item.contextName
                                                    )}
                                                </td>

                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.disableCspf}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                disableCspf: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.disableCspf ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.enableVrfLite}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                enableVrfLite: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.enableVrfLite ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.disableOpaqueLsa}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                disableOpaqueLsa: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.disableOpaqueLsa ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.disableTrafficEngineering}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                disableTrafficEngineering: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.disableTrafficEngineering ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.disableGracefulRestart}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                disableGracefulRestart: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.disableGracefulRestart ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues.linkLocalSignaling}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                linkLocalSignaling: e.target.checked
                                                            }))}
                                                            disabled={!formValues.ospfId}
                                                        />
                                                    ) : (
                                                        <span>{item.linkLocalSignaling ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>

                                                {isAdmin && (
                                                    <td style={{ position: 'sticky', right: "0px", }}>
                                                        {editingId === item.id ? (
                                                            <>
                                                                <button className=" btn btn-light  ml-2" onClick={() => handleSave(item.id)}><i class="ri-save-line"></i></button>
                                                                <button className='btn btn-danger ml-2' onClick={handleCancel}><i class="ri-close-circle-line" style={{ fontSize: "15px" }}></i></button>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <button className="btn btn-warning  ml-2" onClick={() => handleEdit(item.id)}>
                                                                    <i class="ri-file-edit-line"></i></button>
                                                                <button className="btn btn-danger  ml-2" onClick={() => handleRemove(item.id)}><i className="ri-delete-bin-2-line"></i></button>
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



                {/* <div className={`accordion-item ${isOpen ? 'show' : ''}`}>
                    <h2 class="accordion-header" id="headingTwo">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-controls="collapseTwo" onClick={handleToggle}
                            aria-expanded={isOpen ? 'true' : 'false'}>
                            OSPF Interface
                        </button>
                    </h2>
                    <div
                        id="collapseTwo"
                        className={`accordion-collapse collapse ${isOpen ? 'show' : ''}`}
                        aria-labelledby="headingTwo"
                    >
                        <div class="accordion-body">
                            <button style={{ position: 'relative' }} className="btn btn-success" onClick={handleAdd}>
                                Add
                            </button>
                            <div style={{ overflowX: "auto", maxHeight: "710px" }}>
                                <table className="table align-middle table-nowrap">
                                    <thead className="table-light" style={{ position: "sticky", top: 0, zIndex: 1 }}>
                                        <tr>
                                            <th>ospfId</th>
                                            <th>Age</th>
                                            <th>Action</th>

                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map(item => (
                                            <tr key={item.id}>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="text"
                                                            value={ospfId}
                                                            className="form-control"
                                                            onChange={e => setOspfID(e.target.value)} />
                                                    ) : (
                                                        item.ospfId
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            className="form-control"
                                                            type="number"
                                                            value={newAge}
                                                            onChange={e => setNewAge(e.target.value)} />
                                                    ) : (
                                                        item.age
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <>
                                                            <button className=" btn btn-light  ml-2" onClick={() => handleSave(item.id)}><i class="ri-save-line"></i></button>
                                                            <button className='btn btn-danger' onClick={handleCancel}><i class="ri-close-circle-line" style={{ fontFamily: "15px" }}></i></button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button className=" btn btn-light  ml-2" onClick={() => handleEdit(item.id)}>
                                                                <i class="ri-file-edit-line"></i></button>
                                                            <button className="btn btn-danger  ml-2" onClick={() => handleRemove(item.id)}><i className="ri-delete-bin-2-line"></i></button>
                                                        </>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div> */}

            </div>


        </>
    );
};

export default OcnosOspf;


