import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";
import { useParams } from "react-router-dom";
import { getISISData } from "../../../store/Interfaces/action";
const generateData = () => {
    const newData = [
        {
            "id": 1,
            "cost": "0",
            "priority": "0",
            "mtu-ignore": false,
            "name": "",
            "network-type": "",
            "disable-all-ospf": false,
            "traffic-engineering-metric": "0",
            "mtu": "0",
            "enable-flood-reduction": false,
            "enable-demand-circuit": false,
            "enable-bfd": false,
            "disable-fast-reroute": false,
            "ldp-igp-sync-enable": false,
            "holddown-timer": "0",
            "dead-interval": "0",
            "hello-interval": "0",
            "transmit-delay": "0",
            "retransmission-interval": "0",
            "resync-timeout": "0",
            "authentication-type": "",
            "key": "",
            "message-digest-id": "",
            "message-digest-encryption-type": "",
            "message-digest-key": "",
        },
        {
            "id": 2,
            "cost": "0",
            "priority": "0",
            "mtu-ignore": false,
            "name": "",
            "network-type": "",
            "disable-all-ospf": false,
            "traffic-engineering-metric": "0",
            "mtu": "0",
            "enable-flood-reduction": false,
            "enable-demand-circuit": false,
            "enable-bfd": false,
            "disable-fast-reroute": false,
            "ldp-igp-sync-enable": false,
            "holddown-timer": "0",
            "dead-interval": "0",
            "hello-interval": "0",
            "transmit-delay": "0",
            "retransmission-interval": "0",
            "resync-timeout": "0",
            "authentication-type": "",
            "key": "",
            "message-digest-id": "",
            "message-digest-encryption-type": "",
            "message-digest-key": "",
        },
        {
            "id": 3,
            "cost": "0",
            "priority": "0",
            "mtu-ignore": false,
            "name": "",
            "network-type": "",
            "disable-all-ospf": false,
            "traffic-engineering-metric": "0",
            "mtu": "0",
            "enable-flood-reduction": false,
            "enable-demand-circuit": false,
            "enable-bfd": false,
            "disable-fast-reroute": false,
            "ldp-igp-sync-enable": false,
            "holddown-timer": "0",
            "dead-interval": "0",
            "hello-interval": "0",
            "transmit-delay": "0",
            "retransmission-interval": "0",
            "resync-timeout": "0",
            "authentication-type": "",
            "key": "",
            "message-digest-id": "",
            "message-digest-encryption-type": "",
            "message-digest-key": "",
        },
        {
            "id": 4,
            "cost": "0",
            "priority": "0",
            "mtu-ignore": false,
            "name": "",
            "network-type": "",
            "disable-all-ospf": false,
            "traffic-engineering-metric": "0",
            "mtu": "0",
            "enable-flood-reduction": false,
            "enable-demand-circuit": false,
            "enable-bfd": false,
            "disable-fast-reroute": false,
            "ldp-igp-sync-enable": false,
            "holddown-timer": "0",
            "dead-interval": "0",
            "hello-interval": "0",
            "transmit-delay": "0",
            "retransmission-interval": "0",
            "resync-timeout": "0",
            "authentication-type": "",
            "key": "",
            "message-digest-id": "",
            "message-digest-encryption-type": "",
            "message-digest-key": "",
        },
        {
            "id": 5,
            "cost": "0",
            "priority": "0",
            "mtu-ignore": false,
            "name": "",
            "network-type": "",
            "disable-all-ospf": false,
            "traffic-engineering-metric": "0",
            "mtu": "0",
            "enable-flood-reduction": false,
            "enable-demand-circuit": false,
            "enable-bfd": false,
            "disable-fast-reroute": false,
            "ldp-igp-sync-enable": false,
            "holddown-timer": "0",
            "dead-interval": "0",
            "hello-interval": "0",
            "transmit-delay": "0",
            "retransmission-interval": "0",
            "resync-timeout": "0",
            "authentication-type": "",
            "key": "",
            "message-digest-id": "",
            "message-digest-encryption-type": "",
            "message-digest-key": "",
        },
        {
            "id": 6,
            "cost": "0",
            "priority": "0",
            "mtu-ignore": false,
            "name": "",
            "network-type": "",
            "disable-all-ospf": false,
            "traffic-engineering-metric": "0",
            "mtu": "0",
            "enable-flood-reduction": false,
            "enable-demand-circuit": false,
            "enable-bfd": false,
            "disable-fast-reroute": false,
            "ldp-igp-sync-enable": false,
            "holddown-timer": "0",
            "dead-interval": "0",
            "hello-interval": "0",
            "transmit-delay": "0",
            "retransmission-interval": "0",
            "resync-timeout": "0",
            "authentication-type": "",
            "key": "",
            "message-digest-id": "",
            "message-digest-encryption-type": "",
            "message-digest-key": "",
        },
        {
            "id": 7,
            "cost": "0",
            "priority": "0",
            "mtu-ignore": false,
            "name": "",
            "network-type": "",
            "disable-all-ospf": false,
            "traffic-engineering-metric": "0",
            "mtu": "0",
            "enable-flood-reduction": false,
            "enable-demand-circuit": false,
            "enable-bfd": false,
            "disable-fast-reroute": false,
            "ldp-igp-sync-enable": false,
            "holddown-timer": "0",
            "dead-interval": "0",
            "hello-interval": "0",
            "transmit-delay": "0",
            "retransmission-interval": "0",
            "resync-timeout": "0",
            "authentication-type": "",
            "key": "",
            "message-digest-id": "",
            "message-digest-encryption-type": "",
            "message-digest-key": "",
        },
    ];
    return newData;
};

const Isis = () => {

    const [userId, setUserId] = useState("");
    const [userName, setUserName] = useState("");
    const [role, setRole] = useState("");
    const [data, setData] = useState(generateData());
    const [editingId, setEditingId] = useState(null);
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;

    const [formValues, setFormValues] = useState({
        "cost": "",
        "priority": "",
        "mtu-ignore": "",
        "name": "",
        "network-type": "",
        "disable-all-ospf": "",
        "traffic-engineering-metric": "",
        "mtu": "",
        "enable-flood-reduction": "",
        "enable-demand-circuit": "",
        "enable-bfd": "",
        "disable-fast-reroute": "",
        "ldp-igp-sync-enable": "",
        "holddown-timer": "",
        "dead-interval": "",
        "hello-interval": "",
        "transmit-delay": "",
        "retransmission-interval": "",
        "resync-timeout": "",
        "authentication-type": "",
        "key": "",
        "message-digest-id": "",
        "message-digest-encryption-type": "",
        "message-digest-key": "",

        http://localhost:8081

        {

            "authentication": "string",

            "bfd": "string",

            "circuitType": "string",

            "csnpInterval": "10",

            "deviceId": "172.27.1.199",

            "fastReroute": "string",

            "hello": "1",

            "helloInterval": "10",

            "helloMultiplier": "3",

            "interfaceName": "string",

            "ipv4InstanceTag": "12",

            "lspInterval": "33",

            "meshGroup": "string",

            "metric": "10",

            "network": "string",

            "password": "string",

            "priority": "64",

            "restartHelloInterval": "3",

            "retransmitInterval": "5",

            "tag": "3",

            "teMetric": "10",

            "wideMetric": "10"

        }
    });

    useEffect(() => {
        dispatch(getISISData(deviceIpAddress));
    }, [dispatch]);
    const [isOpen, setIsOpen] = useState(true);

    const handleToggle = () => {
        setIsOpen((prevState) => !prevState); // Toggle the isOpen state
    };

    const handleEdit = (id) => {
        setEditingId(id);
        const selectedItem = data.find(item => item.id === id);
        setFormValues({
            "cost": selectedItem?.cost,
            "priority": selectedItem?.priority,
            "mtu-ignore": selectedItem?.["mtu-ignore"],
            "name": selectedItem?.name,
            "network-type": selectedItem?.["network-type"],
            "disable-all-ospf": selectedItem?.["disable-all-ospf"],
            "traffic-engineering-metric": selectedItem?.["traffic-engineering-metric"],
            "mtu": selectedItem?.mtu,
            "enable-flood-reduction": selectedItem?.["enable-flood-reduction"],
            "enable-demand-circuit": selectedItem?.["enable-demand-circuit"],
            "enable-bfd": selectedItem?.["enable-bfd"],
            "disable-fast-reroute": selectedItem?.["disable-fast-reroute"],
            "ldp-igp-sync-enable": selectedItem?.["ldp-igp-sync-enable"],
            "holddown-timer": selectedItem?.["holddown-timer"],
            "dead-interval": selectedItem?.["dead-interval"],
            "hello-interval": selectedItem?.["hello-interval"],
            "transmit-delay": selectedItem?.["transmit-delay"],
            "retransmission-interval": selectedItem?.["retransmission-interval"],
            "resync-timeout": selectedItem?.["resync-timeout"],
            "authentication-type": selectedItem?.["authentication-type"],
            "key": selectedItem?.key,
            "message-digest-id": selectedItem?.["message-digest-id"],
            "message-digest-encryption-type": selectedItem?.["message-digest-encryption-type"],
            "message-digest-key": selectedItem?.["message-digest-key"],

        });

    };

    const handleSave = (id) => {
        const updatedData = data.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    cost: formValues.cost,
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
            "cost": "",
            "priority": "",
            "mtu-ignore": "",
            "name": "",
            "network-type": "",
            "disable-all-ospf": "",
            "traffic-engineering-metric": "",
            "mtu": "",
            "enable-flood-reduction": "",
            "enable-demand-circuit": "",
            "enable-bfd": "",
            "disable-fast-reroute": "",
            "ldp-igp-sync-enable": "",
            "holddown-timer": "",
            "dead-interval": "",
            "hello-interval": "",
            "transmit-delay": "",
            "retransmission-interval": "",
            "resync-timeout": "",
            "authentication-type": "",
            "key": "",
            "message-digest-id": "",
            "message-digest-encryption-type": "",
            "message-digest-key": "",
        });

    };


    const handleRemove = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormValues({
            "cost": "",
            "priority": "",
            "mtu-ignore": "",
            "name": "",
            "network-type": "",
            "disable-all-ospf": "",
            "traffic-engineering-metric": "",
            "mtu": "",
            "enable-flood-reduction": "",
            "enable-demand-circuit": "",
            "enable-bfd": "",
            "disable-fast-reroute": "",
            "ldp-igp-sync-enable": "",
            "holddown-timer": "",
            "dead-interval": "",
            "hello-interval": "",
            "transmit-delay": "",
            "retransmission-interval": "",
            "resync-timeout": "",
            "authentication-type": "",
            "key": "",
            "message-digest-id": "",
            "message-digest-encryption-type": "",
            "message-digest-key": "",
        });

    };


    const handleAdd = () => {
        const newId = data.length + 1;
        const newRow = {
            id: newId,
            cost: formValues.cost,
            priority: formValues.priority,
            "mtu-ignore": formValues["mtu-ignore"],
            name: formValues.name,
            "network-type": formValues["network-type"],
            "disable-all-ospf": formValues["disable-all-ospf"],
            "traffic-engineering-metric": formValues["traffic-engineering-metric"],
            mtu: formValues.mtu,
            "enable-flood-reduction": formValues["enable-flood-reduction"],
            "enable-demand-circuit": formValues["enable-demand-circuit"],
            "enable-bfd": formValues["enable-bfd"],
            "disable-fast-reroute": formValues["disable-fast-reroute"],
            "ldp-igp-sync-enable": formValues["ldp-igp-sync-enable"],
            "holddown-timer": formValues["holddown-timer"],
            "dead-interval": formValues["dead-interval"],
            "hello-interval": formValues["hello-interval"],
            "transmit-delay": formValues["transmit-delay"],
            "retransmission-interval": formValues["retransmission-interval"],
            "resync-timeout": formValues["resync-timeout"],
            "authentication-type": formValues["authentication-type"],
            key: formValues.key,
            "message-digest-id": formValues["message-digest-id"],
            "message-digest-encryption-type": formValues["message-digest-encryption-type"],
            "message-digest-key": formValues["message-digest-key"],
        };

        setData([newRow, ...data]);
        setEditingId(newId);
        setFormValues(prevValues => ({
            ...prevValues,
            cost: formValues.cost,
            priority: formValues.priority,
            "mtu-ignore": formValues["mtu-ignore"],
            name: formValues.name,
            "network-type": formValues["network-type"],
            "disable-all-ospf": formValues["disable-all-ospf"],
            "traffic-engineering-metric": formValues["traffic-engineering-metric"],
            mtu: formValues.mtu,
            "enable-flood-reduction": formValues["enable-flood-reduction"],
            "enable-demand-circuit": formValues["enable-demand-circuit"],
            "enable-bfd": formValues["enable-bfd"],
            "disable-fast-reroute": formValues["disable-fast-reroute"],
            "ldp-igp-sync-enable": formValues["ldp-igp-sync-enable"],
            "holddown-timer": formValues["holddown-timer"],
            "dead-interval": formValues["dead-interval"],
            "hello-interval": formValues["hello-interval"],
            "transmit-delay": formValues["transmit-delay"],
            "retransmission-interval": formValues["retransmission-interval"],
            "resync-timeout": formValues["resync-timeout"],
            "authentication-type": formValues["authentication-type"],
            key: formValues.key,
            "message-digest-id": formValues["message-digest-id"],
            "message-digest-encryption-type": formValues["message-digest-encryption-type"],
            "message-digest-key": formValues["message-digest-key"],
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
                            ISIS Interfaces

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
                                        <tr>
                                            {/* {Object.keys(data[0]).map(key => (
                                                <th key={key}>{key}</th>
                                            ))} */}
                                            <th>S No</th>
                                            <th style={{ position: 'sticky', left: "0px", }} className='table-primary' >Cost</th>
                                            <th > Priority</th>
                                            <th > Mtu Ignore</th>
                                            <th > Name</th>
                                            <th > Network Type</th>
                                            <th > Disable all ISIS</th>
                                            <th >Traffic Engineering Metric</th>
                                            <th >MTU</th>
                                            <th >Enable Flood Reduction</th>
                                            <th >Area BorderType</th>
                                            <th >Enable Demand Circuit</th>
                                            <th >Enable Bfd</th>
                                            <th >Disable Fast Reroute</th>
                                            <th >Ldp Igp Sync Enable</th>
                                            <th >Holddown Timer</th>
                                            <th >Dead Interval</th>
                                            <th>Hello Interval</th>
                                            <th >Transmit Delay</th>
                                            <th >Retransmission Interval</th>
                                            <th >Resync Timeout</th>
                                            <th>Authentication Type</th>
                                            <th>Message DigestId</th>
                                            <th>Message Digest Encryption Type</th>
                                            <th> Message Digest Key</th>
                                            {isAdmin && (
                                                <th style={{ position: 'sticky', right: "0px", }}>Action</th>
                                            )}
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
                                                            value={formValues.cost}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                cost: e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        item.cost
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
                                                                    <i class="ri-edit-box-line"></i></button>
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



                <div className={`accordion-item ${isOpen ? 'show' : ''}`}>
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
                </div>

            </div>


        </>

    );
};

export default Isis;


