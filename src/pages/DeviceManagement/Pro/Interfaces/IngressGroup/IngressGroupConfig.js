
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
    const INTERFACE_TYPES = ["normal", "loopback", "force_tx", "normal_and_check", "tunnel"];

  
    // useEffect(() => {
    //     fetchIngressGroupConfig();
    // }, [deviceId]);

    const fetchIngressGroupConfig = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_INGRESS_GROUP_CONFIG_DATA, {
                deviceId: deviceId
            });
            setConfigData(response?.["Ingress Id"] || {});
            if (response?.["Ingress Id"] && Object.keys(response["Ingress Id"]).length > 0) {
                const firstInterface = Object.keys(response["Ingress Id"])[0];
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

    const handleInterfaceSelect = (ingressId) => {
        if (!selectedInterfaces.includes(ingressId)) {
            setSelectedInterfaces([...selectedInterfaces, ingressId]);
            if (!activeTab) {
                setActiveTab(ingressId);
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

    const handleCloseTab = (ingressId, e) => {
        e.stopPropagation();
        
        setSelectedInterfaces(selectedInterfaces.filter(id => id !== ingressId));
        
        setEditedData(prev => {
            const newEditedData = { ...prev };
            delete newEditedData[ingressId];
            return newEditedData;
        });
        
        // Update activeTab if necessary
        if (activeTab === ingressId) {
            setActiveTab(selectedInterfaces.find(id => id !== ingressId) || "");
        }
    };

    const handleInputChange = (ingressId, section, field, value) => {
        setEditedData(prev => {
            if (section === "General Configuration") {
                // For top-level fields, add directly under ingressId
                return {
                    ...prev,
                    [ingressId]: {
                        ...prev[ingressId],
                        [field]: value
                    }
                };
            } else {
                // For other sections, maintain the nested structure
                return {
                    ...prev,
                    [ingressId]: {
                        ...prev[ingressId],
                        [section]: {
                            ...prev[ingressId]?.[section],
                            [field]: value
                        }
                    }
                };
            }
        });
    };

    useImperativeHandle(ref, () => ({
        handleSave: async () => {
            try {

                const transformedData = {};
            
                Object.entries(editedData).forEach(([ingressId, sections]) => {
                    transformedData[ingressId] = {};
                    
                    Object.entries(sections).forEach(([sectionName, sectionData]) => {
                        // If it's a section that needs to be transformed
                        if (reverseNameMap[sectionName]) {
                            transformedData[ingressId][reverseNameMap[sectionName]] = sectionData;
                        } else {
                            // For top-level fields or sections that don't need transformation
                            transformedData[ingressId][sectionName] = sectionData;
                        }
                    });
                });
    
                const payload = {
                    deviceId,
                    isUpdate: "true",
                    ["Ingress Id"]: transformedData
                };
           
               

                const response = await axios.post(UPDATE_INGRESS_GROUP_CONFIG_DATA, payload);
                
                if (response?.statusCode === 200) {
                    const editedInterfaces = Object.keys(editedData).join(", ");
                    toast.success(`Update successful for interfaces: ${editedInterfaces}`, {
                        toastId: "ingress-update-success",
                        pauseOnFocusLoss: false
                    });
                    // await fetchIngressGroupConfig();
                    setEditedData({});
                } else {
                    toast.error(response?.message || "Update failed", {
                        toastId: "ingress-update-error",
                        pauseOnFocusLoss: false
                    });
                    // await fetchIngressGroupConfig();
                }
            } catch (error) {
                toast.error("Update failed", {
                    toastId: "ingress-update-error",
                    pauseOnFocusLoss: false
                });
                // await fetchIngressGroupConfig();
            }
        },
        // fetchIngressGroupConfig
    }));

    const renderConfigField = (ingressId, section, fieldId, label, value, type = "text", config = {}) => {
        const getValue = () => {
            if (section === "General Configuration") {
                return editedData[ingressId]?.[fieldId] ?? value;
            }
            return editedData[ingressId]?.[section]?.[fieldId] ?? value;
        };
    
        if (["Admin Status", "Deduplication Enable", "Vid Traf Identification Enable"].includes(label)) {
            return (
                <Col md={2}>
                    <FormGroup className="p-0">
                        <Label for={fieldId} className="text-wrap mb-2">{label}</Label>
                        <div className="form-check form-switch" style={{ height: '35px', padding: '7px 0' }}>
                            <Input
                                id={fieldId}
                                type="switch"
                                className="form-check-input"
                                style={{ margin: 0 }}
                                checked={parseInt(getValue()) === 1}
                                onChange={(e) => handleInputChange(ingressId, section, fieldId, e.target.checked ? "1" : "0")}
                            />
                        </div>
                    </FormGroup>
                </Col>
            );
        }
    
        // Handle Interface Type dropdown
        if (label === "Interface Type") {
            return (
                <Col md={2}>
                    <FormGroup className="p-0">
                        <Label for={fieldId} className="text-wrap mb-2">{label}</Label>
                        <Input
                            id={fieldId}
                            type="select"
                            value={getValue()}
                            onChange={(e) => handleInputChange(ingressId, section, fieldId, e.target.value)}
                        >
                            {INTERFACE_TYPES.map(type => (
                                <option key={type} value={type}>
                                    {type.replace(/_/g, ' ')}
                                </option>
                            ))}
                        </Input>
                    </FormGroup>
                </Col>
            );
        }
    
        // Default case for other fields
        return (
            <Col md={2}>
                <FormGroup className="p-0">
                    <Label for={fieldId} className="text-wrap mb-2">{label}</Label>
                    <Input 
                        id={fieldId}
                        type={type}
                        value={getValue()}
                        onChange={(e) => handleInputChange(ingressId, section, fieldId, type === "text" ? e.target.value : e.target.value.split(", "))}
                        onFocus={(e) => type === "number" && e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        {...config}
                    />
                </FormGroup>
            </Col>
        );
    };

    const sectionNameMap = {
        "Ingress Config": "Inbound Configuration",
        "IP Reass Config": "IP Reassembly Configuration", 
        "Tcp Encap Config": "TCP Encapsulation Configuration",
        "Tcp Reass Config": "TCP Reassembly Configuration",
        "Tcpip Stack Config": "TCP/IP Stack Configuration",
        "Deduplication Config": "Deduplication Configuration",
        "Egress Config": "Egress Configuration"
    };
    
    // Add reverse mapping for payload
    const reverseNameMap = {
        "Inbound Configuration": "Ingress Config",
        "IP Reassembly Configuration": "IP Reass Config",
        "TCP Encapsulation Configuration": "Tcp Encap Config",
        "TCP Reassembly Configuration": "Tcp Reass Config",
        "TCP/IP Stack Configuration": "Tcpip Stack Config",
        "Deduplication Configuration": "Deduplication Config",
        "Egress Configuration": "Egress Config"
    };

    const renderConfigSection = (title, data, ingressId) => {
        if (!data) return null;
        const displayTitle = sectionNameMap[title] || title;
        
        // Special handling for top-level fields
        if (title === "topLevel") {
            return (
                <div>
                   
                    <Row className="align-items-end">
                        {Object.entries(data).map(([key, value]) => 
                            renderConfigField(
                                ingressId,
                                "General Configuration",
                                key,
                                key,
                                Array.isArray(value) ? value.join(", ") : String(value)
                            )
                        )}
                    </Row>
                </div>
            );
        }
    
        return (
            <div>
                <h6 className="fw-bold">{displayTitle}</h6>
                <Row className="align-items-end">
                    {Object.entries(data).map(([key, value]) => 
                        renderConfigField(
                            ingressId,
                            displayTitle,
                            key,
                            key,
                            value === null ? "" : Array.isArray(value) ? value.join(", ") : String(value)
                        )
                    )}
                </Row>
            </div>
        );
    };

    const renderInterfaceContent = (ingressId, config) => {
        const topLevelFields = {};
        const nestedSections = {};
    
        Object.entries(config).forEach(([key, value]) => {
            if (typeof value === 'object' && value !== null) {
                nestedSections[key] = value;
            } else {
                topLevelFields[key] = value;
            }
        });
    
        return (
            <Card>
                <CardBody>
                    <Row>
                        <Col md={12}>
                            {renderConfigSection("topLevel", topLevelFields, ingressId)}
                            <hr className="p-1 m-0" />
                            {Object.entries(nestedSections).map(([sectionKey, sectionData]) => (
                                <React.Fragment key={sectionKey}>
                                    {renderConfigSection(sectionKey, sectionData, ingressId)}
                                    <hr className="p-1 m-0" />
                                </React.Fragment>
                            ))}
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
                {selectedInterfaces.map((ingressId) => (
                    <NavItem key={ingressId} className="position-relative interface-dropdown">
                        <NavLink
                            className={classnames({ active: activeTab === ingressId })}
                            onClick={() => toggleTab(ingressId)}
                            style={{ cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center' }}
                        >
                            
                                    {editedData[ingressId] && <span style={{color: 'orange', fontSize: '14px', padding: '0px',marginRight:'4px'}}>•</span>} {ingressId} 
                              
                            <Button 
                                close 
                                size="sm" 
                                onClick={(e) => handleCloseTab(ingressId, e)}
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
                            selectedInterfaces.map((ingressId) => (
                                <TabPane key={ingressId} tabId={ingressId}>
                                    {renderInterfaceContent(ingressId, configData[ingressId])}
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