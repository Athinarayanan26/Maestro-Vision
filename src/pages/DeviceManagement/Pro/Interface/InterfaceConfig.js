import React, { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import {
    Card,
    CardBody,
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
    DropdownItem,
    Row,
    Col,
    UncontrolledTooltip
} from "reactstrap";
import { useDispatch } from "react-redux";
import axios from "axios";
import { useParams } from "react-router-dom";
import classnames from "classnames";
import { toast } from "react-toastify";
import { GET_INTERFACE_CONFIG, UPDATE_INTERFACE_CONFIG } from "../../../../helpers/url_helper";
import NoData from "../NoData";
import NoDataFound from "../NoData";

// Main component structure
const InterfaceConfig = forwardRef((props, ref) => {
    const dispatch = useDispatch();
    const deviceId = useParams().id;
    const [interfaceData, setInterfaceData] = useState({});
    const [loading, setLoading] = useState(false);
    const [savingInterfaces, setSavingInterfaces] = useState({});
    const [originalData, setOriginalData] = useState({});
    const [validationErrors, setValidationErrors] = useState({});
    const [error, setError] = useState(false);
    const [selectedInterfaces, setSelectedInterfaces] = useState([]);
    const [activeTab, setActiveTab] = useState("");
    const [editedData, setEditedData] = useState({});

    const mainHeaders = {
      "Basic": [
        { key: "Admin Status", label: "Admin Status", type: "toggle", range: "0-1", default: "1", format: "int" },
        { key: "Alias", label: "Interface Alias", type: "text", maxLength: 10, format: "string" },
        { key: "Interface Type", label: "Interface Type", type: "select", options: ["normal", "loopback", "force_tx", "normal_and_check", "tunnel"], format: "string" },
        { key: "Mac", label: "MAC Address", type: "text", format: "string" },
        { key: "Port List", label: "Port List", type: "textarea", format: "array" },
        { key: "Ipv4 Addr", label: "IPv4 Address", type: "text", format: "string" },
        { key: "Ipv6 Addr", label: "IPv6 Address", type: "text", format: "string" },
        { key: "Ipv4 Gateway", label: "IPv4 Gateway", type: "text", format: "string" },
        { key: "Ipv6 Gateway", label: "IPv6 Gateway", type: "text", format: "string" },
        { key: "Ipaddr Mask", label: "IP Address Mask", type: "text", format: "string" },
        { key: "Arp Send Flag", label: "ARP Send Flag", type: "toggle", range: "0-1", default: "0", format: "int" },
        { key: "Neighbor Discover Flag", label: "Neighbor Discovery Flag", type: "toggle", range: "0-1", default: "0", format: "int" },
        { key: "Port Id", label: "Port ID", type: "number", format: "int" },
        { key: "Ignore L5 Node", label: "Ignore L5 Node", type: "number", format: "int" },
        { key: "Vid Traf Identification Enable", label: "VID Traffic Identification", type: "toggle", range: "0-1", default: "0", format: "int" },
      ],
      "Ingress Config": [
        { key: "Vlan Access List", label: "VLAN Access List", type: "textarea", range: "1-4095", format: "array" },
        { key: "Acl Rule Group", label: "ACL Rule Group", type: "number", format: "int" },
        { key: "Decode Vxlan Port", label: "Decode VXLAN Port", type: "textarea", format: "array" },
        { key: "Default Action ID", label: "Default Action ID", type: "number", range: "0-255", default: "0", format: "int" },
        { key: "Rule Group", label: "Rule Group", type: "number", default: "1", format: "int" },
        { key: "Rule To Action", label: "Rule to Action Mapping", type: "textarea", format: "object" },
        { key: "Tuple Mode", label: "Tuple Mode", type: "toggle", range: "0-1", default: "0", format: "int" },
        { key: "Accept No Vlan", label: "Accept No VLAN", type: "toggle", range: "0-1", default: "1", format: "int" }
      ],
      "IP Reass Config": [
        { key: "Ip Reass Layers", label: "Layers", type: "number", range: "0-2", default: "2", format: "int" },
        { key: "Ip Reass Output Enable", label: "Output", type: "toggle", range: "0-1", default: "0", format: "int" },
        { key: "Ip Reass Cosourcing Drop", label: "Cosourcing Drop", type: "toggle", range: "0-1", default: "0", format: "int" }
      ],
      "Tcp Encap Config": [
        { key: "Passthrough Server Id", label: "Passthrough Server ID", type: "number", range: "0-4", default: "0", format: "int" },
        { key: "Passthrough Intf", label: "Passthrough Interface", type: "text", default: "null", format: "string" },
        { key: "Server On", label: "Server Status", type: "checkbox", default: false, format: "int" },
        { key: "Listen Port", label: "Listen Port", type: "number", range: "0-65535", default: "0", format: "int" }
      ],
      "Tcp Reass Config": [
        { key: "Outer Enable", label: "Outer Enable", type: "toggle", range: "0-1", default: "0", format: "int" },
        { key: "Inner Enable", label: "Inner Enable", type: "toggle", range: "0-1", default: "0", format: "int" }
      ],
      "Tcpip Stack Config": [
        { key: "Mac Addrress", label: "MAC Address", type: "text", default: "00:00:00:00:00:00", format: "string" },
        { key: "Server Ip List", label: "Server IP List", type: "textarea", range: "0-8", default: "[]", format: "array" },
        { key: "Tcpip Stack On", label: "Status", type: "checkbox", default: false, format: "int" }
      ],
      "Deduplication Config": [
        { key: "Deduplication Enable", label: "Deduplication Enable", type: "toggle", range: "0-1", default: "0", format: "int" },
        { key: "Depth Bytes", label: "Depth Bytes", type: "number", range: "0-128", default: "0", format: "int" },
        { key: "Depth Offset", label: "Depth Offset", type: "number", range: "0-9000", default: "0", format: "int" },
        { key: "Deduplication No Care DSCP", label: "No Care DSCP", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care Interface", label: "No Care Interface", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care L2", label: "No Care L2", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care MAC", label: "No Care MAC", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care TCP Flag", label: "No Care TCP Flag", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care FCS", label: "No Care FCS", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care TTL", label: "No Care TTL", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care IPID", label: "No Care IP ID", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care IP", label: "No Care IP", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care SMAC", label: "No Care Source MAC", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care DMAC", label: "No Care Destination MAC", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care SIP", label: "No Care Source IP", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care DIP", label: "No Care Destination IP", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care Sport", label: "No Care Source Port", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care Dport", label: "No Care Destination Port", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication No Care L4", label: "No Care L4", type: "checkbox", default: false, format: "int" },
        { key: "Deduplication Max Timer Out", label: "Max Timeout", type: "number", range: "0-200", format: "int" },
        { key: "Deduplication Pool Size", label: "Pool Size", type: "number", range: "1-4000000", default: "4000000", format: "int" },
        { key: "Deduplication Hash Table Size", label: "Hash Table Size", type: "number", range: "1-8388608", default: "8388608", format: "int" },
        { key: "Deduplication Max Node Num", label: "Max Node Number", type: "number", range: "1-33554431", default: "33554431", format: "int" }
      ],
      "Egress Config": [
        { key: "Add Vlan Id", label: "Add VLAN ID", type: "number", range: "0-4095", default: "0", format: "int" }
      ]
    };

    const allPossibleFields = Object.values(mainHeaders).flat();

    // Update the format helper function to handle data types
    const formatValueForPayload = (key, value) => {
      const field = allPossibleFields.find(f => f.key === key);
      
      if (!field) return value;

      switch (field.format) {
        case "array":
          if (typeof value === "string") {
            return value.split(",")
              .map(item => item.trim())
              .filter(item => item !== "");
          }
          return Array.isArray(value) ? value : [];
          
        case "int":
          // Handle toggle/checkbox values specifically
          if (typeof value === "boolean") {
            return value ? 1 : 0;
          }
          return parseInt(value, 10) || 0;
          
        case "object":
          if (typeof value === "string") {
            try {
              return JSON.parse(value);
            } catch {
              return {};
            }
          }
          return value;
          
        case "string":
          return String(value);
          
        default:
          return value;
      }
    };

    // Update the display helper function
    const formatValueForDisplay = (key, value) => {
      const field = allPossibleFields.find(f => f.key === key);
      
      if (!field) return value;

      switch (field.format) {
        case "array":
          return Array.isArray(value) ? value.join(", ") : value;
          
        case "int":
          // For toggle/checkbox fields that use 0/1
          if (field.type === "toggle" || field.type === "checkbox") {
            return value === 1 || value === true ? "1" : "0";
          }
          return value?.toString() ?? "";
          
        case "object":
          return typeof value === "object" ? JSON.stringify(value) : value;
          
        default:
          return value?.toString() ?? "";
      }
    };

useEffect(() => {
    fetchInterfaceConfig();
}, []);

const fetchInterfaceConfig = async () => {
    setLoading(true);
    setError(false);
    try {
        const response = await axios.post(GET_INTERFACE_CONFIG, {
            deviceId: deviceId
        });
        
        if (!response["Interface Id"] || Object.keys(response["Interface Id"]).length === 0) {
            setError(true);
            return;
        }

        const enhancedData = {};
        const sortedInterfaces = Object.keys(response["Interface Id"] || {}).sort((a, b) => {
            const numA = parseInt(a.replace(/\D/g, ''));
            const numB = parseInt(b.replace(/\D/g, ''));
            return numA - numB;
        });
        
        sortedInterfaces.forEach(interfaceId => {
            const values = response["Interface Id"][interfaceId];
            const processedValues = {};
            
            Object.entries(values).forEach(([key, value]) => {
                if (!key.includes('Config')) {
                    processedValues[key] = value;
                }
            });
            
            ['Ingress Config', 'IP Reass Config', 'Tcp Encap Config', 'Tcp Reass Config', 
             'Tcpip Stack Config', 'Deduplication Config', 'Egress Config'].forEach(configKey => {
                if (values[configKey]) {
                    Object.entries(values[configKey]).forEach(([key, value]) => {
                        processedValues[key] = value;
                    });
                }
            });
            
            enhancedData[interfaceId] = {
                ...Object.fromEntries(allPossibleFields.map(field => [field.key, ""])),
                ...processedValues
            };
        });
        
        setInterfaceData(enhancedData);
        setOriginalData(enhancedData);
        
        // Set initial active interface
        if (sortedInterfaces.length > 0 && !activeTab) {
            const firstInterface = sortedInterfaces[0];
            setSelectedInterfaces([firstInterface]);
            setActiveTab(firstInterface);
        }
    } catch (error) {
        console.error("Error fetching interface config:", error);
        setError(true);
    } finally {
        setLoading(false);
    }
};

useImperativeHandle(ref, () => ({
    fetchInterfaceConfig
}));

const handleSelectInterface = (interfaceId) => {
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

const handleValueChange = (interfaceId, key, value) => {
  const field = allPossibleFields.find(f => f.key === key);
  
  // Validate number ranges if applicable
  if (field?.range && field.format === "int") {
    const [min, max] = field.range.split('-').map(Number);
    const numValue = parseInt(value, 10);
    
    if (numValue < min || numValue > max) {
      setValidationErrors(prev => ({
        ...prev,
        [`${interfaceId}-${key}`]: `Value must be between ${min} and ${max}`
      }));
      return;
    }
  }

  // Format the value according to its data type before storing
  const formattedValue = formatValueForPayload(key, value);
  
  setEditedData(prev => ({
    ...prev,
    [interfaceId]: {
      ...prev[interfaceId],
      [key]: formattedValue
    }
  }));

  // Clear validation error if exists
  if (validationErrors[`${interfaceId}-${key}`]) {
    setValidationErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[`${interfaceId}-${key}`];
      return newErrors;
    });
  }
};

const handleReset = (interfaceId) => {
  setEditedData(prev => {
      const newData = { ...prev };
      delete newData[interfaceId];
      return newData;
  });
};

const isInterfaceModified = (interfaceId) => {
  return editedData[interfaceId] && Object.keys(editedData[interfaceId]).length > 0;
};

// Add this helper function to clean empty values
const removeEmptyValues = (obj) => {
  const cleanObj = {};
  Object.entries(obj).forEach(([key, value]) => {
    // Handle different types of empty values
    const isEmpty = 
      value === null || 
      value === undefined || 
      value === "" || 
      (Array.isArray(value) && value.length === 0) ||
      (typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === 0);

    if (!isEmpty) {
      cleanObj[key] = value;
    }
  });
  return cleanObj;
};

// Update handleSaveInterface function
const handleSaveInterface = async (interfaceId) => {
  setSavingInterfaces(prev => ({ ...prev, [interfaceId]: true }));
  try {
    const payload = {
      deviceId: deviceId,
      isUpdate: true,
      "Interface Id": {
        [interfaceId]: {}
      }
    };

    let hasModifiedFields = false;
    const values = editedData[interfaceId] || {};
    const originalValues = interfaceData[interfaceId] || {};

    // Group modified fields by their config sections
    const groupedFields = {};
    Object.entries(values).forEach(([key, value]) => {
      if (value !== originalValues[key]) {
        hasModifiedFields = true;
        const formattedValue = formatValueForPayload(key, value);
        
        // Skip empty values
        if (formattedValue === null || formattedValue === undefined || formattedValue === "") {
          return;
        }

        // Find which config group this field belongs to
        let foundInConfigGroup = false;
        for (const [groupName, fields] of Object.entries(mainHeaders)) {
          if (fields.some(f => f.key === key)) {
            if (groupName !== "Basic") {
              if (!groupedFields[groupName]) {
                groupedFields[groupName] = {};
              }
              groupedFields[groupName][key] = formattedValue;
              foundInConfigGroup = true;
              break;
            }
          }
        }

        if (!foundInConfigGroup) {
          // Basic field
          if (!groupedFields["Basic"]) {
            groupedFields["Basic"] = {};
          }
          groupedFields["Basic"][key] = formattedValue;
        }
      }
    });

    // Clean and add grouped fields to payload
    Object.entries(groupedFields).forEach(([groupName, fields]) => {
      const cleanedFields = removeEmptyValues(fields);
      if (Object.keys(cleanedFields).length > 0) {
        if (groupName === "Basic") {
          Object.assign(payload["Interface Id"][interfaceId], cleanedFields);
        } else {
          payload["Interface Id"][interfaceId][groupName] = cleanedFields;
        }
      }
    });

    if (hasModifiedFields && Object.keys(payload["Interface Id"][interfaceId]).length > 0) {
      const response = await axios.post(UPDATE_INTERFACE_CONFIG, payload);

      if (response?.statusCode === 200) {
        toast.success("Updation successful", { 
          toastId: "success-toast", 
          pauseOnFocusLoss: false 
        });
        await fetchInterfaceConfig();
      } else {
        const errorMessage = response?.message || "Updation failed";
        toast.error(errorMessage, { 
          toastId: `error-${interfaceId}`, 
          pauseOnFocusLoss: false 
        });
      }
    }
  } catch (error) {
    console.error(`Error updating interface ${interfaceId} config:`, error);
    toast.error(`Failed to update interface ${interfaceId}`, { 
      toastId: `error-${interfaceId}`, 
      pauseOnFocusLoss: false 
    });
  } finally {
    setSavingInterfaces(prev => ({ ...prev, [interfaceId]: false }));
  }
};

const styles = `
  .tabs-container {
      position: sticky;
      top: 0;
      background: white;
      z-index: 1000;
      padding: 10px 0;
  }

  .interface-dropdown {
      position: relative;
  }

  .interface-dropdown .dropdown-menu {
      position: absolute !important;
      margin-top: 10px;
      margin-left: -15px;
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

  .modified-indicator {
      color: orange;
      font-size: 14px;
      padding: 0px;
      margin-right: 4px;
  }
`;

const renderConfigSection = (title, data, interfaceId) => {
  if (!data) return null;

  // Basic section layout
  if (title === "Basic") {
      return (
          <div className="mt-1">
              <h6 className="fw-bold">{title}</h6>
              <Row>
                  <Col md={2}>
                      <FormGroup>
                          <Label for={`admin-status`}>Admin Status</Label>
                          <div className="form-check form-switch">
                              <Input
                                  type="checkbox"
                                  disabled={true}
                                  className="form-check-input"
                                  id={`admin-status`}
                                  checked={editedData[interfaceId]?.["Admin Status"] ?? interfaceData[interfaceId]?.["Admin Status"] ?? false}
                                  onChange={(e) => handleValueChange(interfaceId, "Admin Status", e.target.checked)}
                              />
                          </div>
                      </FormGroup>
                  </Col>
                  <Col md={2}>
                      <FormGroup>
                          <Label for={`alias`}>Interface Alias</Label>
                          <Input
                              type="text"
                              id={`alias`}
                              value={editedData[interfaceId]?.["Alias"] ?? interfaceData[interfaceId]?.["Alias"] ?? ""}
                              onChange={(e) => handleValueChange(interfaceId, "Alias", e.target.value)}
                              maxLength={10}
                          />
                      </FormGroup>
                  </Col>
                  <Col md={2}>
                      <FormGroup>
                          <Label for={`interface-type`}>Interface Type</Label>
                          <Input
                              type="select"
                              id={`interface-type`}
                              value={editedData[interfaceId]?.["Interface Type"] ?? interfaceData[interfaceId]?.["Interface Type"] ?? ""}
                              onChange={(e) => handleValueChange(interfaceId, "Interface Type", e.target.value)}
                          >
                              <option value="">Select Type</option>
                              {["normal", "loopback", "force_tx", "normal_and_check", "tunnel"].map(opt => (
                                  <option key={opt} value={opt}>{opt}</option>
                              ))}
                          </Input>
                      </FormGroup>
                  </Col>
                  <Col md={3}>
                      <FormGroup>
                          <Label for={`mac`}>MAC Address</Label>
                          <Input
                              type="text"
                              id={`mac`}
                              value={editedData[interfaceId]?.["Mac"] ?? interfaceData[interfaceId]?.["Mac"] ?? ""}
                              onChange={(e) => handleValueChange(interfaceId, "Mac", e.target.value)}
                          />
                      </FormGroup>
                  </Col>
                  <Col md={3}>
                      <FormGroup>
                          <Label for={`port-list`}>Port List</Label>
                          <Input
                              type="textarea"
                              id={`port-list`}
                              value={formatValueForDisplay(
                                "Port List", 
                                editedData[interfaceId]?.[`Port List`] ?? interfaceData[interfaceId]?.[`Port List`] ?? ""
                              )}
                              onChange={(e) => handleValueChange(interfaceId, "Port List", e.target.value)}
                              rows={1}
                              placeholder="Enter ports separated by commas (e.g., 23,34)"
                          />
                      </FormGroup>
                  </Col>
              </Row>
              <Row >
                  <Col md={3}>
                      <FormGroup>
                          <Label for={`ipv4-addr`}>IPv4 Address</Label>
                          <Input
                              type="text"
                              id={`ipv4-addr`}
                              value={editedData[interfaceId]?.["Ipv4 Addr"] ?? interfaceData[interfaceId]?.["Ipv4 Addr"] ?? ""}
                              onChange={(e) => handleValueChange(interfaceId, "Ipv4 Addr", e.target.value)}
                          />
                      </FormGroup>
                  </Col>
                  <Col md={3}>
                      <FormGroup>
                          <Label for={`ipv6-addr`}>IPv6 Address</Label>
                          <Input
                              type="text"
                              id={`ipv6-addr`}
                              value={editedData[interfaceId]?.["Ipv6 Addr"] ?? interfaceData[interfaceId]?.["Ipv6 Addr"] ?? ""}
                              onChange={(e) => handleValueChange(interfaceId, "Ipv6 Addr", e.target.value)}
                          />
                      </FormGroup>
                  </Col>
                  <Col md={3}>
                      <FormGroup>
                          <Label for={`ipv4-gateway`}>IPv4 Gateway</Label>
                          <Input
                              type="text"
                              id={`ipv4-gateway`}
                              value={editedData[interfaceId]?.["Ipv4 Gateway"] ?? interfaceData[interfaceId]?.["Ipv4 Gateway"] ?? ""}
                              onChange={(e) => handleValueChange(interfaceId, "Ipv4 Gateway", e.target.value)}
                          />
                      </FormGroup>
                  </Col>
                  <Col md={3}>
                      <FormGroup>
                          <Label for={`ipv6-gateway`}>IPv6 Gateway</Label>
                          <Input
                              type="text"
                              id={`ipv6-gateway`}
                              value={editedData[interfaceId]?.["Ipv6 Gateway"] ?? interfaceData[interfaceId]?.["Ipv6 Gateway"] ?? ""}
                              onChange={(e) => handleValueChange(interfaceId, "Ipv6 Gateway", e.target.value)}
                          />
                      </FormGroup>
                  </Col>
              </Row>
              <Row >
                  <Col md={3}>
                      <FormGroup>
                          <Label for={`ip-mask`}>IP Address Mask</Label>
                          <Input
                              type="text"
                              id={`ip-mask`}
                              value={editedData[interfaceId]?.["Ipaddr Mask"] ?? interfaceData[interfaceId]?.["Ipaddr Mask"] ?? ""}
                              onChange={(e) => handleValueChange(interfaceId, "Ipaddr Mask", e.target.value)}
                          />
                      </FormGroup>
                  </Col>
                  <Col md={2}>
                      <FormGroup>
                          <Label for={`arp-flag`}>ARP Send Flag</Label>
                          <div className="form-check form-switch">
                              <Input
                                  type="checkbox"
                                  className="form-check-input"
                                  id={`arp-flag`}
                                  checked={editedData[interfaceId]?.["Arp Send Flag"] ?? interfaceData[interfaceId]?.["Arp Send Flag"] ?? false}
                                  onChange={(e) => handleValueChange(interfaceId, "Arp Send Flag", e.target.checked)}
                              />
                          </div>
                      </FormGroup>
                  </Col>
                  <Col md={2}>
                      <FormGroup>
                          <Label for={`neighbor-flag`}>Neighbor Discovery Flag</Label>
                          <div className="form-check form-switch">
                              <Input
                                  type="checkbox"
                                  className="form-check-input"
                                  id={`neighbor-flag`}
                                  checked={editedData[interfaceId]?.["Neighbor Discover Flag"] ?? interfaceData[interfaceId]?.["Neighbor Discover Flag"] ?? false}
                                  onChange={(e) => handleValueChange(interfaceId, "Neighbor Discover Flag", e.target.checked)}
                              />
                          </div>
                      </FormGroup>
                  </Col>
                  <Col md={2}>
                      <FormGroup>
                          <Label for={`port-id`}>Port ID</Label>
                          <Input
                              type="number"
                              id={`port-id`}
                              value={editedData[interfaceId]?.["Port Id"] ?? interfaceData[interfaceId]?.["Port Id"] ?? ""}
                              onChange={(e) => handleValueChange(interfaceId, "Port Id", e.target.value)}
                          />
                      </FormGroup>
                  </Col>
                  <Col md={3}>
                      <FormGroup>
                          <Label for={`ignore-l5`}>Ignore L5 Node</Label>
                          <Input
                              type="number"
                              id={`ignore-l5`}
                              value={editedData[interfaceId]?.["Ignore L5 Node"] ?? interfaceData[interfaceId]?.["Ignore L5 Node"] ?? ""}
                              onChange={(e) => handleValueChange(interfaceId, "Ignore L5 Node", e.target.value)}
                          />
                      </FormGroup>
                  </Col>
              </Row>
              <Row>
                  <Col md={2}>
                      <FormGroup>
                          <Label for={`vid-traf`}>VID Traffic Identification</Label>
                          <div className="form-check form-switch">
                              <Input
                                  type="checkbox"
                                  className="form-check-input"
                                  id={`vid-traf`}
                                  checked={editedData[interfaceId]?.["Vid Traf Identification Enable"] ?? interfaceData[interfaceId]?.["Vid Traf Identification Enable"] ?? false}
                                  onChange={(e) => handleValueChange(interfaceId, "Vid Traf Identification Enable", e.target.checked)}
                              />
                          </div>
                      </FormGroup>
                  </Col>
        
              </Row>
              <hr className="p-1 mt-2" />
          </div>
      );
  }

  // Other sections
  return (
      <div className="mt-">
          <h6 className="fw-bold">{title}</h6>
          <Row>
              {mainHeaders[title]?.map(field => (
                  <Col md={field.type === "textarea" ? 3 : 3} key={field.key}>
                      <FormGroup>
                          <Label for={`${title}-${field.key}`}>
                              {field.label}
                              {field.range && field.range !== "0-1" && 
                                  <span className="text-muted"> ({field.range})</span>
                              }
                          </Label>
                          {field.type === "textarea" ? (
                              <Input
                                  type="textarea"
                                  id={`${title}-${field.key}`}
                                  value={formatValueForDisplay(
                                    field.key, 
                                    editedData[interfaceId]?.[field.key] ?? interfaceData[interfaceId]?.[field.key] ?? ""
                                  )}
                                  onChange={(e) => handleValueChange(interfaceId, field.key, e.target.value)}
                                  placeholder={field.placeholder}
                              />
                          ) : field.type === "toggle" || field.type === "checkbox" ? (
                              <div className="form-check form-switch">
                                  <Input
                                      type="checkbox"
                                      className="form-check-input"
                                      id={`${title}-${field.key}`}
                                      checked={editedData[interfaceId]?.[field.key] ?? interfaceData[interfaceId]?.[field.key] ?? false}
                                      onChange={(e) => handleValueChange(interfaceId, field.key, e.target.checked)}
                                  />
                              </div>
                          ) : (
                              <Input
                                  type={field.type}
                                  id={`${title}-${field.key}`}
                                  value={editedData[interfaceId]?.[field.key] ?? interfaceData[interfaceId]?.[field.key] ?? ""}
                                  onChange={(e) => handleValueChange(interfaceId, field.key, e.target.value)}
                                  invalid={!!validationErrors[`${interfaceId}-${field.key}`]}
                              />
                          )}
                          {validationErrors[`${interfaceId}-${field.key}`] && (
                              <div className="invalid-feedback">
                                  {validationErrors[`${interfaceId}-${field.key}`]}
                              </div>
                          )}
                      </FormGroup>
                      
                  </Col>
                  
              ))}
                 <hr className="p-1 mt-2" />
          </Row>
      </div>
  );
};

const renderTabs = () => (
  <div className="tabs-container">
      <style>{styles}</style>
      <Nav tabs style={{ flexWrap: "nowrap", display: 'flex', alignItems: 'center' }}>
          {selectedInterfaces.map((interfaceId) => (
             <NavItem key={interfaceId} className="position-relative">
             <NavLink
                 className={classnames({ active: activeTab === interfaceId })}
                 onClick={() => toggleTab(interfaceId)}
                 style={{ cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center' }}
             >
                 {isInterfaceModified(interfaceId) && 
                     <span className="modified-indicator">•</span>
                 } 
                 {interfaceId}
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
                      {Object.keys(interfaceData)
                          .filter(id => !selectedInterfaces.includes(id))
                          .map(id => (
                              <DropdownItem key={id} onClick={() => handleSelectInterface(id)}>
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

const renderInterfaceContent = (interfaceId) => (
  <Card>
      <CardBody>
          <div className="d-flex justify-content-end mb-3">
        <Button
          style={{
            width: '28px',
            height: '28px',
            padding: 0,
            marginRight: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            background: '#e6f3ff',
            border: '1px solid #0d6efd',
            color: '#0d6efd'
          }}
          onClick={() => handleReset(interfaceId)}
          disabled={!isInterfaceModified(interfaceId)}
        >
          <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
        </Button>
        <Button
          style={{
            width: '28px',
            height: '28px',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            background: '#e6fff0',
            border: '1px solid #10b981',
            color: '#10b981'
          }}
          onClick={() => handleSaveInterface(interfaceId)}
          disabled={!isInterfaceModified(interfaceId) || savingInterfaces[interfaceId]}
        >
          {savingInterfaces[interfaceId] ? (
            <Spinner size="sm" />
          ) : (
            <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
          )}
        </Button>
          </div>
          {Object.keys(mainHeaders).map(section => 
              renderConfigSection(section, interfaceData[interfaceId], interfaceId)
          )}
      </CardBody>
  </Card>
);

// Component return
return (
  <div>
      {loading ? (
          <div className="text-center">
              <Spinner color="primary" />
          </div>
      ) : error || Object.keys(interfaceData).length === 0 ? (
          <NoDataFound />
      ) : (
          <>
              {renderTabs()}
              <TabContent activeTab={activeTab}>
                  {selectedInterfaces.length > 0 ? (
                      selectedInterfaces.map((interfaceId) => (
                          <TabPane key={interfaceId} tabId={interfaceId}>
                              {renderInterfaceContent(interfaceId)}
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

InterfaceConfig.displayName = 'InterfaceConfig';

export default InterfaceConfig;
