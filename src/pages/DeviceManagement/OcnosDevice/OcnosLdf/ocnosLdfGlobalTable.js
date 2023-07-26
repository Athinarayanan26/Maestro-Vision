import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";
import { Col, Row } from 'reactstrap';

const generateData = () => {

    const newData = [
        {
            id: 1,
            "ldp-instance": "Instance-1",
            "router-identifier": "192.168.0.1",
            "pseudowire-status-tlv": "Enabled",
            "entropy-label-capability-enable": "Enabled",
            "multicast-hello-disable": "Disabled",
            "advertise-label-for-default-route": "Enabled",
            "import-bgp-routes": "Enabled",
            "ldp-optimization": "Enabled",
            "explicit-null": "Enabled",
            "global-merge": "Enabled",
            "propagate-release": "Enabled",
            "fast-reroute": "Enabled",
            "auto-targeted-session": "Enabled",
            "control-mode": "Dynamic",
            "retention-mode": "Conservative",
            "advertisement-mode": "Basic",
        },

    ];
    return newData;
};

const GlobalSettings = () => {

    const [userId, setUserId] = useState("");
    const [userName, setUserName] = useState("");
    const [role, setRole] = useState("");
    const [data, setData] = useState(generateData());
    const [editingId, setEditingId] = useState(null);
    const [formValues, setFormValues] = useState({
        "ldp-instance": "",
        "router-identifier": "",
        "pseudowire-status-tlv": "",
        "entropy-label-capability-enable": "",
        "multicast-hello-disable": "",
        "advertise-label-for-default-route": "",
        "import-bgp-routes": "",
        "ldp-optimization": "",
        "explicit-null": "",
        "global-merge": "",
        "propagate-release": "",
        "fast-reroute": "",
        "auto-targeted-session": "",
        "control-mode": "",
        "retention-mode": "",
        "advertisement-mode": "",
    });


    const handleEdit = (id) => {
        setEditingId(id);
        const selectedItem = data.find(item => item.id === id);
        setFormValues({
            "ldp-instance": selectedItem["ldp-instance"],
            "router-identifier": selectedItem["router-identifier"],
            "pseudowire-status-tlv": selectedItem["pseudowire-status-tlv"],
            "entropy-label-capability-enable": selectedItem["entropy-label-capability-enable"],
            "multicast-hello-disable": selectedItem["multicast-hello-disable"],
            "advertise-label-for-default-route": selectedItem["advertise-label-for-default-route"],
            "import-bgp-routes": selectedItem["import-bgp-routes"],
            "ldp-optimization": selectedItem["ldp-optimization"],
            "explicit-null": selectedItem["explicit-null"],
            "global-merge": selectedItem["global-merge"],
            "propagate-release": selectedItem["propagate-release"],
            "fast-reroute": selectedItem["fast-reroute"],
            "auto-targeted-session": selectedItem["auto-targeted-session"],
            "control-mode": selectedItem["control-mode"],
            "retention-mode": selectedItem["retention-mode"],
            "advertisement-mode": selectedItem["advertisement-mode"],

        });

    };

    const handleSave = (id) => {
        const updatedData = data.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    "ldp-instance": formValues["ldp-instance"],
                    "router-identifier": formValues["router-identifier"],
                    "pseudowire-status-tlv": formValues["pseudowire-status-tlv"],
                    "entropy-label-capability-enable": formValues["entropy-label-capability-enable"],
                    "multicast-hello-disable": formValues["multicast-hello-disable"],
                    "advertise-label-for-default-route": formValues["advertise-label-for-default-route"],
                    "import-bgp-routes": formValues["import-bgp-routes"],
                    "ldp-optimization": formValues["ldp-optimization"],
                    "explicit-null": formValues["explicit-null"],
                    "global-merge": formValues["global-merge"],
                    "propagate-release": formValues["propagate-release"],
                    "fast-reroute": formValues["fast-reroute"],
                    "auto-targeted-session": formValues["auto-targeted-session"],
                    "control-mode": formValues["control-mode"],
                    "retention-mode": formValues["retention-mode"],
                    "advertisement-mode": formValues["advertisement-mode"],

                };

            }
            return item;
        });
        setData(updatedData);
        setEditingId(null);
        setFormValues({
            "ldp-instance": "",
            "router-identifier": "",
            "pseudowire-status-tlv": "",
            "entropy-label-capability-enable": "",
            "multicast-hello-disable": "",
            "advertise-label-for-default-route": "",
            "import-bgp-routes": "",
            "ldp-optimization": "",
            "explicit-null": "",
            "global-merge": "",
            "propagate-release": "",
            "fast-reroute": "",
            "auto-targeted-session": "",
            "control-mode": "",
            "retention-mode": "",
            "advertisement-mode": "",
        });

    };


    const handleRemove = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormValues({
            "ldp-instance": "",
            "router-identifier": "",
            "pseudowire-status-tlv": "",
            "entropy-label-capability-enable": "",
            "multicast-hello-disable": "",
            "advertise-label-for-default-route": "",
            "import-bgp-routes": "",
            "ldp-optimization": "",
            "explicit-null": "",
            "global-merge": "",
            "propagate-release": "",
            "fast-reroute": "",
            "auto-targeted-session": "",
            "control-mode": "",
            "retention-mode": "",
            "advertisement-mode": "",
        });

    };


    const handleAdd = () => {
        const newId = data.length + 1;
        const newRow = {
            id: newId,
            "ldp-instance": formValues["ldp-instance"] ? formValues["ldp-instance"] : '',
            "router-identifier": formValues["router-identifier"] ? formValues["router-identifier"] : '',
            "pseudowire-status-tlv": formValues["pseudowire-status-tlv"] ? formValues["pseudowire-status-tlv"] : '',
            "entropy-label-capability-enable": formValues["entropy-label-capability-enable"] ? formValues["entropy-label-capability-enable"] : '',
            "multicast-hello-disable": formValues["multicast-hello-disable"] ? formValues["multicast-hello-disable"] : '',
            "advertise-label-for-default-route": formValues["advertise-label-for-default-route"] ? formValues["advertise-label-for-default-route"] : '',
            "import-bgp-routes": formValues["import-bgp-routes"] ? formValues["import-bgp-routes"] : '',
            "ldp-optimization": formValues["ldp-optimization"] ? formValues["ldp-optimization"] : '',
            "explicit-null": formValues["explicit-null"] ? formValues["explicit-null"] : '',
            "global-merge": formValues["global-merge"] ? formValues["global-merge"] : '',
            "propagate-release": formValues["propagate-release"] ? formValues["propagate-release"] : '',
            "fast-reroute": formValues["fast-reroute"] ? formValues["fast-reroute"] : '',
            "auto-targeted-session": formValues["auto-targeted-session"] ? formValues["auto-targeted-session"] : '',
        };

        setData([newRow, ...data]);
        setEditingId(newId);
        setFormValues(prevValues => ({
            ...prevValues,
            "ldp-instance": formValues["ldp-instance"] ? prevValues["ldp-instance"] : '',
            "router-identifier": formValues["router-identifier"] ? prevValues["router-identifier"] : '',
            "pseudowire-status-tlv": formValues["pseudowire-status-tlv"] ? prevValues["pseudowire-status-tlv"] : '',
            "entropy-label-capability-enable": formValues["entropy-label-capability-enable"] ? prevValues["entropy-label-capability-enable"] : '',
            "multicast-hello-disable": formValues["multicast-hello-disable"] ? prevValues["multicast-hello-disable"] : '',
            "advertise-label-for-default-route": formValues["advertise-label-for-default-route"] ? prevValues["advertise-label-for-default-route"] : '',
            "import-bgp-routes": formValues["import-bgp-routes"] ? prevValues["import-bgp-routes"] : '',
            "ldp-optimization": formValues["ldp-optimization"] ? prevValues["ldp-optimization"] : '',
            "explicit-null": formValues["explicit-null"] ? prevValues["explicit-null"] : '',
            "global-merge": formValues["global-merge"] ? prevValues["global-merge"] : '',
            "propagate-release": formValues["propagate-release"] ? prevValues["propagate-release"] : '',
            "fast-reroute": formValues["fast-reroute"] ? prevValues["fast-reroute"] : '',
            "auto-targeted-session": formValues["auto-targeted-session"] ? prevValues["auto-targeted-session"] : '',
            "control-mode": formValues["control-mode"] ? prevValues["control-mode"] : '',
            "retention-mode": formValues["retention-mode"] ? prevValues["retention-mode"] : '',
            "advertisement-mode": formValues["advertisement-mode"] ? prevValues["advertisement-mode"] : '',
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

    return (<div>
        {data?.map(item => (

            <div key={item.id}>
                <div style={{ display: 'flex' }}>
                    <h3 style={{ textAlign: 'left' }}>Global Settings</h3>
                    {isAdmin && (
                        <div className="d-flex justify-content-end"  >
                            {editingId === item.id ? (
                                <>
                                    <button className="btn btn-light ml-2" onClick={() => handleSave(item.id)}>Save</button>
                                    <button className="btn btn-danger ml-2" onClick={handleCancel}>Close</button>
                                </>
                            ) : (
                                <>
                                    <button style={{ textAlign: 'right' }} className="btn btn-warning ml-2 d-flex justify-content-end" onClick={() => handleEdit(item.id)}>Edit</button>
                                </>
                            )}
                        </div>
                    )}
                </div>


                <Row>
                    <Col>
                        <ul className="list-group">
                            <div className="row">
                                <div className="col-3">
                                    <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                        <span style={{ marginRight: "42px", color: "#333", fontSize: "14px" }} >ldp-instance:</span>
                                        {editingId === item.id ? (
                                            <input
                                                type="text"
                                                style={{ width: "200px", borderRadius: "4px", padding: "8px" }}
                                                value={formValues['ldp-instance']}
                                                className="form-control d-flex "
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'ldp-instance': e.target.value
                                                }))}
                                            />
                                        ) : (
                                            <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{item['ldp-instance']}</span>
                                        )}
                                    </li>

                                    <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                        <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>router-identifier :</span>
                                        {editingId === item.id ? (
                                            <input
                                                type="text"
                                                style={{ width: "200px", borderRadius: "4px", padding: "8px" }}
                                                value={formValues['router-identifier']}
                                                className="form-control"
                                                onChange={e => setFormValues(prevValues => ({
                                                    ...prevValues,
                                                    'router-identifier': e.target.value
                                                }))}
                                            />
                                        ) : (
                                            <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{item['router-identifier']}</span>
                                        )}</li>
                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>pseudowire-status-tlv : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "10%" }}
                                            type="checkbox"
                                            checked={formValues['pseudowire-status-tlv']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'pseudowire-status-tlv': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{item['pseudowire-status-tlv'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li>
                                </div>
                                <div className='col-3'>
                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>entropy-label-capability-enable : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "11%" }}
                                            type="checkbox"
                                            checked={formValues['entropy-label-capability-enable']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'entropy-label-capability-enable': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{item['entropy-label-capability-enable'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li>
                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>multicast-hello-disable : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "28%" }}
                                            type="checkbox"
                                            checked={formValues['multicast-hello-disable']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'multicast-hello-disable': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{item['multicast-hello-disable'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li>
                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>advertise-label-for-default-route : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "9%" }}
                                            type="checkbox"
                                            checked={formValues['advertise-label-for-default-route']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'advertise-label-for-default-route': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{item['advertise-label-for-default-route'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li>
                                </div>
                                <div className='col-3'>
                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>import-bgp-routes : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "9%" }}
                                            type="checkbox"
                                            checked={formValues['import-bgp-routes']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'import-bgp-routes': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{item['import-bgp-routes'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li>
                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>ldp-optimization : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "14%" }}
                                            type="checkbox"
                                            checked={formValues['ldp-optimization']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'ldp-optimization': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{item['ldp-optimization'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li>

                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>explicit-null : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "23%" }}
                                            type="checkbox"
                                            checked={formValues['explicit-null']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'explicit-null': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span className={`badge rounded-pill ${item['explicit-null'] ? 'bg-success' : 'bg-warning text-dark'}`}>
                                            {item['explicit-null'] ? 'Enabled' : 'Disabled'}
                                        </span>

                                    )}</span> </li>

                                </div>
                                <div className='col-3'>
                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>global-merge : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "38%" }}
                                            type="checkbox"
                                            checked={formValues['global-merge']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'global-merge': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{item['global-merge'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li>
                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>propagate-release : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "29%" }}
                                            type="checkbox"
                                            checked={formValues['propagate-release']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'propagate-release': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{item['propagate-release'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li>
                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>fast-reroute : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "43%" }}
                                            type="checkbox"
                                            checked={formValues['fast-reroute']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'fast-reroute': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{item['fast-reroute'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li>

                                    <li className="list-group-item"> <span style={{ marginRight: "20px", color: "#333", fontSize: "14px" }}>auto-targeted-session : {editingId === item.id ? (
                                        <input
                                            style={{ fontSize: "120%", marginLeft: "22%" }}
                                            type="checkbox"
                                            checked={formValues['auto-targeted-session']}
                                            className="form-check-input"
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'auto-targeted-session': e.target.checked
                                            }))}
                                        />
                                    ) : (
                                        <span>{item['auto-targeted-session'] ? 'Enabled' : 'Disabled'}</span>
                                    )}</span> </li>
                                </div>
                            </div>
                        </ul>
                    </Col>
                    <Row>
                        <Col className='mt-5'>
                            <h4>Label Management</h4>
                            <ul className="list-group">
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "42px", color: "#333", fontSize: "14px" }} >control-mode:</span>
                                    {editingId === item.id ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px" }}
                                            value={formValues['control-mode']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'control-mode': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{item['control-mode']}</span>
                                    )}
                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "42px", color: "#333", fontSize: "14px" }} >retention-mode:</span>
                                    {editingId === item.id ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['retention-mode']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'retention-mode': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{item['retention-mode']}</span>
                                    )}
                                </li>
                                <li className="list-group-item" style={{ display: "flex", alignItems: "center" }}>
                                    <span style={{ marginRight: "42px", color: "#333", fontSize: "14px" }} >advertisement-mode:</span>
                                    {editingId === item.id ? (
                                        <input
                                            type="text"
                                            style={{ width: "200px", borderRadius: "4px", padding: "8px", marginRight: "7%" }}
                                            value={formValues['advertisement-mode']}
                                            className="form-control d-flex "
                                            onChange={e => setFormValues(prevValues => ({
                                                ...prevValues,
                                                'advertisement-mode': e.target.value
                                            }))}
                                        />
                                    ) : (
                                        <span style={{ fontWeight: "bold", color: "#555", fontSize: "14px" }}>{item['advertisement-mode']}</span>
                                    )}
                                </li>
                            </ul></Col>
                        <Col className='mt-5'>
                            <h4>Label Request Policy</h4>
                            <ul className="list-group">
                                <li className="list-group-item">request-retry-timeout</li>
                                <li className="list-group-item">request-retry</li>
                                <li className="list-group-item">label-request-policy-ipv4</li>
                                <li className="list-group-item">label-request-policy-ipv6</li>
                            </ul>

                        </Col >

                        <Col className='mt-5'>
                            <h4>Loop Detection Policy</h4>
                            <ul className="list-group">
                                <li className="list-group-item">loop-detection-enable</li>
                                <li className="list-group-item">path-vector-limit</li>
                                <li className="list-group-item">hop-count-limit</li>
                            </ul>
                        </Col>
                        <Col className='mt-5'>
                            <h4>Timers</h4>
                            <ul className="list-group">
                                <li className="list-group-item">keepalive-timeout</li>
                                <li className="list-group-item">keepalive-interval</li>
                                <li className="list-group-item">hello-interval</li>
                                <li className="list-group-item">hello-holdtime</li>
                            </ul>

                        </Col>

                    </Row>


                </Row>
            </div>
        ))
        }
    </div >
    );
};

export default GlobalSettings;
