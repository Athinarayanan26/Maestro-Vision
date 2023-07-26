import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";

const generateData = () => {

    const newData = [
        {
            "id": 1,
            "name": "SampleName",
            "enable-ldp-ipv4": true,
            "enable-ldp-ipv6": false,
            "multicast-hello-disable": false,
            "maximum-pdu-length": "1500",
            "ldp-igp-sync-delay-interval": "10",
            "hello-interval": "5",
            "hello-holdtime": "30",
            "keepalive-timeout": "60",
            "keepalive-interval": "15",
            "interface-advertisement-mode": "automatic",
            "interface-retention-mode": "time-based",
            "label-space-identifier": "SampleLabelSpaceId",
            "transport-address-ipv4": "192.168.0.1",
            "transport-address-ipv6": "2001:0db8:85a3:0000:0000:8a2e:0370:7334"
        }
    ];
    return newData;
};

const OcnosLdfInterfaces = () => {
    const dispatch = useDispatch();
    const [userId, setUserId] = useState("");
    const [userName, setUserName] = useState("");
    const [role, setRole] = useState("");
    const [data, setData] = useState(generateData());
    const [editingId, setEditingId] = useState(null);
    const [formValues, setFormValues] = useState({

        "name": "",
        "enable-ldp-ipv4": "",
        "enable-ldp-ipv6": "",
        "multicast-hello-disable": "",
        "maximum-pdu-length": "",
        "ldp-igp-sync-delay-interval": "",
        "hello-interval": "",
        "hello-holdtime": "",
        "keepalive-timeout": "",
        "keepalive-interval": "",
        "interface-advertisement-mode": "",
        "interface-retention-mode": "",
        "label-space-identifier": "",
        "label-space-identifier": "",
        "transport-address-ipv4": "",
        "transport-address-ipv6": ""
    });
    console.log("wweweeeeeeeeeeeeeeeeeeeeeeeeeee", formValues)

    const [isOpen, setIsOpen] = useState(true);

    const handleToggle = () => {
        setIsOpen((prevState) => !prevState); // Toggle the isOpen state
    };

    const handleEdit = (id) => {
        setEditingId(id);
        const selectedItem = data.find(item => item.id === id);
        setFormValues({
            "name": selectedItem?.name,
            "enable-ldp-ipv4": selectedItem?.["enable-ldp-ipv4"],
            "enable-ldp-ipv6": selectedItem?.["enable-ldp-ipv6"],
            "multicast-hello-disable": selectedItem?.["multicast-hello-disable"],
            "maximum-pdu-length": selectedItem?.["maximum-pdu-length"],
            "ldp-igp-sync-delay-interval": selectedItem?.["ldp-igp-sync-delay-interval"],
            "hello-interval": selectedItem?.["hello-interval"],
            "hello-holdtime": selectedItem?.["hello-holdtime"],
            "keepalive-timeout": selectedItem?.["keepalive-timeout"],
            "keepalive-interval": selectedItem?.["keepalive-interval"],
            "interface-advertisement-mode": selectedItem?.["interface-advertisement-mode"],
            "interface-retention-mode": selectedItem?.["interface-retention-mode"],
            "label-space-identifier": selectedItem?.["label-space-identifier"],
            "transport-address-ipv4": selectedItem?.["transport-address-ipv4"],
            "transport-address-ipv6": selectedItem?.["transport-address-ipv6"],
        });

    };

    const handleSave = (id) => {
        const updatedData = data.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    "name": formValues?.name,
                    "enable-ldp-ipv4": formValues?.["enable-ldp-ipv4"],
                    "enable-ldp-ipv6": formValues?.["enable-ldp-ipv6"],
                    "multicast-hello-disable": formValues?.["multicast-hello-disable"],
                    "maximum-pdu-length": formValues?.["maximum-pdu-length"],
                    "ldp-igp-sync-delay-interval": formValues?.["ldp-igp-sync-delay-interval"],
                    "hello-interval": formValues?.["hello-interval"],
                    "hello-holdtime": formValues?.["hello-holdtime"],
                    "keepalive-timeout": formValues?.["keepalive-timeout"],
                    "keepalive-interval": formValues?.["keepalive-interval"],
                    "interface-advertisement-mode": formValues?.["interface-advertisement-mode"],
                    "interface-retention-mode": formValues?.["interface-retention-mode"],
                    "label-space-identifier": formValues?.["label-space-identifier"],
                    "transport-address-ipv4": formValues?.["transport-address-ipv4"],
                    "transport-address-ipv6": formValues?.["transport-address-ipv6"]
                };

            }
            return item;
        });
        setData(updatedData);
        setEditingId(null);
        setFormValues({
            "name": "",
            "enable-ldp-ipv4": "",
            "enable-ldp-ipv6": "",
            "multicast-hello-disable": "",
            "maximum-pdu-length": "",
            "ldp-igp-sync-delay-interval": "",
            "hello-interval": "",
            "hello-holdtime": "",
            "keepalive-timeout": "",
            "keepalive-interval": "",
            "interface-advertisement-mode": "",
            "interface-retention-mode": "",
            "label-space-identifier": "",
            "label-space-identifier": "",
            "transport-address-ipv4": "",
            "transport-address-ipv6": ""
        });

    };


    const handleRemove = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormValues({
            "name": "",
            "enable-ldp-ipv4": "",
            "enable-ldp-ipv6": "",
            "multicast-hello-disable": "",
            "maximum-pdu-length": "",
            "ldp-igp-sync-delay-interval": "",
            "hello-interval": "",
            "hello-holdtime": "",
            "keepalive-timeout": "",
            "keepalive-interval": "",
            "interface-advertisement-mode": "",
            "interface-retention-mode": "",
            "label-space-identifier": "",
            "label-space-identifier": "",
            "transport-address-ipv4": "",
            "transport-address-ipv6": ""
        });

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
                                        <tr>
                                            {/* {Object.keys(data[0]).map(key => (
                                                <th key={key}>{key}</th>
                                            ))} */}
                                            <th>S No</th>
                                            <th style={{ position: 'sticky', left: "0px", }} className='table-primary' >name</th>
                                            <th > enable-ldp-ipv4</th>
                                            <th > enable-ldp-ipv6</th>
                                            <th > multicast-hello-disable</th>
                                            <th > maximum-pdu-length</th>
                                            <th > ldp-igp-sync-delay-interval</th>
                                            <th >hello-interval</th>
                                            <th >hello-holdtime</th>
                                            <th >keepalive-timeout</th>
                                            <th >interface-advertisement-mode</th>
                                            <th >interface-retention-mode</th>
                                            <th >label-space-identifier</th>
                                            <th >transport-address-ipv4</th>
                                            <th >transport-address-ipv6</th>
                                            {isAdmin && (
                                                <th style={{ position: 'sticky', right: "0px", }}>Action</th>
                                            )}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map(item => (
                                            <tr key={item.id}>
                                                <td>{item.id}</td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues.name}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'name': e.target.value
                                                            }))}

                                                        />
                                                    ) : (
                                                        item.name
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues['enable-ldp-ipv4']}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'enable-ldp-ipv4': e.target.checked
                                                            }))}

                                                        />
                                                    ) : (
                                                        <span>{item['enable-ldp-ipv4'] ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="checkbox"
                                                            checked={formValues['enable-ldp-ipv6']}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'enable-ldp-ipv6': e.target.checked
                                                            }))}

                                                        />
                                                    ) : (
                                                        <span>{item['enable-ldp-ipv6'] ? 'Enabled' : 'Disabled'}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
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
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues["maximum-pdu-length"]}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'maximum-pdu-length': e.target.value
                                                            }))}

                                                        />
                                                    ) : (
                                                        item["maximum-pdu-length"]
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues["ldp-igp-sync-delay-interval"]}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'ldp-igp-sync-delay-interval': e.target.value
                                                            }))}

                                                        />
                                                    ) : (
                                                        item["ldp-igp-sync-delay-interval"]
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues["hello-interval"]}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'hello-interval': e.target.value
                                                            }))}

                                                        />
                                                    ) : (
                                                        item["hello-interval"]
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues["hello-holdtime"]}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'hello-holdtime': e.target.value
                                                            }))}

                                                        />
                                                    ) : (
                                                        item["hello-holdtime"]
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues["keepalive-timeout"]}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'keepalive-timeoute': e.target.value
                                                            }))}

                                                        />
                                                    ) : (
                                                        item["keepalive-timeout"]
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues["interface-advertisement-mode"]}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'interface-advertisement-mode': e.target.value
                                                            }))}

                                                        />
                                                    ) : (
                                                        item["interface-advertisement-mode"]
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues["interface-retention-mode"]}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'interface-retention-mode': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        item["interface-retention-mode"]
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues["label-space-identifier"]}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'label-space-identifier': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        item["label-space-identifier"]
                                                    )}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues["transport-address-ipv4"]}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'transport-address-ipv4': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        item["transport-address-ipv4"]
                                                    )}
                                                </td>

                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="checkbox"
                                                            checked={formValues["transport-address-ipv6"]}
                                                            className="form-check-input"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'transport-address-ipv6': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        item["transport-address-ipv6"]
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
            </div>


        </>
    );
};

export default OcnosLdfInterfaces;


