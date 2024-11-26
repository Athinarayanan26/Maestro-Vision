
// import React, { useEffect, useState, forwardRef, useImperativeHandle } from "react";
// import {
//     Card,
//     CardBody,
//     CardHeader,
//     Table,
//     Row,
//     Col,
//     Spinner,
//     Input,
//     FormGroup,
//     Label,
//     Nav,
//     NavItem, 
//     NavLink,
//     TabContent,
//     TabPane,
//     Button,
//     UncontrolledDropdown,
//     DropdownToggle,
//     DropdownMenu,
//     DropdownItem
// } from "reactstrap";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { GET_INGRESS_GROUP_CONFIG_DATA, UPDATE_INGRESS_GROUP_CONFIG_DATA } from "../../../../../helpers/url_helper";
// import classnames from "classnames";

// const IngressGroupConfig = forwardRef(function IngressGroupConfig(props, ref) {
//     const { id: deviceId } = useParams();
//     const [loading, setLoading] = useState(false);
//     const [configData, setConfigData] = useState({});
//     const [selectedInterfaces, setSelectedInterfaces] = useState([]);
//     const [activeTab, setActiveTab] = useState("");
//     const [editedData, setEditedData] = useState({});
//     console.log('editedData', editedData);
//     useEffect(() => {
//         fetchIngressGroupConfig();
//     }, [deviceId]);

//     const fetchIngressGroupConfig = async () => {
//         setLoading(true);
//         try {
//             const response = await axios.post(GET_INGRESS_GROUP_CONFIG_DATA, {
//                 deviceId: deviceId
//             });
//             setConfigData(response.interfaceId);
//             if (response.interfaceId && Object.keys(response.interfaceId).length > 0) {
//                 const firstInterface = Object.keys(response.interfaceId)[0];
//                 if (!selectedInterfaces.length) {
//                     setSelectedInterfaces([firstInterface]);
//                     setActiveTab(firstInterface);
//                 }
//             }
//             setEditedData({}); // Reset edited values on refresh
//             setLoading(false);
//         } catch (error) {
//             setLoading(false);
//         }
//     };

//     const handleInterfaceSelect = (interfaceId) => {
//         if (!selectedInterfaces.includes(interfaceId)) {
//             setSelectedInterfaces([...selectedInterfaces, interfaceId]);
//             if (!activeTab) {
//                 setActiveTab(interfaceId);
//             }
//         }
//     };

//     const handleInterfaceSwitch = (oldId, newId) => {
//         setSelectedInterfaces(prev => [...prev.filter(id => id !== oldId), newId]);
//         setActiveTab(newId);
//     };

//     const toggleTab = (tab) => {
//         if (activeTab !== tab) {
//             setActiveTab(tab);
//         }
//     };

//     const handleCloseTab = (interfaceId, e) => {
//         e.stopPropagation();
//         setSelectedInterfaces(selectedInterfaces.filter(id => id !== interfaceId));
//         if (activeTab === interfaceId) {
//             setActiveTab(selectedInterfaces.find(id => id !== interfaceId) || "");
//         }
//     };

//     const handleInputChange = (interfaceId, section, field, value) => {
//         setEditedData(prev => ({
//             ...prev,
//             [interfaceId]: {
//                 ...prev[interfaceId],
//                 [section]: {
//                     ...prev[interfaceId]?.[section],
//                     [field]: value
//                 }
//             }
//         }));
//     };

//     useImperativeHandle(ref, () => ({
//         handleSave: async () => {
//             try {
//                 console.log('editedData', editedData);
//                 const payload = {
//                     deviceId,
//                     isUpdate: "true",
//                     interfaceId: editedData
//                 };

//                 const response = await axios.post(UPDATE_INGRESS_GROUP_CONFIG_DATA, payload);
                
//                 if (response?.statusCode === 200) {
//                     const editedInterfaces = Object.keys(editedData).join(", ");
//                     toast.success(`Update successful for interfaces: ${editedInterfaces}`, {
//                         toastId: "ingress-update-success",
//                         pauseOnFocusLoss: false
//                     });
//                     await fetchIngressGroupConfig();
//                     setEditedData({});
//                 } else {
//                     toast.error(response?.message || "Update failed", {
//                         toastId: "ingress-update-error",
//                         pauseOnFocusLoss: false
//                     });
//                 }
//             } catch (error) {
//                 toast.error("Update failed", {
//                     toastId: "ingress-update-error",
//                     pauseOnFocusLoss: false
//                 });
//             }
//         },
//         fetchIngressGroupConfig
//     }));

//     const renderConfigField = (interfaceId, section, fieldId, label, value, type = "text", config = {}) => {
//         return (
//             <Col md={2}>
//                 <FormGroup className="p-0">
//                     <Label for={fieldId} className="text-wrap mb-2">{label}</Label>
//                     <Input 
//                         id={fieldId}
//                         type={type}
//                         value={editedData[interfaceId]?.[section]?.[fieldId] ?? value ?? ""}
//                         onChange={(e) => handleInputChange(interfaceId, section, fieldId, type === "text" ? e.target.value : e.target.value.split(", "))}
//                         onFocus={(e) => type === "number" && e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
//                         {...config}
//                     />
//                 </FormGroup>
//             </Col>
//         );
//     };

//     const sectionNameMap = {
//         "Ingress Config": "Ingress Configuration",
//         "IP Reass Config": "IP Reassembly Configuration", 
//         "Tcp Encap Config": "TCP Encapsulation Configuration",
//         "Tcp Reass Config": "TCP Reassembly Configuration",
//         "Tcpip Stack Config": "TCP/IP Stack Configuration",
//         "Deduplication Config": "Deduplication Configuration",
//         "Egress Config": "Egress Configuration"
//     };

//     const renderConfigSection = (title, data, interfaceId) => {
//         if (!data) return null;
//         const displayTitle = sectionNameMap[title] || title;
//         return (
//             <div>
//                 <h6 className="fw-bold">{displayTitle}</h6>
//                 <Row className="align-items-end">
//                     {Object.entries(data).map(([key, value]) => 
//                         renderConfigField(
//                             interfaceId,
//                             displayTitle,
//                             key,
//                             key,
//                             Array.isArray(value) ? value.join(", ") : String(value)
//                         )
//                     )}
//                 </Row>
//             </div>
//         );
//     };

//     const renderInterfaceContent = (interfaceId, config) => {
//         return (
//             <Card>
//                 <CardBody>
//                     <Row>
//                         <Col md={12}>
//                             {Object.entries(config).map(([sectionKey, sectionData]) => {
//                                 if (typeof sectionData === 'object' && sectionData !== null) {
//                                     return (
//                                         <React.Fragment key={sectionKey}>
//                                             {renderConfigSection(sectionKey, sectionData, interfaceId)}
//                                             <hr className="p-1 m-0" />
//                                         </React.Fragment>
//                                     );
//                                 }
//                                 return null;
//                             })}
//                         </Col>
//                     </Row>
//                 </CardBody>
//             </Card>
//         );
//     };

//     const styles = `
//         .tabs-container {
//             position: sticky;
//             top: 0;
//             background: white;
//             z-index: 1000;
//         }

//         .interface-dropdown {
//             position: relative;
//         }

//         .interface-dropdown .dropdown-menu {
//             position: absolute !important;
//             margin-top: 10px;
//             margin-left:-15px;
//             left: 0;
//             max-height: 300px;
//             overflow-y: auto;
//             z-index: 1050 !important;
//         }

//         .tab-content {
//             margin-top: 10px;
//             position: relative;
//             z-index: 1;
//         }
//     `;

//     const renderTabs = () => (
//         <div className="tabs-container">
//             <style>{styles}</style>
//             <Nav tabs style={{ flexWrap: "nowrap", display: 'flex', alignItems: 'center' }}>
//                 {selectedInterfaces.map((interfaceId) => (
//                     <NavItem key={interfaceId} className="position-relative interface-dropdown">
//                         <NavLink
//                             className={classnames({ active: activeTab === interfaceId })}
//                             onClick={() => toggleTab(interfaceId)}
//                             style={{ cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center' }}
//                         >
                          
//                                     {editedData[interfaceId] && <span style={{color: 'orange', fontSize: '14px', padding: '0px',marginRight:"4px"}}>•</span>} {interfaceId} 
                            
//                             <Button 
//                                 close 
//                                 size="sm" 
//                                 onClick={(e) => handleCloseTab(interfaceId, e)}
//                                 style={{ 
//                                     fontSize: '8px',
//                                     marginLeft: '8px',
//                                     zIndex: 2
//                                 }}
//                             />
//                         </NavLink>
//                     </NavItem>
//                 ))}
//                 <NavItem className="interface-dropdown">
//                     <UncontrolledDropdown>
//                         <DropdownToggle tag="span" className="nav-link" style={{ cursor: 'pointer' }}>
//                             <i className="fas fa-plus"></i>
//                         </DropdownToggle>
//                         <DropdownMenu>
//                             {Object.keys(configData)
//                                 .filter(id => !selectedInterfaces.includes(id))
//                                 .map(id => (
//                                     <DropdownItem key={id} onClick={() => handleInterfaceSelect(id)}>
//                                         {id}
//                                     </DropdownItem>
//                                 ))
//                             }
//                         </DropdownMenu>
//                     </UncontrolledDropdown>
//                 </NavItem>
//             </Nav>
//         </div>
//     );

//     return (
//         <div>
//             {loading ? (
//                 <div className="text-center">
//                     <Spinner color="primary" />
//                 </div>
//             ) : (
//                 <>
//                     {renderTabs()}
//                     <TabContent activeTab={activeTab}>
//                         {selectedInterfaces.length > 0 ? (
//                             selectedInterfaces.map((interfaceId) => (
//                                 <TabPane key={interfaceId} tabId={interfaceId}>
//                                     {renderInterfaceContent(interfaceId, configData[interfaceId])}
//                                 </TabPane>
//                             ))
//                         ) : (
//                             <TabPane tabId="">
//                                 <div className="text-center mt-5 p-5">
//                                     <h4 className="text-muted">Select an interface to view configuration</h4>
//                                 </div>
//                             </TabPane>
//                         )}
//                     </TabContent>
//                 </>
//             )}
//         </div>
//     );
// });

// export default IngressGroupConfig;
import React, { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import {
    Card,
    CardBody,
    CardHeader,
    Table,
    Row,
    Col,
    Spinner,
    Input,
    FormGroup,
    Label,
    Nav,
    NavItem, 
    NavLink,
    TabContent,
    TabPane,
    Button,
    UncontrolledDropdown,
    DropdownToggle,
    DropdownMenu,
    DropdownItem
} from "reactstrap";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { GET_INGRESS_GROUP_CONFIG_DATA, UPDATE_INGRESS_GROUP_CONFIG_DATA } from "../../../../../helpers/url_helper";
import classnames from "classnames";

const IngressGroupConfig = forwardRef(function IngressGroupConfig(props, ref) {
    const { id: deviceId } = useParams();
    const [loading, setLoading] = useState(false);
    const [configData, setConfigData] = useState({});
    const [selectedInterfaces, setSelectedInterfaces] = useState([]);
    const [activeTab, setActiveTab] = useState("");
    const [editedData, setEditedData] = useState({});
    console.log('editedData', editedData);
    useEffect(() => {
        fetchIngressGroupConfig();
    }, [deviceId]);

    const fetchIngressGroupConfig = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_INGRESS_GROUP_CONFIG_DATA, {
                deviceId: deviceId
            });
            setConfigData(response.interfaceId);
            if (response.interfaceId && Object.keys(response.interfaceId).length > 0) {
                const firstInterface = Object.keys(response.interfaceId)[0];
                if (!selectedInterfaces.length) {
                    setSelectedInterfaces([firstInterface]);
                    setActiveTab(firstInterface);
                }
            }
            setEditedData({}); // Reset edited values on refresh
            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    };

    const handleInterfaceSelect = (interfaceId) => {
        if (!selectedInterfaces.includes(interfaceId)) {
            setSelectedInterfaces([...selectedInterfaces, interfaceId]);
            if (!activeTab) {
                setActiveTab(interfaceId);
            }
        }
    };

    const handleInterfaceSwitch = (oldId, newId) => {
        setSelectedInterfaces(prev => [...prev.filter(id => id !== oldId), newId]);
        setActiveTab(newId);
    };

    const toggleTab = (tab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
        }
    };

    const handleCloseTab = (interfaceId, e) => {
        e.stopPropagation();
        setSelectedInterfaces(selectedInterfaces.filter(id => id !== interfaceId));
        if (activeTab === interfaceId) {
            setActiveTab(selectedInterfaces.find(id => id !== interfaceId) || "");
        }
    };

    const handleInputChange = (interfaceId, section, field, value) => {
        setEditedData(prev => ({
            ...prev,
            [interfaceId]: {
                ...prev[interfaceId],
                [section]: {
                    ...prev[interfaceId]?.[section],
                    [field]: value
                }
            }
        }));
    };

    useImperativeHandle(ref, () => ({
        handleSave: async () => {
            try {
                console.log('editedData', editedData);
                const payload = {
                    deviceId,
                    isUpdate: "true",
                    interfaceId: editedData
                };

                const response = await axios.post(UPDATE_INGRESS_GROUP_CONFIG_DATA, payload);
                
                if (response?.statusCode === 200) {
                    const editedInterfaces = Object.keys(editedData).join(", ");
                    toast.success(`Update successful for interfaces: ${editedInterfaces}`, {
                        toastId: "ingress-update-success",
                        pauseOnFocusLoss: false
                    });
                    await fetchIngressGroupConfig();
                    setEditedData({});
                } else {
                    toast.error(response?.message || "Update failed", {
                        toastId: "ingress-update-error",
                        pauseOnFocusLoss: false
                    });
                }
            } catch (error) {
                toast.error("Update failed", {
                    toastId: "ingress-update-error",
                    pauseOnFocusLoss: false
                });
            }
        },
        fetchIngressGroupConfig
    }));

    const renderConfigField = (interfaceId, section, fieldId, label, value, type = "text", config = {}) => {
        return (
            <Col md={2}>
                <FormGroup className="p-0">
                    <Label for={fieldId} className="text-wrap mb-2">{label}</Label>
                    <Input 
                        id={fieldId}
                        type={type}
                        value={editedData[interfaceId]?.[section]?.[fieldId] ?? value ?? ""}
                        onChange={(e) => handleInputChange(interfaceId, section, fieldId, type === "text" ? e.target.value : e.target.value.split(", "))}
                        onFocus={(e) => type === "number" && e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        {...config}
                    />
                </FormGroup>
            </Col>
        );
    };

    const sectionNameMap = {
        "Ingress Config": "Ingress Configuration",
        "IP Reass Config": "IP Reassembly Configuration", 
        "Tcp Encap Config": "TCP Encapsulation Configuration",
        "Tcp Reass Config": "TCP Reassembly Configuration",
        "Tcpip Stack Config": "TCP/IP Stack Configuration",
        "Deduplication Config": "Deduplication Configuration",
        "Egress Config": "Egress Configuration"
    };

    const renderConfigSection = (title, data, interfaceId) => {
        if (!data) return null;
        const displayTitle = sectionNameMap[title] || title;
        return (
            <div>
                <h6 className="fw-bold">{displayTitle}</h6>
                <Row className="align-items-end">
                    {Object.entries(data).map(([key, value]) => 
                        renderConfigField(
                            interfaceId,
                            displayTitle,
                            key,
                            key,
                            Array.isArray(value) ? value.join(", ") : String(value)
                        )
                    )}
                </Row>
            </div>
        );
    };

    const renderInterfaceContent = (interfaceId, config) => {
        return (
            <Card>
                <CardBody>
                    <Row>
                        <Col md={12}>
                            {Object.entries(config).map(([sectionKey, sectionData]) => {
                                if (typeof sectionData === 'object' && sectionData !== null) {
                                    return (
                                        <React.Fragment key={sectionKey}>
                                            {renderConfigSection(sectionKey, sectionData, interfaceId)}
                                            <hr className="p-1 m-0" />
                                        </React.Fragment>
                                    );
                                }
                                return null;
                            })}
                        </Col>
                    </Row>
                </CardBody>
            </Card>
        );
    };

    const styles = `
        .tabs-container {
            position: sticky;
            top: 0;
            background: white;
            z-index: 1000;
        }

        .interface-dropdown {
            position: relative;
        }

        .interface-dropdown .dropdown-menu {
            position: absolute !important;
            margin-top: 10px;
            margin-left:-15px;
            left: 0;
            max-height: 300px;
            overflow-y: auto;
            z-index: 1050 !important;
        }

        .tab-content {
            margin-top: 10px;
            position: relative;
            z-index: 1;
        }
    `;

    const renderTabs = () => (
        <div className="tabs-container">
            <style>{styles}</style>
            <Nav tabs style={{ flexWrap: "nowrap", display: 'flex', alignItems: 'center' }}>
                {selectedInterfaces.map((interfaceId) => (
                    <NavItem key={interfaceId} className="position-relative interface-dropdown">
                        <NavLink
                            className={classnames({ active: activeTab === interfaceId })}
                            onClick={() => toggleTab(interfaceId)}
                            style={{ cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center' }}
                        >
                            
                                    {editedData[interfaceId] && <span style={{color: 'orange', fontSize: '14px', padding: '0px',marginRight:'4px'}}>•</span>} {interfaceId} 
                              
                            <Button 
                                close 
                                size="sm" 
                                onClick={(e) => handleCloseTab(interfaceId, e)}
                                style={{ 
                                    fontSize: '8px',
                                    marginLeft: '8px',
                                    zIndex: 2
                                }}
                            />
                        </NavLink>
                    </NavItem>
                ))}
                <NavItem className="interface-dropdown">
                    <UncontrolledDropdown>
                        <DropdownToggle tag="span" className="nav-link" style={{ cursor: 'pointer' }}>
                        <i className="ri-add-line" style={{ fontSize: '16px' }}></i>
                        </DropdownToggle>
                        <DropdownMenu>
                            {Object.keys(configData)
                                .filter(id => !selectedInterfaces.includes(id))
                                .map(id => (
                                    <DropdownItem key={id} onClick={() => handleInterfaceSelect(id)}>
                                        {id}
                                    </DropdownItem>
                                ))
                            }
                        </DropdownMenu>
                    </UncontrolledDropdown>
                </NavItem>
            </Nav>
        </div>
    );

    return (
        <div>
            {loading ? (
                <div className="text-center">
                    <Spinner color="primary" />
                </div>
            ) : (
                <>
                    {renderTabs()}
                    <TabContent activeTab={activeTab}>
                        {selectedInterfaces.length > 0 ? (
                            selectedInterfaces.map((interfaceId) => (
                                <TabPane key={interfaceId} tabId={interfaceId}>
                                    {renderInterfaceContent(interfaceId, configData[interfaceId])}
                                </TabPane>
                            ))
                        ) : (
                            <TabPane tabId="">
                                <div className="text-center mt-5 p-5">
                                    <h4 className="text-muted">Select an interface to view configuration</h4>
                                </div>
                            </TabPane>
                        )}
                    </TabContent>
                </>
            )}
        </div>
    );
});

export default IngressGroupConfig;