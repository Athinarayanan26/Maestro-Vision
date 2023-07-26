import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { isEmpty } from "lodash";

const generateData = () => {

    const newData = [
        {
            id: 1,
            "peer-address": "examplePeerAddress",
            "adjacency-prefix": "exampleAdjacencyPrefix",
            "is-targeted-peer": "exampleIsTargetedPeer",
            "name": "exampleName",

        },
        {
            id: 2,
            "peer-address": "examplePeerAddress",
            "adjacency-prefix": "exampleAdjacencyPrefix",
            "is-targeted-peer": "exampleIsTargetedPeer",
            "name": "exampleName",

        },
        {
            id: 3,
            "peer-address": "examplePeerAddress",
            "adjacency-prefix": "exampleAdjacencyPrefix",
            "is-targeted-peer": "exampleIsTargetedPeer",
            "name": "exampleName",

        },
        {
            id: 4,
            "peer-address": "examplePeerAddress",
            "adjacency-prefix": "exampleAdjacencyPrefix",
            "is-targeted-peer": "exampleIsTargetedPeer",
            "name": "exampleName",

        },
        {
            id: 5,
            "peer-address": "examplePeerAddress",
            "adjacency-prefix": "exampleAdjacencyPrefix",
            "is-targeted-peer": "exampleIsTargetedPeer",
            "name": "exampleName",

        },
        {
            id: 6,
            "peer-address": "examplePeerAddress",

            "adjacency-prefix": "exampleAdjacencyPrefix",
            "is-targeted-peer": "exampleIsTargetedPeer",
            "name": "exampleName",

        },
        {
            id: 7,
            "peer-address": "examplePeerAddress",
            "adjacency-prefix": "exampleAdjacencyPrefix",
            "is-targeted-peer": "exampleIsTargetedPeer",
            "name": "exampleName",

        },
    ];
    return newData;
};

const OcnosLdfPeers = () => {
    const dispatch = useDispatch();
    const [userId, setUserId] = useState("");
    const [userName, setUserName] = useState("");
    const [role, setRole] = useState("");
    const [data, setData] = useState(generateData());
    const [editingId, setEditingId] = useState(null);
    const [formValues, setFormValues] = useState({
        "peer-address": "",
        "adjacency-prefix": "",
        "is-targeted-peer": "",
        "name": "",
    });

    const [isOpen, setIsOpen] = useState(true);

    const handleToggle = () => {
        setIsOpen((prevState) => !prevState); // Toggle the isOpen state
    };

    const handleEdit = (id) => {
        setEditingId(id);
        const selectedItem = data.find(item => item.id === id);
        setFormValues({
            "peer-address": selectedItem["peer-address"],
            "adjacency-prefix": selectedItem["adjacency-prefix"],
            "is-targeted-peer": selectedItem["is-targeted-peer"],
            "name": selectedItem.name,

        });

    };

    const handleSave = (id) => {
        const updatedData = data.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    "peer-address": formValues["peer-address"],
                    "adjacency-prefix": formValues["adjacency-prefix"],
                    "is-targeted-peer": formValues["is-targeted-peer"],
                    "name": formValues.name,
                };

            }
            return item;
        });
        setData(updatedData);
        setEditingId(null);
        setFormValues({
            "peer-address": "",
            "adjacency-prefix": "",
            "is-targeted-peer": "",
            "name": "",
        });

    };


    const handleRemove = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormValues({
            "peer-address": "",
            "adjacency-prefix": "",
            "is-targeted-peer": "",
            "name": "",
        });

    };


    const handleAdd = () => {
        const newId = data.length + 1;
        const newRow = {
            id: newId,

            "peer-address": formValues["peer-address"] ? formValues["peer-address"] : "",
            "adjacency-prefix": formValues["adjacency-prefix"] ? formValues["adjacency-prefix"] : "",
            "is-targeted-peer": formValues["is-targeted-peer"] ? formValues["is-targeted-peer"] : "",
            "name": formValues.name ? formValues.name : "",

        };

        setData([newRow, ...data]);
        setEditingId(newId);
        setFormValues(prevValues => ({
            ...prevValues,
            "peer-address": formValues["peer-address"] ? prevValues["peer-address"] : "",
            "adjacency-prefix": formValues["adjacency-prefix"] ? prevValues["adjacency-prefix"] : "",
            "is-targeted-peer": formValues["is-targeted-peer"] ? prevValues["is-targeted-peer"] : "",
            "name": formValues.name ? prevValues.name : "",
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
            <div className='row'></div>
            <div class="accordion" id="accordionExample">
                <div className={`accordion-item ${isOpen ? 'show' : ''}`}>
                    <h2 class="accordion-header" id="headingOne">
                        <button class="accordion-button" className="accordion-button"
                            onClick={handleToggle}
                            aria-expanded={isOpen ? 'true' : 'false'}
                            aria-controls="collapseOne" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne"  >
                            LDF Peers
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
                                            <th>S No</th>

                                            <th >Peer Address</th>

                                            <th style={{ position: 'sticky', right: "0px" }}>Action</th>
                                        </tr>
                                        {/* <tr className="text-center">
                                            <th></th>
                                            <th></th>
                                            <th></th>
                                            <th >Adjacency Prefix</th>
                                            <th>Is Targeted Peer</th>
                                            <th></th>
                                        </tr> */}
                                    </thead>

                                    <tbody>
                                        {data.map(item => (
                                            <tr key={item.id}>
                                                <td>{item.id.toString()}</td>
                                                {/* <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="text"

                                                            style={{ width: "200px" }}
                                                            value={formValues.name}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                name: e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        item.name
                                                    )}
                                                </td> */}
                                                <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues['peer-address']}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'peer-address': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        item["peer-address"]
                                                    )}
                                                </td>

                                                {/* <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues['adjacency-prefix']}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'adjacency-prefix': e.target.value
                                                            }))}

                                                        />
                                                    ) : (
                                                        item['adjacency-prefix']
                                                    )}
                                                </td> */}

                                                {/* <td>
                                                    {editingId === item.id ? (
                                                        <input
                                                            style={{ width: "200px" }}
                                                            type="text"
                                                            value={formValues['is-targeted-peer']}
                                                            className="form-control"
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                ['is-targeted-peer']: e.target.value
                                                            }))}

                                                        />
                                                    ) : (
                                                        item['is-targeted-peer']
                                                    )}
                                                </td> */}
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
            </div>


        </>
    );
};

export default OcnosLdfPeers;


