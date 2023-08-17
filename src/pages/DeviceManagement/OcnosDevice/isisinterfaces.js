import React, { useState, useEffect } from 'react';
import { useSelector } from "react-redux";
import { isEmpty } from "lodash";
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Loader } from 'feather-icons-react/build/IconComponents';
import { PROTOCOL, DOMAIN, PORT_8081, PORT_8082 } from '../../../helpers/url_helper';

const OcnosIsisInterfaces = (props) => {
    const deviceIpAddress = useParams().id;
    const [isOpen, setIsOpen] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    //const [ldpInterfaceList, setLdpInterfaceList] = useState(props?.IntefaceList === null ? [] : props?.IntefaceList);
    const [ldpInterfaceList, setLdpInterfaceList] = useState([]);
    // {
    //   "authentication": "string",
    //   "bfd": "string",
    //   "circuitType": "string",
    //   "csnpInterval": "10",
    //   "deviceId": "172.27.1.199",
    //   "fastReroute": "string",
    //   "hello": "1",
    //   "helloInterval": "10",
    //   "helloMultiplier": "3",
    //   "interfaceName": "string",
    //   "ipv4InstanceTag": "12",
    //   "lspInterval": "33",
    //   "meshGroup": "string",
    //   "metric": "10",
    //   "network": "string",
    //   "password": "string",
    //   "priority": "64",
    //   "restartHelloInterval": "3",
    //   "retransmitInterval": "5",
    //   "tag": "3",
    //   "teMetric": "10",
    //   "wideMetric": "10"
    // }
    const [editingIndex, setEditingIndex] = useState(-1);
    const defaultFormValues = {
        deviceId: "",
        authentication: '',
        bfd: '',
        circuitType: "",
        csnpInterval: "",
        fastReroute: "",
        hello: "",
        helloInterval: "",
        helloMultiplier: "",
        interfaceName: "",
        ipv4InstanceTag: "",
        lspInterval: "",
        meshGroup: "",
        metric: '',
        network: '',
        password: '',
        priority: '',
        restartHelloInterval: "",
        retransmitInterval: "",
        tag: "",
        teMetric: "",
        wideMetric: ""
    };
    const initialFormValues = ldpInterfaceList && ldpInterfaceList.length > 0 ? ldpInterfaceList[0] : defaultFormValues;
    const [formValues, setFormValues] = useState({
        "deviceId": deviceIpAddress,
        ...initialFormValues
    });
    const handleEdit = (index) => {
        setEditingIndex(index);
        const interfaeToEdit = ldpInterfaceList[index];
        if (interfaeToEdit) {
            setFormValues({
                deviceId: interfaeToEdit?.deviceId || "",
                authentication: interfaeToEdit?.authentication || "",
                bfd: interfaeToEdit?.bfd || "",
                circuitType: interfaeToEdit?.circuitType || "",
                csnpInterval: interfaeToEdit?.csnpInterval || "",
                fastReroute: interfaeToEdit?.fastReroute || "",
                hello: interfaeToEdit?.hello || "",
                helloInterval: interfaeToEdit?.helloInterval || "",
                helloMultiplier: interfaeToEdit?.helloMultiplier || "",
                interfaceName: interfaeToEdit?.interfaceName || "",
                ipv4InstanceTag: interfaeToEdit?.ipv4InstanceTag || "",
                lspInterval: interfaeToEdit?.lspInterval || "",
                meshGroup: interfaeToEdit?.meshGroup || "",
                metric: interfaeToEdit?.metric || "",
                network: interfaeToEdit?.network || "",
                password: interfaeToEdit?.password || "",
                priority: interfaeToEdit?.priority || "",
                restartHelloInterval: interfaeToEdit?.restartHelloInterval || "",
                retransmitInterval: interfaeToEdit?.retransmitInterval || "",
                tag: interfaeToEdit?.tag || "",
                teMetric: interfaeToEdit?.teMetric || "",
                wideMetric: interfaeToEdit?.wideMetric || "",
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
        const url = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/isis-interface`;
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
            const response = await axios.delete(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/isis-interface`, {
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
                                            <th>S No</th>
                                            <th >Interface Name</th>
                                            <th > Authentication</th>
                                            <th > BFD</th>
                                            <th > Circuit Type</th>
                                            <th > CSNP Interval</th>
                                            <th > Fast Reroute</th>
                                            <th >Hello</th>
                                            <th >Hello Interval</th>
                                            <th >Hello Multiplier</th>

                                            <th >Ipv4 InstanceTag</th>
                                            <th >lsp Interval</th>
                                            <th >MeshGroup</th>
                                            <th >Metric</th>
                                            <th >Network</th>
                                            <th >Password</th>
                                            <th>Priority</th>
                                            <th >Restart Hello Interval</th>
                                            <th >Retransmission Interval</th>
                                            <th >Resync Timeout</th>
                                            <th>Tag</th>
                                            <th>TeMetric</th>
                                            <th>Wide Metric</th>
                                            {isAdmin && (
                                                <th style={{ position: 'sticky', right: "0px", }}>Action</th>
                                            )}
                                        </tr>
                                    </thead>
                                    <tbody className="text-center">
                                        {ldpInterfaceList?.map((inter, index) => (
                                            <tr key={inter.deviceId}>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px" }}
                                                            name="interfaceName"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.interfaceName}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'interfaceName': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.interfaceName}</span>
                                                    )}
                                                </td>
                                                <td style={{ position: 'sticky', left: "0px" }}>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            name="authentication"
                                                            style={{ width: "200px" }}
                                                            className={`form-control d-flex`}
                                                            value={formValues?.authentication}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'authentication': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.authentication}</span>
                                                    )}
                                                </td>
                                                <td style={{ position: 'sticky', left: "0px" }}>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            name="bfd"
                                                            style={{ width: "200px" }}
                                                            className={`form-control d-flex`}
                                                            value={formValues?.bfd}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'bfd': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.bfd}</span>
                                                    )}
                                                </td>
                                                <td style={{ position: 'sticky', left: "0px" }}>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            name="circuitType"
                                                            style={{ width: "200px" }}
                                                            className={`form-control d-flex`}
                                                            value={formValues?.circuitType}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'circuitType': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.circuitType}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="csnpInterval"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.csnpInterval}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'csnpInterval': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.csnpInterval}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px" }}
                                                            name="fastReroute"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.fastReroute}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'fastReroute': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.fastReroute}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="hello"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.hello}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'hello': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.hello}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="helloInterval"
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
                                                            name="helloMultiplier"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.helloMultiplier}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'helloMultiplier': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.helloMultiplier}</span>
                                                    )}
                                                </td>

                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="ipv4InstanceTag"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.ipv4InstanceTag}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'ipv4InstanceTag': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.ipv4InstanceTag}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="lspInterval"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.lspInterval}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'lspInterval': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter.lspInterval}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px" }}
                                                            name="meshGroup"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.meshGroup}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'meshGroup': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter?.meshGroup}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="metric"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.metric}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'metric': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter?.metric}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px" }}
                                                            name="network"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.network}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'network': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter?.network}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="text"
                                                            style={{ width: "200px" }}
                                                            name="password"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.password}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'password': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter?.password}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="priority"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.priority}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'priority': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter?.priority}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="restartHelloInterval"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.restartHelloInterval}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'restartHelloInterval': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter?.restartHelloInterval}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="retransmitInterval"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.retransmitInterval}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'retransmitInterval': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter?.retransmitInterval}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="tag"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.tag}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'tag': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter?.tag}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="tag"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.teMetric}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'teMetric': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter?.teMetric}</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {index === editingIndex ? (
                                                        <input
                                                            type="number"
                                                            style={{ width: "200px" }}
                                                            name="tag"
                                                            className={`form-control d-flex`}
                                                            value={formValues?.wideMetric}
                                                            onChange={e => setFormValues(prevValues => ({
                                                                ...prevValues,
                                                                'wideMetric': e.target.value
                                                            }))}
                                                        />
                                                    ) : (
                                                        <span>{inter?.wideMetric}</span>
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

export default OcnosIsisInterfaces;


