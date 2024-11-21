import React, { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { Table } from "react-bootstrap";
import { useDispatch } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";
import { Spinner, FormFeedback, UncontrolledTooltip } from "reactstrap";
import { useParams } from "react-router-dom";
import { GET_INTERFACE_CONFIG, UPDATE_INTERFACE_CONFIG } from "../../../../helpers/url_helper";
import { interfaceConfigStyles, iconStyles } from "../CommonStyle";
import NoData from "../NoData";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';
const InterfaceConfig = forwardRef((props, ref) => {
  const dispatch = useDispatch();
  const deviceId = useParams().id;
  const [interfaceData, setInterfaceData] = useState({});
  const [loading, setLoading] = useState(false);
  const [savingInterfaces, setSavingInterfaces] = useState({});
  const [originalData, setOriginalData] = useState({});
  const [validationErrors, setValidationErrors] = useState({});
  const [error, setError] = useState(false);
  const [selectedInterfaces, setSelectedInterfaces] = useState({});
  const [selectAll, setSelectAll] = useState(false);
  const { isAdmin } = useDeviceManagement();
  const mainHeaders = {
    "Basic": [
      { key: "Admin Status", label: "Admin Status", type: "toggle", range: "0-1", default: "1" },
      { key: "Alias", label: "Interface Alias", type: "text", maxLength: 10 },
      { key: "Interface Type", label: "Interface Type", type: "select", options: ["normal", "loopback", "force_tx", "normal_and_check", "tunnel"] },
      { key: "Mac", label: "MAC Address", type: "text" },
      { key: "Port List", label: "Port List", type: "textarea" },
      { key: "Ipv4 Addr", label: "IPv4 Address", type: "text" },
      { key: "Ipv6 Addr", label: "IPv6 Address", type: "text" },
      { key: "Ipv4 Gateway", label: "IPv4 Gateway", type: "text" },
      { key: "Ipv6 Gateway", label: "IPv6 Gateway", type: "text" },
      { key: "Ipaddr Mask", label: "IP Address Mask", type: "text" },
      { key: "Arp Send Flag", label: "ARP Send Flag", type: "toggle", range: "0-1", default: "0" },
      { key: "Neighbor Discover Flag", label: "Neighbor Discovery Flag", type: "toggle", range: "0-1", default: "0" },
      { key: "Port Id", label: "Port ID", type: "number" },
      { key: "Ignore L5 Node", label: "Ignore L5 Node", type: "number" },
      { key: "Vid Traf Identification Enable", label: "VID Traffic Identification", type: "toggle", range: "0-1", default: "0" },
      { key: "Deduplication Enable", label: "Deduplication Enable", type: "toggle", range: "0-1", default: "0" }
    ],
    "Ingress Config": [
      { key: "Vlan Access List", label: "VLAN Access List", type: "textarea", range: "1-4095" },
      { key: "Acl Rule Group", label: "ACL Rule Group", type: "number" },
      { key: "Decode Vxlan Port", label: "Decode VXLAN Port", type: "textarea" },
      { key: "Default Action ID", label: "Default Action ID", type: "number", range: "0-255", default: "0" },
      { key: "Rule Group", label: "Rule Group", type: "number", default: "1" },
      { key: "Rule To Action", label: "Rule to Action Mapping", type: "textarea" },
      { key: "Tuple Mode", label: "Tuple Mode", type: "toggle", range: "0-1", default: "0" },
      { key: "Accept No Vlan", label: "Accept No VLAN", type: "toggle", range: "0-1", default: "1" }
    ],
    "IP Reass Config": [
      { key: "Ip Reass Layers", label: "Layers", type: "number", range: "0-2", default: "2" },
      { key: "Ip Reass Output Enable", label: "Output", type: "toggle", range: "0-1", default: "0" },
      { key: "Ip Reass Cosourcing Drop", label: "Cosourcing Drop", type: "toggle", range: "0-1", default: "0" }
    ],
    "Tcp Encap Config": [
      { key: "Passthrough Server Id", label: "Passthrough Server ID", type: "number", range: "0-4", default: "0" },
      { key: "Passthrough Intf", label: "Passthrough Interface", type: "text", default: "null" },
      { key: "Server On", label: "Server Status", type: "checkbox", default: false },
      { key: "Listen Port", label: "Listen Port", type: "number", range: "0-65535", default: "0" }
    ],
    "Tcp Reass Config": [
      { key: "Outer Enable", label: "Outer Enable", type: "toggle", range: "0-1", default: "0" },
      { key: "Inner Enable", label: "Inner Enable", type: "toggle", range: "0-1", default: "0" }
    ],
    "Tcpip Stack Config": [
      { key: "Mac Addrress", label: "MAC Address", type: "text", default: "00:00:00:00:00:00" },
      { key: "Server Ip List", label: "Server IP List", type: "textarea", range: "0-8", default: "[]" },
      { key: "Tcpip Stack On", label: "Status", type: "checkbox", default: false }
    ],
    "Deduplication Config": [
      { key: "Depth Bytes", label: "Depth Bytes", type: "number", range: "0-128", default: "0" },
      { key: "Depth Offset", label: "Depth Offset", type: "number", range: "0-9000", default: "0" },
      { key: "Deduplication No Care DSCP", label: "No Care DSCP", type: "checkbox", default: false },
      { key: "Deduplication No Care Interface", label: "No Care Interface", type: "checkbox", default: false },
      { key: "Deduplication No Care L2", label: "No Care L2", type: "checkbox", default: false },
      { key: "Deduplication No Care MAC", label: "No Care MAC", type: "checkbox", default: false },
      { key: "Deduplication No Care TCP Flag", label: "No Care TCP Flag", type: "checkbox", default: false },
      { key: "Deduplication No Care FCS", label: "No Care FCS", type: "checkbox", default: false },
      { key: "Deduplication No Care TTL", label: "No Care TTL", type: "checkbox", default: false },
      { key: "Deduplication No Care IPID", label: "No Care IP ID", type: "checkbox", default: false },
      { key: "Deduplication No Care IP", label: "No Care IP", type: "checkbox", default: false },
      { key: "Deduplication No Care SMAC", label: "No Care Source MAC", type: "checkbox", default: false },
      { key: "Deduplication No Care DMAC", label: "No Care Destination MAC", type: "checkbox", default: false },
      { key: "Deduplication No Care SIP", label: "No Care Source IP", type: "checkbox", default: false },
      { key: "Deduplication No Care DIP", label: "No Care Destination IP", type: "checkbox", default: false },
      { key: "Deduplication No Care Sport", label: "No Care Source Port", type: "checkbox", default: false },
      { key: "Deduplication No Care Dport", label: "No Care Destination Port", type: "checkbox", default: false },
      { key: "Deduplication No Care L4", label: "No Care L4", type: "checkbox", default: false },
      { key: "Deduplication Max Timer Out", label: "Max Timeout", type: "number", range: "0-200" },
      { key: "Deduplication Pool Size", label: "Pool Size", type: "number", range: "1-4000000", default: "4000000" },
      { key: "Deduplication Hash Table Size", label: "Hash Table Size", type: "number", range: "1-8388608", default: "8388608" },
      { key: "Deduplication Max Node Num", label: "Max Node Number", type: "number", range: "1-33554431", default: "33554431" }
    ],
    "Egress Config": [
      { key: "Add Vlan Id", label: "Add VLAN ID", type: "number", range: "0-4095", default: "0" }
    ]
  };

  const allPossibleFields = Object.values(mainHeaders).flat();

  useEffect(() => {
    fetchInterfaceConfig();
  }, []);

  const handleSelectAll = (checked) => {
    setSelectAll(checked);
    const newSelectedInterfaces = {};
    Object.keys(interfaceData).forEach(interfaceName => {
      newSelectedInterfaces[interfaceName] = checked;
    });
    setSelectedInterfaces(newSelectedInterfaces);
  };

  const handleSelectInterface = (interfaceName, checked) => {
    setSelectedInterfaces(prev => ({
      ...prev,
      [interfaceName]: checked
    }));

    // Check if all interfaces are selected
    const allSelected = Object.keys(interfaceData).every(name =>
      name === interfaceName ? checked : selectedInterfaces[name]
    );
    setSelectAll(allSelected);
  };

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

  const handleValueChange = (interfaceName, key, value) => {
    const field = allPossibleFields.find(f => f.key === key);
    if (field?.range) {
      const [min, max] = field.range.split('-').map(Number);
      if (value < min || value > max) {
        setValidationErrors(prev => ({
          ...prev,
          [`${interfaceName}-${key}`]: `Value must be between ${min} and ${max}`
        }));
      } else {
        setValidationErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors[`${interfaceName}-${key}`];
          return newErrors;
        });
      }
    }

    setInterfaceData(prev => ({
      ...prev,
      [interfaceName]: {
        ...prev[interfaceName],
        [key]: value
      }
    }));
  };

  const isInterfaceModified = (interfaceName) => {
    const currentValues = interfaceData[interfaceName];
    const originalValues = originalData[interfaceName];
    return Object.keys(currentValues).some(key => currentValues[key] !== originalValues[key]);
  };

  const handleReset = (interfaceName) => {
    setInterfaceData(prev => ({
      ...prev,
      [interfaceName]: originalData[interfaceName]
    }));
  };

  const handleSaveInterface = async (interfaceName) => {
    setSavingInterfaces(prev => ({ ...prev, [interfaceName]: true }));
    try {
      const values = interfaceData[interfaceName];
      const originalValues = originalData[interfaceName];
      const payload = {
        deviceId: deviceId,
        isUpdate: true,
        "Interface Id": {
          [interfaceName]: {}
        }
      };

      // Handle basic fields
      Object.entries(values).forEach(([key, value]) => {
        if (value !== originalValues[key]) {
          const field = allPossibleFields.find(f => f.key === key);
          let processedValue = value;

          if ((!value || value === '') && field?.default) {
            processedValue = field.default;
          }

          // Find which config group this field belongs to
          let foundInConfigGroup = false;
          for (const [groupName, fields] of Object.entries(mainHeaders)) {
            if (fields.some(f => f.key === key)) {
              if (groupName !== "Basic") {
                // Initialize config group if not exists
                if (!payload["Interface Id"][interfaceName][groupName]) {
                  payload["Interface Id"][interfaceName][groupName] = {};
                }
                payload["Interface Id"][interfaceName][groupName][key] = processedValue;
                foundInConfigGroup = true;
                break;
              }
            }
          }

          if (!foundInConfigGroup) {
            // Basic field
            payload["Interface Id"][interfaceName][key] = processedValue;
          }
        }
      });

      if (Object.keys(payload["Interface Id"][interfaceName]).length > 0) {
        const response = await axios.post(UPDATE_INTERFACE_CONFIG, payload);

        if (response?.statusCode === 200) {
          toast.success("Operation successful", { toastId: "success-toast", pauseOnFocusLoss: false });
        } else {
          const errorMessage = JSON.parse(response?.message)?.errval || "Operation failed";
          toast.error(errorMessage, { toastId: "error-toast", pauseOnFocusLoss: false });
        }

        setOriginalData(prev => ({
          ...prev,
          [interfaceName]: values
        }));
      }
    } catch (error) {
      console.error(`Error updating interface ${interfaceName} config:`, error);
      toast.error(`Failed to update interface ${interfaceName} configuration`, { toastId: "update-error", pauseOnFocusLoss: false });
    } finally {
      setSavingInterfaces(prev => ({ ...prev, [interfaceName]: false }));
    }
  };

  return (
    <div className="interface-config-container">
      <div style={interfaceConfigStyles.container}>
        <Table bordered scrollable>
          <thead style={interfaceConfigStyles.stickyHeader}>
            <tr>
              {isAdmin && (
                <th rowSpan={2} style={{...interfaceConfigStyles.headerCell, ...interfaceConfigStyles.stickyLeftCellCheckbox}}>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={selectAll}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                    />
                  </div>
                </th>
              )}
              <th rowSpan={2} style={interfaceConfigStyles.stickyLeftCell}>
                <div className="form-check">
                  Interface
                </div>
              </th>
              {isAdmin && (
                <th rowSpan={2} style={{...interfaceConfigStyles.headerCell, ...interfaceConfigStyles.stickyLeftCellActions}}>
                </th>
              )}
              {Object.entries(mainHeaders).map(([header, fields]) => (
                <th key={header} colSpan={fields.length} style={interfaceConfigStyles.headerCell}>
                  {header}
                </th>
              ))}
            </tr>
            <tr>
              {Object.values(mainHeaders).flat().map(field => (
                <th key={field.key} style={{
                  ...interfaceConfigStyles.columnHeader,
                  minWidth: field.type === "toggle" || field.type === "checkbox" ? "100px" : "200px"
                }}>
                  {field.label}
                  {field.range && field.range !== "0-1" && <span className="text-muted"> ({field.range})</span>}
                </th>
              ))}
            </tr>
          </thead>
          {loading ? (
            <tbody>
            <tr>
              <td colSpan="10" className="text-center">
                <Spinner  />
              </td>
            </tr>
          </tbody>
          ) : error || Object.keys(interfaceData).length === 0 ? (
            <tbody>
              <tr>
                <td colSpan="10">
                  <NoData />
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {Object.entries(interfaceData).map(([interfaceName, interfaceValues]) => (
                <tr key={interfaceName}>
                  {isAdmin && (
                    <td >
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={selectedInterfaces[interfaceName] || false}
                          onChange={(e) => handleSelectInterface(interfaceName, e.target.checked)}
                        />
                      </div>
                    </td>
                  )}
                  <td style={interfaceConfigStyles.stickyBodyCell}>
                    <div className="form-check">
                      <div>
                        {interfaceName}
                      </div>
                    </div>
                  </td>
                  {isAdmin && (
                    <td >
                      <div className="form-check">
                        <div>
                          <div style={interfaceConfigStyles.buttonContainer}>
                            <button
                              id={`save-${interfaceName}`}
                              style={{
                                ...interfaceConfigStyles.actionButton,
                                ...interfaceConfigStyles.saveButton,
                                opacity: (!isInterfaceModified(interfaceName) || savingInterfaces[interfaceName]) ? 0.6 : 1
                              }}
                              onClick={() => handleSaveInterface(interfaceName)}
                              disabled={!isInterfaceModified(interfaceName) || savingInterfaces[interfaceName] || Object.keys(validationErrors).some(key => key.startsWith(interfaceName))}
                            >
                              {savingInterfaces[interfaceName] ? (
                                <Spinner size="sm" style={interfaceConfigStyles.spinner} />
                              ) : (
                                <i className="ri-save-line" style={iconStyles.base} />
                              )}
                            </button>
                            <UncontrolledTooltip placement="top" target={`save-${interfaceName}`}>
                              Save Changes
                            </UncontrolledTooltip>

                            <button
                              id={`reset-${interfaceName}`}
                              style={{
                                ...interfaceConfigStyles.actionButton,
                                ...interfaceConfigStyles.resetButton,
                                opacity: (!isInterfaceModified(interfaceName) || savingInterfaces[interfaceName]) ? 0.6 : 1
                              }}
                              onClick={() => handleReset(interfaceName)}
                              disabled={!isInterfaceModified(interfaceName) || savingInterfaces[interfaceName]}
                            >
                              <i className="ri-refresh-line" style={iconStyles.base} />
                            </button>
                            <UncontrolledTooltip placement="top" target={`reset-${interfaceName}`}>
                              Reset Changes
                            </UncontrolledTooltip>
                          </div>
                        </div>
                      </div>
                    </td>
                  )}
                  {Object.values(mainHeaders).flat().map(field => (
                    <td key={`${interfaceName}-${field.key}`} style={{
                      width: field.type === "toggle" || field.type === "checkbox" ? "100px" : "auto"
                    }}>
                      {selectedInterfaces[interfaceName] ? (
                        (field.key === "Vlan Access List" || field.key === "Server Ip List" || field.key === "Port List" || field.key === "Decode Vxlan Port" || field.key === "Rule To Action") ? (
                          <div>
                            <textarea
                              className={`form-control ${validationErrors[`${interfaceName}-${field.key}`] ? 'is-invalid' : ''}`}
                              value={interfaceValues[field.key] || ''}
                              onChange={(e) => handleValueChange(interfaceName, field.key, e.target.value)}
                              placeholder={field.default && !["[]", "", "null"].includes(field.default) ? `Default: ${field.default}` : ''}
                              rows={3}
                            />
                            {validationErrors[`${interfaceName}-${field.key}`] && (
                              <FormFeedback>{validationErrors[`${interfaceName}-${field.key}`]}</FormFeedback>
                            )}
                          </div>
                        ) : field.type === "toggle" || field.type === "checkbox" ? (
                          <div className="form-check form-switch">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              checked={interfaceValues[field.key] || false}
                              onChange={(e) => handleValueChange(interfaceName, field.key, e.target.checked)}
                            />
                          </div>
                        ) : field.type === "select" ? (
                          <select
                            className="form-control"
                            value={interfaceValues[field.key] || ''}
                            onChange={(e) => handleValueChange(interfaceName, field.key, e.target.value)}
                          >
                            <option value="">{`Select ${field.label}`}</option>
                            {field.options.map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        ) : (
                          <div>
                            <input
                              type={field.type}
                              className={`form-control ${validationErrors[`${interfaceName}-${field.key}`] ? 'is-invalid' : ''}`}
                              value={interfaceValues[field.key] || ''}
                              onChange={(e) => handleValueChange(interfaceName, field.key, e.target.value)}
                              placeholder={field.default && !["[]", "", "null"].includes(field.default) ? `Default: ${field.default}` : ''}
                              onFocus={(e) => {
                                if (field.type === 'number') {
                                  e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false });
                                }
                              }}
                            />
                            {validationErrors[`${interfaceName}-${field.key}`] && (
                              <FormFeedback>{validationErrors[`${interfaceName}-${field.key}`]}</FormFeedback>
                            )}
                          </div>
                        )
                      ) : (
                        <span>{interfaceValues[field.key] || ''}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          )}
        </Table>
      </div>
    </div>
  );
});

InterfaceConfig.displayName = 'InterfaceConfig';

export default InterfaceConfig;
