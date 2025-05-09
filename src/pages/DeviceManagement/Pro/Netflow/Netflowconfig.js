import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { UPDATE_NETFLOW_CONFIG_DATA, PRO_GET_NETFLOW_CONFIG_URL } from "../../../../helpers/url_helper";
import { toast } from "react-toastify";
import axios from "axios";
import {
  Col,
  Row,
  FormGroup,
  Label,
  Input,
  FormFeedback
} from "reactstrap";
import { GET_INGRESS_GROUP_STATUS } from "../../../../helpers/url_helper";


const Netflowconfig = forwardRef(function Netflowconfig({ onConfigChange, isReloading }, ref) {
  const { id: deviceId } = useParams();
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({});
  const [modifiedFields, setModifiedFields] = useState({});
  const [validationErrors, setValidationErrors] = useState({});
  const [interfaceOptions, setInterfaceOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [netflowConfig, setNetflowConfig] = useState({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const validations = {
    "Version": { type: "int", range: "5-9" },
    "Netflow Enable": { type: "int", default: "0" },
    "Netflow Packet Enable": { type: "int", default: "0" },
    // "Ingress Interface": { type: "string", default: "X1" },
    "Netflow Sample Mode": { type: "string", default: "None" },
    "Netflow Sample Rate Interval": { type: "int", range: "0-16000", default: "0" },
    "Repot Data Cnt": { type: "int", default: "16384" },
    "Repot Data Minutes": { type: "int", default: "1" },
    "Source Ip": { type: "array" },
    "Destination Ip List": { type: "array", maxLength: 10 },
    "Source Port": { type: "int" },
    "Destination Port": { type: "int" },
    "Source Mac": { type: "array" },
    "Mode": { type: "int" },
    "Destination Mac List": { type: "array", maxLength: 10 },
    "Netflow Data Timeout": { type: "int" },
    "Netflow Delay Timeout": { type: "int" },
    "Netflow Template Timeout": { type: "int" },
    "Netflow Packet Flow Number": { type: "int" },
    "Output Interval": { type: "int" }
  };

  const fetchInterfaceData = async () => {
    try {
      const response = await axios.post(GET_INGRESS_GROUP_STATUS, { deviceId : deviceId });
      if (response) {
        // Sort the interface names numerically
        const sortedInterfaces = Object.keys(response).sort((a, b) => {
          const numA = parseInt(a.replace('IG', ''));
          const numB = parseInt(b.replace('IG', ''));
          return numA - numB;
        });
        setInterfaceOptions(sortedInterfaces);
      }
    } catch (error) {
      console.error('Error fetching interface data:', error);
    }
  };
  // Add useEffect to fetch interface data
  useEffect(() => {
    fetchInterfaceData();
  }, []);


  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (netflowConfig) {
      const initialData = {
        Version: netflowConfig.Version ?? "",
        "Netflow Enable": netflowConfig["Netflow Enable"] ?? "",
        "Netflow Packet Enable": netflowConfig["Netflow Packet Enable"] ?? "",
        // "Ingress Interface": netflowConfig["Ingress Interface"] ?? "",
        Mode: netflowConfig.Mode ?? "",
        "Netflow Data Timeout": netflowConfig["Netflow Data Timeout"] ?? "",
        "Netflow Delay Timeout": netflowConfig["Netflow Delay Timeout"] ?? "",
        "Netflow Template Timeout": netflowConfig["Netflow Template Timeout"] ?? "",
        "Netflow Sample Mode": netflowConfig["Netflow Sample Mode"] ?? "",
        "Netflow Sample Rate Interval": netflowConfig["Netflow Sample Rate Interval"] ?? "",
        "Repot Data Cnt": netflowConfig["Repot Data Cnt"] ?? "",
        "Repot Data Minutes": netflowConfig["Repot Data Minutes"] ?? "",
        "Source Ip": Array.isArray(netflowConfig["Source Ip"]) ? netflowConfig["Source Ip"].join(",") : "",
        "Source Mac": Array.isArray(netflowConfig["Source Mac"]) ? netflowConfig["Source Mac"].join(",") : "",
        "Source Port": netflowConfig["Source Port"] ?? "",
        "Destination Ip List": Array.isArray(netflowConfig["Destination Ip List"]) ? netflowConfig["Destination Ip List"].join(",") : "",
        "Destination Mac List": Array.isArray(netflowConfig["Destination Mac List"]) ? netflowConfig["Destination Mac List"].join(",") : "",
        "Destination Port": netflowConfig["Destination Port"] ?? "",
        "Netflow Packet Flow Number": netflowConfig["Netflow Packet Flow Number"] ?? "",
        "Output Interval": netflowConfig["Output Interval"] ?? ""
      };
      setFormData(initialData);
      setModifiedFields({});
    }
  }, [netflowConfig]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(PRO_GET_NETFLOW_CONFIG_URL, { deviceId: deviceId });
      if (response) {
        setNetflowConfig(response);
      } else {
        toast.error("Failed to fetch netflow configuration", {
          toastId: "fetch-error",
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      console.error('Error fetching netflow config:', error);
      toast.error(error?.message || "Failed to fetch netflow configuration", {
        toastId: "fetch-error",
        pauseOnFocusLoss: false
      });
    } finally {
      setIsLoading(false);
    }
  };

  const validateField = (field, value) => {
    const validation = validations[field];
    if (!validation) return true;

    if (validation.type === "int" && validation.range) {
      const [min, max] = validation.range.split("-").map(Number);
      const numValue = parseInt(value);
      if (isNaN(numValue) || numValue < min || numValue > max) {
        return `Value must be between ${min} and ${max}`;
      }
    }

    if (validation.type === "array" && validation.maxLength) {
      const arrayValue = value.split(",");
      if (arrayValue.length > validation.maxLength) {
        return `Maximum ${validation.maxLength} items allowed`;
      }
    }

    return null;
  };

  const handleInputChange = (field, value) => {
    const validation = validations[field];
    if (validation?.range || validation?.maxLength) {
      const error = validateField(field, value);
      setValidationErrors(prev => ({
        ...prev,
        [field]: error
      }));
    }

    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Only update modifiedFields if the value is different from original
    const originalValue = netflowConfig[field];
    let processedValue = value;

    if (["Source Ip", "Source Mac", "Destination Ip List", "Destination Mac List"].includes(field)) {
      processedValue = value ? value.split(",").map(item => item.trim()) : [];
      // Compare arrays
      const originalArray = Array.isArray(originalValue) ? originalValue : [];
      if (JSON.stringify(processedValue) === JSON.stringify(originalArray)) {
        const newModifiedFields = { ...modifiedFields };
        delete newModifiedFields[field];
        setModifiedFields(newModifiedFields);
        return;
      }
    } else if (["Version", "Netflow Enable", "Netflow Packet Enable", "Mode",
      "Netflow Data Timeout", "Netflow Delay Timeout", "Netflow Template Timeout",
      "Netflow Sample Rate Interval", "Repot Data Cnt", "Repot Data Minutes",
      "Source Port", "Destination Port", "Netflow Packet Flow Number", "Output Interval"].includes(field)) {
      processedValue = value ? parseInt(value) : 0;
      if (processedValue === originalValue) {
        const newModifiedFields = { ...modifiedFields };
        delete newModifiedFields[field];
        setModifiedFields(newModifiedFields);
        return;
      }
    } else {
      if (value === originalValue) {
        const newModifiedFields = { ...modifiedFields };
        delete newModifiedFields[field];
        setModifiedFields(newModifiedFields);
        return;
      }
    }

    setModifiedFields(prev => ({
      ...prev,
      [field]: processedValue
    }));
  };
  useImperativeHandle(ref, () => ({
    handleSave: async () => {
      if (Object.keys(modifiedFields).length === 0) {
        toast.info("No changes to save", {
          toastId: "no-changes", 
          pauseOnFocusLoss: false
        });
        return;
      }

      setIsSaving(true);
      try {
        const payload = {
          deviceId,
          isUpdate: true
        };

        // Only include non-empty fields in payload
        Object.entries(modifiedFields).forEach(([key, value]) => {
          if (value !== "" && value !== null && value !== undefined) {
            switch(key) {
              case "Netflow Packet Flow Number":
              case "Output Interval":
              case "Version":
              case "Netflow Enable":
              case "Netflow Packet Enable": 
              case "Mode":
              case "Netflow Data Timeout":
              case "Netflow Delay Timeout":
              case "Netflow Template Timeout":
              case "Netflow Sample Rate Interval":
              case "Repot Data Cnt":
              case "Repot Data Minutes":
              case "Source Port":
              case "Destination Port": {
                const parsedValue = parseInt(value);
                if (!isNaN(parsedValue)) {
                  payload[key] = parsedValue;
                }
                break;
              }
              case "Source Ip":
              case "Source Mac":
              case "Destination Ip List":
              case "Destination Mac List": {
                const arrayValue = Array.isArray(value) ? value : 
                                 value ? value.split(",").map(item => item.trim()) : [];
                if (arrayValue.length > 0) {
                  payload[key] = arrayValue;
                }
                break;
              }
              default:
                payload[key] = value;
                break;
            }
          }
        });

        const response = await axios.post(UPDATE_NETFLOW_CONFIG_DATA, payload);

        if (response?.statusCode === 200) {
          toast.success(response?.message || "Netflow Configuration saved successfully", {
            toastId: "save-success",
            pauseOnFocusLoss: false
          });
         fetchData();
          setModifiedFields({});
        } else {
          toast.error(response?.message || "Failed to save Netflow configuration", {
            toastId: "save-error",
            pauseOnFocusLoss: false
          });
          fetchData();
        }
      } catch (error) {
        toast.error(error?.message || "Failed to save Netflow configuration", {
          toastId: "save-error",
          pauseOnFocusLoss: false
        });
        fetchData();
      } finally {
        setIsSaving(false);
      }
    },
  }));

  useEffect(() => {
    onConfigChange(Object.keys(modifiedFields).length > 0);
  }, [modifiedFields, onConfigChange]);

  if (isLoading || isReloading || !netflowConfig) return <Loader />;


  return (
    <div className="px-2 py-3">
      <Row className="g-3 mb-3">
        {Object.entries(formData)
          .filter(([key]) => !["Source Mac", "Destination Mac List", "Destination Ip List", "Source Ip"].includes(key))
          .map(([key, value]) => {
            const displayKey = key.replace("Netflow ", "");
            const validation = validations[key];
            
            // Define sizes for different field types
            const isSmallField = ["Version", "Netflow Enable", "Netflow Packet Enable", "Mode", 
                               "Netflow Sample Mode", "Source Port", "Destination Port", 
                               "Netflow Packet Flow Number", "Output Interval"].includes(key);
            
            return (
              <Col
                xs={6}  // Base size for mobile
                sm={isSmallField ? 4 : 6}
                md={isSmallField ? 3 : 4}
                lg={isSmallField ? 2 : 3}
                xl={isSmallField ? 2 : 3}
                key={key}>
                <FormGroup>
                  <Label for={key}    
                  style={{ 
                    height: '30px',  
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '8px',
                    fontWeight: '500'
                  }}>
                    {displayKey}
                    {validation?.range && ` (${validation.range})`}
                  </Label>
                  {
                  key === "Ingress Interface" ?(
                     <Input
                      id={key}
                      type="select"
                      value={value}
                      onChange={(e) => handleInputChange(key, e.target.value)}
                      className="form-select-sm"
                    >
                      <option value="">Select Interface</option>
                      {interfaceOptions.map(option => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </Input>
                  
                  ) : key === "Netflow Enable" || key === "Netflow Packet Enable" || key === "Mode" ? (
                    <div className="form-check form-switch">
                      <Input
                        id={key}
                        type="switch"
                        className="form-check-input"
                        checked={parseInt(value) === 1}
                        onChange={(e) => handleInputChange(key, e.target.checked ? "1" : "0")}
                      />
                    </div>
                  ) : key === "Netflow Sample Mode" ? (
                    <Input
                      id={key}
                      type="select"
                      value={value}
                      onChange={(e) => handleInputChange(key, e.target.value)}
                      className="form-select-sm"
                    >
                      <option value="None">None</option>
                      <option value="Random">Random</option>
                      <option value="Deterministic">Deterministic</option>
                    </Input>
                  ) : (
                    <>
                      <Input
                        id={key}
                        type={["Version", "Mode", "Netflow Data Timeout", "Netflow Delay Timeout",
                          "Netflow Template Timeout", "Netflow Sample Rate Interval",
                          "Repot Data Cnt", "Repot Data Minutes",
                          "Source Port", "Destination Port", "Netflow Packet Flow Number", "Output Interval"].includes(key) ? "number" : "text"}
                        value={value}
                        className="form-control-sm"
                        onChange={(e) => handleInputChange(key, e.target.value)}
                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        placeholder={validation?.default ? `Default: ${validation.default}` : ""}
                        invalid={!!validationErrors[key]}
                      />
                      {validationErrors[key] && validation?.range && (
                        <FormFeedback>{validationErrors[key]}</FormFeedback>
                      )}
                    </>
                  )}
                </FormGroup>
              </Col>
            );
          })}
      </Row>
      <Row className="g-3">
        {Object.entries(formData)
          .filter(([key]) => ["Source Mac", "Destination Mac List", "Destination Ip List", "Source Ip"].includes(key))
          .map(([key, value]) => {
            const displayKey = key.replace("Netflow ", "");
            const validation = validations[key];
            return (
              <Col xs={12} sm={6} md={6} lg={3} xl={3} key={key}>
                <FormGroup>
                  <Label for={key}
                    style={{
                      marginBottom: '8px',
                      fontWeight: '500'
                    }}>
                    {displayKey}
                    {validation?.maxLength && ` (max ${validation.maxLength})`}
                  </Label>
                  <Input
                    id={key}
                    type="textarea"
                    rows={3}
                    value={value}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    invalid={!!validationErrors[key]}
                  />
                  {validationErrors[key] && validation?.maxLength && (
                    <FormFeedback>{validationErrors[key]}</FormFeedback>
                  )}
                </FormGroup>
              </Col>
            );
          })}
      </Row>
    </div>
  );
});

export default Netflowconfig;