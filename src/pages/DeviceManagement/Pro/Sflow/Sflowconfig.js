import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { PRO_GET_SFLOW_CONFIG_URL, UPDATE_SFLOW_CONFIG_DATA } from "../../../../helpers/url_helper";
import axios from "axios";
import {
  Card,
  CardBody,
  Col,
  Table,
  Input,
  Label,
  Row,
  Spinner,
  FormFeedback,
  UncontrolledTooltip,
  UncontrolledPopover,
  PopoverBody
} from "reactstrap";
import { toast } from "react-toastify";
import NoDataFound from "../NoData";
import { RiRefreshLine } from "react-icons/ri";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';
const Sflowconfig = forwardRef((props, ref) => {
  document.title = "" + process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "MV-NMS" : "MV-NMS" + " | SFLOW Information";

  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const { isAdmin } = useDeviceManagement();
  const [formData, setFormData] = useState({});
  const [interfaceData, setInterfaceData] = useState([]);
  const [modifiedFields, setModifiedFields] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isInterfaceLoading, setIsInterfaceLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedInterfaces, setSelectedInterfaces] = useState([]);
  const [interfaceFilter, setInterfaceFilter] = useState('');
  const [isFilterActive, setIsFilterActive] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);


  // Static basic config fields
  const basicConfigFields = [
    { key: "Version", label: "Version", type: "number", min: 1, max: 5, placeholder: "Default: 5", defaultValue: 5, dataType: "int" },
    { key: "Sflow Enable", label: "Sflow Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Sflow Flow Drop Enable", label: "Sflow Flow Drop Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Source IP", label: "Source IP", type: "text", pattern: "^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$", placeholder: "Enter IP (e.g. 192.168.1.1)", dataType: "string" },
    { key: "Dst IP", label: "Destination IP", type: "text", pattern: "^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$", placeholder: "Enter IP (e.g. 192.168.1.1)", dataType: "string" },
    { key: "Src Port", label: "Source Port", type: "number", min: 1, max: 65535, placeholder: "Enter port (1-65535)", dataType: "int" },
    { key: "Destination Port", label: "Destination Port", type: "number", min: 1, max: 65535, placeholder: "Enter port (1-65535)", dataType: "int" },
    { key: "Source MAC", label: "Source MAC", type: "text", pattern: "^([0-9A-Fa-f]{0,2}[:]){5}([0-9A-Fa-f]{0,2})$", placeholder: "Default: 0:0:0:0:0:0", defaultValue: "0:0:0:0:0:0", dataType: "string" },
    { key: "Destination MAC", label: "Destination MAC", type: "text", pattern: "^([0-9A-Fa-f]{0,2}[:]){5}([0-9A-Fa-f]{0,2})$", placeholder: "Enter MAC (e.g. 00:11:22:33:44:55)", dataType: "string" }
  ];

  // Static interface config headers
  const interfaceConfigHeaders = [
    { key: "Sflow Counters Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Sflow Counters Expanded Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Sflow Counters Interval", type: "number", min: 0, max: 300, placeholder: "Default: 120", defaultValue: 120, dataType: "int" },
    { key: "Sflow Flow Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Sflow Flow Expanded Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Sflow If Counters Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Sflow Sample Direction", type: "select", options: ["sample_none", "sample_rx", "sample_tx", "sample_rx_tx"], placeholder: "Default: sample_none", defaultValue: "sample_none", dataType: "string" },
    { key: "Sflow Sample Mode", type: "select", options: ["random_sampling", "fixed_sampling"], placeholder: "Default: random_sampling", defaultValue: "random_sampling", dataType: "string" },
    { key: "Sflow Sample Rate Max", type: "number", min: 1, placeholder: "Default: 100000", defaultValue: 100000, dataType: "int" },
    { key: "Sflow Sample Rate Threshold", type: "number", min: 1, placeholder: "Default: 1000", defaultValue: 1000, dataType: "int" },
    { key: "Sflow Sampled Ethernet Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Sflow Sampled IPv4 Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Sflow Sampled IPv6 Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Sflow Sampled Raw Packet Enable", type: "number", min: 0, max: 1, placeholder: "Default: 0", defaultValue: 0, dataType: "int" },
    { key: "Sflow Sampled Record Bytes", type: "number", min: 0, max: 120, placeholder: "Default: 0", defaultValue: 0, dataType: "int" }
  ];

  const [formErrors, setFormErrors] = useState({});

  const validateField = (key, value, config) => {
    if (value === undefined || value === null || value === "") return "";

    if (config.type === "number") {
      const numValue = Number(value);
      if (isNaN(numValue)) return "Must be a number";
      if (config.min !== undefined && numValue < config.min) return `Minimum value is ${config.min}`;
      if (config.max !== undefined && numValue > config.max) return `Maximum value is ${config.max}`;
    }

    if (config.pattern && !new RegExp(config.pattern).test(value)) {
      return "Invalid format";
    }

    return "";
  };

  const parseValue = (value, config) => {
    if (value === undefined || value === null || value === "") {
      return config.defaultValue;
    }

    if (config.dataType === "int") {
      return parseInt(value);
    }
    return value;
  };

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setIsInterfaceLoading(true);

      const response = await axios.post(PRO_GET_SFLOW_CONFIG_URL, {
        deviceId: deviceIpAddress
      });

      if (response) {
        // Set basic config data
        const systemConfig = {};
        basicConfigFields.forEach(field => {
          systemConfig[field.key] = response[field.key] !== undefined ? response[field.key] : field.defaultValue;
        });
        setFormData(systemConfig);
        setModifiedFields({});

        // Set interface data
        if (response['Interface Id']) {
          const interfaces = Object.entries(response['Interface Id']).map(([name, values]) => {
            const parsedValues = {};
            interfaceConfigHeaders.forEach(header => {
              parsedValues[header.key] = values[header.key] !== undefined ? values[header.key] : header.defaultValue;
            });
            return {
              name,
              ...parsedValues
            };
          });
          setInterfaceData(interfaces);
        }
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
      setIsInterfaceLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [deviceIpAddress]);

  const handleSystemConfigChange = (key, value) => {
    const config = basicConfigFields.find(h => h.key === key);
    const error = validateField(key, value, config);

    setFormErrors(prev => ({
      ...prev,
      [key]: error
    }));

    const parsedValue = parseValue(value, config);
    setFormData(prev => ({
      ...prev,
      [key]: value
    }));

    if (parsedValue !== formData[key]) {
      setModifiedFields(prev => ({
        ...prev,
        [key]: parsedValue
      }));
    }
  };

  const handleInterfaceChange = (interfaceName, key, value) => {
    const config = interfaceConfigHeaders.find(h => h.key === key);
    const error = validateField(key, value, config);

    setFormErrors(prev => ({
      ...prev,
      [`${interfaceName}/${key}`]: error
    }));

    const parsedValue = parseValue(value, config);
    setInterfaceData(prev =>
      prev.map(iface =>
        iface.name === interfaceName
          ? { ...iface, [key]: value }
          : iface
      )
    );

    const currentInterface = interfaceData.find(iface => iface.name === interfaceName);
    if (currentInterface && parsedValue !== currentInterface[key]) {
      setModifiedFields(prev => ({
        ...prev,
        [`${interfaceName}/${key}`]: parsedValue
      }));
    }
  };

  const handleSelectInterface = (interfaceName, isChecked) => {
    setSelectedInterfaces(prev =>
      isChecked
        ? [...prev, interfaceName]
        : prev.filter(name => name !== interfaceName)
    );
  };

  const handleSelectAll = (isChecked) => {
    setSelectedInterfaces(
      isChecked ? interfaceData.map(iface => iface.name) : []
    );
  };

  useImperativeHandle(ref, () => ({
    handleSubmit: async () => {
      try {
        setIsSaving(true);
        const payload = {
          deviceId: deviceIpAddress,
          isUpdate: "true",
          ...modifiedFields
        };

        const response = await axios.post(UPDATE_SFLOW_CONFIG_DATA, payload);

        if (response?.statusCode === 200) {
          toast.success("Configuration updated successfully", {
            toastId: "config-update-success",
            pauseOnFocusLoss: false
          });
          await fetchData();
        }
      } catch (error) {
        toast.error(error?.message || "Failed to update configuration", {
          toastId: "config-update-error",
          pauseOnFocusLoss: false
        });
        await fetchData();
      } finally {
        setIsSaving(false);
      }
    },
    handleRefresh: fetchData
  }));

  const filteredInterfaces = interfaceData
    .filter(iface =>
      iface.name.toLowerCase().includes(interfaceFilter.toLowerCase())
    )
    .sort((a, b) => {
      const [, letterA = '', numA = 0] = a.name.match(/([a-zA-Z]+)(\d+)/) || [];
      const [, letterB = '', numB = 0] = b.name.match(/([a-zA-Z]+)(\d+)/) || [];

      if (letterA !== letterB) {
        return letterA.localeCompare(letterB);
      }
      return parseInt(numA) - parseInt(numB);
    });

  return (
    <div>
      <Col lg={12}>
        <Card>
          <CardBody>
            {isLoading ? (
              <div className="text-center p-4">
                <Spinner color="primary" />
              </div>
            ) : (
              <Row className="mb-4">
                {basicConfigFields.map(({ key, label, type, min, max, pattern, placeholder }, index) => (
                  <Col md={2} key={index} className="mb-3">
                    <Label>{label}</Label>
                    <Input
                      type={type}
                      value={formData[key] !== undefined ? formData[key] : ''}
                      onChange={(e) => handleSystemConfigChange(key, e.target.value)}
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                      min={min}
                      max={max}
                      pattern={pattern}
                      placeholder={placeholder}
                      invalid={!!formErrors[key]}
                    />
                    {formErrors[key] && (
                      <FormFeedback>{formErrors[key]}</FormFeedback>
                    )}
                  </Col>
                ))}
              </Row>
            )}
          </CardBody>
        </Card>
      </Col>

      <Col lg={12}>
        <Card>
          <CardBody>
            <div style={{ maxHeight: "400px", overflowY: "auto" }}>
              <Table className="table-nowrap align-middle mb-0" hover bordered>
                <thead>
                  <tr onMouseEnter={() => setIsHeaderHovered(true)}
                    onMouseLeave={() => setIsHeaderHovered(false)}>
                    {isAdmin && (
                    <th style={{ position: "sticky", top: 0, left: 0, backgroundColor: "#fff", zIndex: 2 }}>
                      {(isHeaderHovered || selectedInterfaces.length > 0) && (
                        <Input
                          type="checkbox"
                          onChange={(e) => handleSelectAll(e.target.checked)}
                          checked={selectedInterfaces.length === filteredInterfaces.length && filteredInterfaces.length > 0}
                          indeterminate={selectedInterfaces.length > 0 && selectedInterfaces.length < filteredInterfaces.length}
                        />
                      )}
                    </th>
                    )}
                    <th style={{ position: "sticky", top: 0, left: "0px", backgroundColor: "#fff", zIndex: 2 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span>Interface</span>
                        <button
                          id="interface-filter-btn"
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: '2px',
                            cursor: 'pointer',
                            color: interfaceFilter ? '#0d6efd' : '#666'
                          }}
                          onClick={() => setIsFilterActive(!isFilterActive)}
                        >
                          <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
                        </button>
                        <UncontrolledPopover
                          placement="bottom"
                          target="interface-filter-btn"
                          isOpen={isFilterActive}
                          toggle={() => setIsFilterActive(false)}
                          trigger="legacy"
                        >
                          <PopoverBody>
                            <Input
                              type="text"
                              placeholder="Filter interface..."
                              value={interfaceFilter}
                              onChange={(e) => setInterfaceFilter(e.target.value)}
                              autoFocus
                            />
                          </PopoverBody>
                        </UncontrolledPopover>
                      </div>
                    </th>
                    {interfaceConfigHeaders.map((header, index) => (
                      <th style={{ position: "sticky", top: 0, backgroundColor: "#fff", zIndex: 1 }} key={index}>
                        {header.key}
                      </th>
                    ))}
                    <th style={{ position: "sticky", top: 0, backgroundColor: "#fff", zIndex: 1 }}>
                      <RiRefreshLine id="refreshBtn" className="cursor-pointer" onClick={fetchData} />
                      <UncontrolledTooltip placement="top" target="refreshBtn">
                        Refresh Data
                      </UncontrolledTooltip>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {isInterfaceLoading ? (
                    <tr>
                      <td colSpan={interfaceConfigHeaders.length + 3} className="text-center">
                        <Spinner color="primary" />
                      </td>
                    </tr>
                  ) : filteredInterfaces.length > 0 ? (
                    filteredInterfaces.map((iface, index) => (
                      <tr key={index}
                        onMouseEnter={() => setHoveredRow(iface.name)}
                        onMouseLeave={() => setHoveredRow(null)}>
                        {isAdmin && (
                        <td style={{ position: "sticky", left: 0, backgroundColor: "#fff", zIndex: 1 }}>
                          {(hoveredRow === iface.name || selectedInterfaces.length > 0) && (
                            <Input
                              type="checkbox"
                              checked={selectedInterfaces.includes(iface.name)}
                              onChange={(e) => handleSelectInterface(iface.name, e.target.checked)}
                            />
                          )}
                        </td>
                        )}
                        <td style={{ position: "sticky", backgroundColor: "#fff", zIndex: 1 }}>
                          {iface.name}
                        </td>
                        {interfaceConfigHeaders.map((header, colIndex) => (
                          <td key={colIndex}>
                            {selectedInterfaces.includes(iface.name) ? (
                              header.type === "select" ? (
                                <Input
                                  type="select"
                                  value={iface[header.key] || ''}
                                  onChange={(e) => handleInterfaceChange(iface.name, header.key, e.target.value)}
                                  disabled={isSaving}
                                >
                                  <option value="">{header.placeholder}</option>
                                  {header.options.map((option, i) => (
                                    <option key={i} value={option}>{option}</option>
                                  ))}
                                </Input>
                              ) : (
                                <Input
                                  type={header.type}
                                  value={iface[header.key] !== undefined ? iface[header.key] : ''}
                                  onChange={(e) => handleInterfaceChange(iface.name, header.key, e.target.value)}
                                  onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                  min={header.min}
                                  max={header.max}
                                  placeholder={header.placeholder}
                                  disabled={isSaving}
                                  invalid={!!formErrors[`${iface.name}/${header.key}`]}
                                />
                              )
                            ) : (
                              iface[header.key] !== undefined ? iface[header.key] : ''
                            )}
                            {formErrors[`${iface.name}/${header.key}`] && (
                              <FormFeedback>{formErrors[`${iface.name}/${header.key}`]}</FormFeedback>
                            )}
                          </td>
                        ))}
                        <td></td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8}>
                        <NoDataFound />
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </CardBody>
        </Card>
      </Col>
    </div>
  );
});

Sflowconfig.displayName = 'Sflowconfig';
export default Sflowconfig;