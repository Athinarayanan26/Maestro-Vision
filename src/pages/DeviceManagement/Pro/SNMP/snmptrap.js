import React, { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Table,
  UncontrolledTooltip,
  Input,
  Button,
  Spinner,
  FormFeedback
} from "reactstrap";
import { GET_SNMP_TRAPS, CREATE_SNMP_TRAPS_DATA, DELETE_ONE_SNMP_TRAP, DELETE_ALL_SNMP_TRAPS } from "../../../../helpers/url_helper";
import { buttonStyles, tableStyles } from "../CommonStyle";
import { iconStyles, snmpInformsStyles } from "../CommonStyle";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';
import NoDataFound from "../NoData";

// Reusable Input Component
const SNMPTrapInput = ({ type, value, onChange, placeholder, field, min, max, pattern, disabled }) => {
  if (type === "select") {
    let options = [];
    if (field === "Version") {
      options = [
        { value: "v1", label: "v1" },
        { value: "v2c", label: "v2c" },
        { value: "V1", label: "V1" }
      ];
    } else if (field === "Auth Mode") {
      options = [
        { value: "MD5", label: "MD5" },
        { value: "SHA", label: "SHA" }
      ];
    } else if (field === "Priv Auth Mode") {
      options = [
        { value: "DES", label: "DES" },
        { value: "AES", label: "AES" }
      ];
    }

    return (
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e, field)}
        disabled={disabled}
      >
        <option value="">Select {field}</option>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </Input>
    );
  }

  return (
    <>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e, field)}
        placeholder={placeholder}
        onFocus={type === "number" ? (e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false }) : undefined}
        min={min}
        max={max}
        pattern={pattern}
        disabled={disabled}
      />
      {field === "Port" && <FormFeedback>Port must be between 0 and 65535</FormFeedback>}
      {field === "Address" && <FormFeedback>Must be a valid IPv4 address</FormFeedback>}
      {field === "Engine ID" && <FormFeedback>Must start with 0x and be at least 10 bits</FormFeedback>}
    </>
  );
};

const SNMPTrap = forwardRef(({ showAddForm }, ref) => {
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(true);
  const [traps, setTraps] = useState([]);
  const { isAdmin } = useDeviceManagement();
  const [columns] = useState([
    "Trap ID", "Address", "Port", "Version", "Community", "Engine ID",
    "User Name", "Auth Mode", "Password", "Priv Auth Mode", "Priv Password"
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState({});
  const [deletingAll, setDeletingAll] = useState(false);
  const [newTrap, setNewTrap] = useState({
    "Trap ID": "",
    Address: "",
    Port: "",
    Version: "",
    Community: "",
    "Engine ID": "",
    "User Name": "",
    "Auth Mode": "",
    Password: "",
    "Priv Auth Mode": "",
    "Priv Password": ""
  });

  const handleAddCancel = () => {
    setIsAdding(false);
    setNewTrap({
      "Trap ID": "",
      Address: "",
      Port: "",
      Version: "",
      Community: "",
      "Engine ID": "",
      "User Name": "",
      "Auth Mode": "",
      Password: "",
      "Priv Auth Mode": "",
      "Priv Password": ""
    });
  };

  useImperativeHandle(ref, () => ({
    handleAddClick: () => setIsAdding(true),
    handleAddCancel,
    handleAddTrap,
    handleDeleteAll,
    fetchTraps
  }));

  const fetchTraps = async () => {
    try {
      setLoading(true);
      const response = await axios.post(GET_SNMP_TRAPS, { deviceId });
      if (response) {
        const trapsArray = Object.entries(response).map(([id, trap]) => ({
          id,
          "Trap ID": id,
          ...trap
        }));
        setTraps(trapsArray);
      } else {
        setTraps([]);
      }
    } catch (error) {
      console.error("Error fetching traps:", error);
      setTraps([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTraps();
  }, [deviceId]);

  const handleInputChange = (e, field) => {
    let value = e.target.value;

    // Validation rules
    if (field === "Port") {
      value = Math.min(Math.max(parseInt(value) || 0, 0), 65535).toString(); // Convert to string
    }
    if (field === "Engine ID" && !value.startsWith("0x")) {
      value = "0x" + value;
    }

    setNewTrap(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddTrap = async () => {
    setSaving(true);
    try {
      // Filter out disabled fields based on version and remove Trap ID from nested object
      const { "Trap ID": trapId, ...trapData } = newTrap;
      const filteredTrap = Object.fromEntries(
        Object.entries(trapData).filter(([field]) => !isFieldDisabled(field))
      );

      // Ensure Port is sent as string
      const payload = {
        deviceId,
        isUpdate: false,
        traps: {
          [trapId]: {
            ...filteredTrap,
            Port: filteredTrap.Port.toString() // Ensure Port is string
          }
        }
      };

      const response = await axios.post(CREATE_SNMP_TRAPS_DATA, payload);
      if (response?.statusCode === 200) {
        toast.success("SNMP Trap added successfully", {
          toastId: "add-success",
          pauseOnFocusLoss: false
        });
        setIsAdding(false);
        handleAddCancel();
        fetchTraps();
      } else {
        toast.error(response?.message || "Failed to add SNMP Trap", {
          toastId: "add-error",
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to add SNMP Trap", {
        toastId: "add-error",
        pauseOnFocusLoss: false
      });
    }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    setDeleting(prev => ({ ...prev, [id]: true }));
    try {
      const response = await axios.post(DELETE_ONE_SNMP_TRAP, {
        deviceId,
        id: id.toString()
      });
      if (response?.statusCode === 200) {
        toast.success("SNMP Trap deleted successfully", {
          toastId: "delete-success",
          pauseOnFocusLoss: false
        });
        fetchTraps();
      } else {
        toast.error(response?.message || "Failed to delete SNMP Trap", {
          toastId: "delete-error",
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to delete SNMP Trap", {
        toastId: "delete-error",
        pauseOnFocusLoss: false
      });
    }
    setDeleting(prev => ({ ...prev, [id]: false }));
  };

  const handleDeleteAll = async () => {
    setDeletingAll(true);
    try {
      const response = await axios.post(DELETE_ALL_SNMP_TRAPS, { deviceId });
      if (response?.statusCode === 200) {
        toast.success("All SNMP Traps deleted successfully", {
          toastId: "delete-all-success",
          pauseOnFocusLoss: false
        });
        fetchTraps();
      } else {
        toast.error(response?.message || "Failed to delete all SNMP Traps", {
          toastId: "delete-all-error",
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to delete all SNMP Traps", {
        toastId: "delete-all-error",
        pauseOnFocusLoss: false
      });
    }
    setDeletingAll(false);
  };

  const isFieldDisabled = (field) => {
    const version = newTrap.Version;
    
    if (version === "v2c") {
      return ["Engine ID", "User Name", "Auth Mode", "Password", "Priv Auth Mode", "Priv Password"].includes(field);
    }
    
    if (version === "v1" || version === "V1") {
      return field === "Community";
    }
    
    return false;
  };

  const shouldShowAsterisk = (column) => {
    // Don't show asterisk if field is disabled based on version
    if (isFieldDisabled(column)) {
      return false;
    }

    // Show asterisk for required fields based on version
    const version = newTrap.Version;
    const commonRequired = ["Trap ID", "Address", "Port", "Version"];
    
    if (version === "v2c") {
      return [...commonRequired, "Community"].includes(column);
    }
    
    if (version === "v1" || version === "V1") {
      return [...commonRequired, "Engine ID", "User Name", "Auth Mode", 
        "Password", "Priv Auth Mode", "Priv Password"].includes(column);
    }

    return commonRequired.includes(column);
  };

  const isTrapFormValid = () => {
    const version = newTrap.Version;
    
    // Basic validation
    const basicFields = ["Trap ID", "Address", "Port", "Version"];
    const basicValid = basicFields.every(field => {
      const isValid = newTrap[field] !== "" && newTrap[field] !== undefined;
      console.log(`Basic field ${field}:`, isValid, newTrap[field]);
      return isValid;
    });
  
    // IP validation
    const ipValid = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(newTrap.Address);
    console.log('IP Valid:', ipValid);
  
    // Port validation
    const portValid = newTrap.Port >= 0 && newTrap.Port <= 65535;
    console.log('Port Valid:', portValid);
  
    let versionSpecificValid = false;
  
    if (version === "v2c") {
      versionSpecificValid = !!newTrap.Community;
      console.log('v2c Community Valid:', versionSpecificValid);
    } 
    else if (version === "v1" || version === "V1") {
      const requiredFields = ["Engine ID", "User Name", "Auth Mode", "Password"];
      
      versionSpecificValid = requiredFields
        .filter(field => !isFieldDisabled(field))
        .every(field => {
          const isValid = newTrap[field] !== "" && newTrap[field] !== undefined;
          console.log(`v1 field ${field}:`, isValid, newTrap[field]);
          return isValid;
        });
    }
  
    const isFormValid = basicValid && ipValid && portValid && versionSpecificValid;
    console.log('Final Form Valid:', isFormValid, {
      basicValid,
      ipValid,
      portValid,
      versionSpecificValid,
      version,
      newTrap
    });
  
    return isFormValid;
  };

  return (
    <div className="table-responsive">
      <Table bordered>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index}>
                {column}
                {isAdding && shouldShowAsterisk(column) && (
                  <span className="text-danger">*</span>
                )}
              </th>
            ))}
            {isAdmin && (
            <th style={{ width: "150px", position: 'sticky', right: 0, background: 'white' }}>
              Actions
            </th>
            )}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length + 1} className="text-center">
                <Spinner />
              </td>
            </tr>
          ) : (
            <>
              {isAdding && (
                <tr>
                  {columns.map((column, index) => (
                    <td key={index}>
                      <SNMPTrapInput
                        type={
                          column === "Trap ID" || column === "Port" ? "number" :
                            column === "Version" || column === "Auth Mode" || column === "Priv Auth Mode" ? "select" :
                              column.includes("Password") ? "password" : "text"
                        }
                        value={newTrap[column] || ""}
                        onChange={handleInputChange}
                        placeholder={`Enter ${column}`}
                        field={column}
                        min={column === "Port" ? 0 : undefined}
                        max={column === "Port" ? 65535 : undefined}
                        pattern={column === "Address" ? "^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$" : undefined}
                        disabled={isFieldDisabled(column)}
                      />
                    </td>
                  ))}
                  {isAdmin && (
                  <td style={tableStyles.stickyLeftCell}>
                   
                    <div style={{ display: 'flex', gap: '8px' }}>

                      <Button
                        style={{
                          ...buttonStyles.iconButton,
                          ...buttonStyles.saveButton
                        }}
                        onClick={handleAddTrap}
                        disabled={saving || !isTrapFormValid()}
                        id="saveBtn"
                      >
                        {saving ? (
                          <Spinner size="sm" style={iconStyles.spinner} />
                        ) : (
                          <i className="ri-save-line" style={iconStyles.base} />
                        )}
                      </Button>
                      <UncontrolledTooltip target="saveBtn">
                        Save Trap
                      </UncontrolledTooltip>
                      </div>
                    
                  </td>
                  )}
                </tr>
              )}
              {traps.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1} className="text-center">
                   <NoDataFound />
                  </td>
                </tr>
              ) : (
                traps.map((trap, index) => (
                  <tr key={index}>
                    {columns.map((column, colIndex) => (
                      <td key={colIndex}>{trap[column]}</td>
                    ))}
                    {isAdmin && (
                    <td style={tableStyles.stickyLeftCell}>
                     
                        <div>
                          <Button
                            style={{
                          ...buttonStyles.iconButton,
                          ...snmpInformsStyles.deleteButton
                        }}
                        onClick={() => handleDelete(trap.id)}
                        disabled={deleting[trap.id]}
                        id={`deleteBtn-${index}`}
                      >
                        {deleting[trap.id] ? (
                          <Spinner size="sm" style={iconStyles.spinner} />
                        ) : (
                          <i className="ri-delete-bin-line" style={iconStyles.base} />
                        )}
                      </Button>
                      <UncontrolledTooltip target={`deleteBtn-${index}`}>
                        Delete Trap
                        </UncontrolledTooltip>
                      </div>
                        
                    </td>
                    )}
                  </tr>
                ))
              )}
            </>
          )}
        </tbody>
      </Table>
    </div>
  );
});

SNMPTrap.displayName = 'SNMPTrap';
export default SNMPTrap;