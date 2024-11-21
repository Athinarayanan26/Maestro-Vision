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
import NoDataFound from "../../NoData";

const IngressGroupConfig = forwardRef(function IngressGroupConfig(props, ref) {
    const { id: deviceId } = useParams();
    const [loading, setLoading] = useState(false);
    const [configData, setConfigData] = useState({});
    const [selectedInterfaces, setSelectedInterfaces] = useState([]);
    const [activeTab, setActiveTab] = useState("");
    const [editedData, setEditedData] = useState({});
    const [dropdownOpen, setDropdownOpen] = useState(false);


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

    const handleInterfaceClick = (interfaceId) => {
        if (!selectedInterfaces.includes(interfaceId)) {
            setSelectedInterfaces([...selectedInterfaces, interfaceId]);
        }
        setActiveTab(interfaceId);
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

    const handleInputChange = (interfaceId, field, value) => {
        setEditedData(prev => ({
            ...prev,
            [interfaceId]: {
                ...prev[interfaceId],
                [field]: value
            }
        }));
    };

    useImperativeHandle(ref, () => ({
        handleSave: async () => {
            try {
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

    const renderConfigSection = (title, data) => {
        if (!data) return null;
        return (
            <div className="mt-3">
                <h6 className="fw-bold">{title}</h6>
                <Row className="align-items-end">
                    {Object.entries(data).map(([key, value], idx) => (
                        <Col md={2} key={key}>
                            <FormGroup>
                                <Label for={`${title}-${key}`} className="text-wrap mb-2">{key}</Label>
                                <Input
                                    id={`${title}-${key}`}
                                    type="text"
                                    value={editedData[activeTab]?.[title]?.[key] ?? (Array.isArray(value) ? value.join(", ") : String(value))}
                                    onChange={(e) => handleInputChange(activeTab, title, {[key]: e.target.value})}
                                    onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                />
                            </FormGroup>
                        </Col>
                    ))}
                </Row>
            </div>
        );
    };

    const renderConfigSection1 = (title, data) => {
        if (!data) return null;
        return (
            <div>
                <h6 className="fw-bold">{title}</h6>
                <Row className="align-items-end">
                    {Object.entries(data).map(([key, value], idx) => (
                        <Col key={key}>
                            <FormGroup>
                                <Label for={`${title}-${key}`} className="text-wrap mb-2">{key}</Label>
                                <Input
                                    id={`${title}-${key}`}
                                    type="text"
                                    value={editedData[activeTab]?.[title]?.[key] ?? (Array.isArray(value) ? value.join(", ") : String(value))}
                                    onChange={(e) => handleInputChange(activeTab, title, {[key]: e.target.value})}
                                    onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                />
                            </FormGroup>
                        </Col>
                    ))}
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
                            <Row className="align-items-end">
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="alias" className="text-wrap mb-2">Alias</Label>
                                        <Input 
                                            id="alias" 
                                            type="text" 
                                            value={editedData[interfaceId]?.Alias ?? config.Alias ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Alias", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="adminStatus" className="text-wrap mb-2">Admin Status</Label>
                                        <Input 
                                            id="adminStatus" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Admin Status"] ?? config["Admin Status"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Admin Status", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="deduplicationEnable" className="text-wrap mb-2">Deduplication Enable</Label>
                                        <Input 
                                            id="deduplicationEnable" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Deduplication Enable"] ?? config["Deduplication Enable"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Deduplication Enable", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="ignoreL5Node" className="text-wrap mb-2">Ignore L5 Node</Label>
                                        <Input 
                                            id="ignoreL5Node" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Ignore L5 Node"] ?? config["Ignore L5 Node"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Ignore L5 Node", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col> 
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="interfaceType" className="text-wrap mb-2">Interface Type</Label>
                                        <Input 
                                            id="interfaceType" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Interface Type"] ?? config["Interface Type"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Interface Type", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="vidTrafIdentification" className="text-wrap mb-2">Vid Traf Identification Enable</Label>
                                        <Input 
                                            id="vidTrafIdentification" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Vid Traf Identification Enable"] ?? config["Vid Traf Identification Enable"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Vid Traf Identification Enable", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="portList" className="text-wrap mb-2">Port List</Label>
                                        <Input 
                                            id="portList" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Port List"] ?? (config["Port List"]?.length > 0 ? config["Port List"].join(", ") : "")}
                                            onChange={(e) => handleInputChange(interfaceId, "Port List", e.target.value.split(", "))}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="macAddress" className="text-wrap mb-2">MAC Address</Label>
                                        <Input 
                                            id="macAddress" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Mac"] ?? config["Mac"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Mac", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="ipv4Address" className="text-wrap mb-2">IPv4 Address</Label>
                                        <Input 
                                            id="ipv4Address" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Ipv4 Addr"] ?? config["Ipv4 Addr"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Ipv4 Addr", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="ipv6Address" className="text-wrap mb-2">IPv6 Address</Label>
                                        <Input 
                                            id="ipv6Address" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Ipv6 Addr"] ?? config["Ipv6 Addr"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Ipv6 Addr", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="ipv4Gateway" className="text-wrap mb-2">IPv4 Gateway</Label>
                                        <Input 
                                            id="ipv4Gateway" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Ipv4 Gateway"] ?? config["Ipv4 Gateway"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Ipv4 Gateway", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="ipv6Gateway" className="text-wrap mb-2">IPv6 Gateway</Label>
                                        <Input 
                                            id="ipv6Gateway" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Ipv6 Gateway"] ?? config["Ipv6 Gateway"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Ipv6 Gateway", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="ipAddressMask" className="text-wrap mb-2">IP Address Mask</Label>
                                        <Input 
                                            id="ipAddressMask" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Ipaddr Mask"] ?? config["Ipaddr Mask"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Ipaddr Mask", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="arpSendFlag" className="text-wrap mb-2">ARP Send Flag</Label>
                                        <Input 
                                            id="arpSendFlag" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Arp Send Flag"] ?? config["Arp Send Flag"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Arp Send Flag", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="neighborDiscoverFlag" className="text-wrap mb-2">Neighbor Discover Flag</Label>
                                        <Input 
                                            id="neighborDiscoverFlag" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Neighbor Discover Flag"] ?? config["Neighbor Discover Flag"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Neighbor Discover Flag", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col md={2}>
                                    <FormGroup className="p-0">
                                        <Label for="portId" className="text-wrap mb-2">Port ID</Label>
                                        <Input 
                                            id="portId" 
                                            type="text" 
                                            value={editedData[interfaceId]?.["Port Id"] ?? config["Port Id"] ?? ""}
                                            onChange={(e) => handleInputChange(interfaceId, "Port Id", e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                            </Row>
                            <hr className="p-1 m-0" />
                            {renderConfigSection1("Ingress Configuration", config["Ingress Config"])}
                           
                            
                            <hr className="p-1 m-0" />
                            <Row>
                                <Col md={6}>
                                {renderConfigSection1("TCP/IP Stack Configuration", config["Tcpip Stack Config"])}
                                </Col>
                                <Col md={6}>
                                    {renderConfigSection1("IP Reassembly Configuration", config["IP Reass Config"])}
                                </Col>
                            </Row>
                            <hr className="p-1 m-0" />
                            <Row>
                                <Col md={4}>                        
                                        <h6 className="fw-bold">TCP Encapsulation Configuration</h6>
                                        <Row className="align-items-end">
                                            <Col>
                                                <FormGroup>
                                                    <Label for="listenPort" className="text-wrap mb-2">Listen Port</Label>
                                                    <Input
                                                        id="listenPort"
                                                        type="number"
                                                        value={editedData[interfaceId]?.["Tcp Encap Config"]?.["Listen Port"] ?? config["Tcp Encap Config"]?.["Listen Port"] ?? ""}
                                                        onChange={(e) => handleInputChange(interfaceId, "Tcp Encap Config", {"Listen Port": parseInt(e.target.value)})}
                                                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                                    />
                                                </FormGroup>
                                            </Col>
                                        </Row>
                                    
                                </Col>
                                <Col md={4}>
                                {renderConfigSection1("Egress Configuration", config["Egress Config"])}
                                </Col>
                                <Col md={4}>
                                 {renderConfigSection1("TCP Reassembly Configuration", config["Tcp Reass Config"])}
                                </Col>
                               
                            </Row>
                            <hr className="p-1 m-0" />
                            {renderConfigSection1("Deduplication Configuration", config["Deduplication Config"])}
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
                        <UncontrolledDropdown>
                            <DropdownToggle tag="span" style={{ cursor: 'pointer' }}>
                            {editedData[interfaceId] && <span style={{color: 'orange', fontSize: '14px', padding: '0px'}}>•</span>} {interfaceId} 
                            </DropdownToggle>
                            <DropdownMenu>
                                {Object.keys(configData).map(id => (
                                    <DropdownItem key={id} onClick={(e) => {
                                        e.stopPropagation();
                                        handleInterfaceSwitch(interfaceId, id);
                                    }}>
                                        {id}
                                    </DropdownItem>
                                ))}
                            </DropdownMenu>
                        </UncontrolledDropdown>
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
                        <i className="fas fa-plus"></i>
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

    if (!loading && (!configData || Object.keys(configData).length === 0)) {
        return (
          <div className="text-center">
            <NoDataFound/>
          </div>
        );
      }

    const sortedInterfaces = Object.keys(configData).sort((a, b) => {
        if (a === activeTab) return -1;
        if (b === activeTab) return 1;
        const aChecked = selectedInterfaces.includes(a);
        const bChecked = selectedInterfaces.includes(b);
        if (aChecked === bChecked) return a.localeCompare(b);
        return aChecked ? -1 : 1;
    });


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
