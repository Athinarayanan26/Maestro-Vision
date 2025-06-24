import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import Loader from "../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import {
  Table,
  UncontrolledTooltip,
  Input,
  Button,
  Spinner,
  FormFeedback,
} from "reactstrap";
import {
  GET_SNMP_INFORMS,
  CREATE_SNMP_INFORMS_DATA,
  DELETE_ONE_SNMP_INFORMS,
  DELETE_ALL_SNMP_INFORMS,
} from "../../../../helpers/url_helper";
import { buttonStyles, snmpInformsStyles } from "../CommonStyle";
import { useDeviceManagement } from "../../Context/DeviceManagementContext";
import NoDataFound from "../NoData";
// Add validation helper functions
const validateIPv4 = (ip) => {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (!ipv4Regex.test(ip)) return false;
  return ip.split(".").every((part) => {
    const num = parseInt(part);
    return num >= 0 && num <= 255;
  });
};

const SNMPInforms = forwardRef(({ showAddForm }, ref) => {
  const { id: deviceId } = useParams();
  const { isAdmin } = useDeviceManagement();
  const [loading, setLoading] = useState(true);
  const [informs, setInforms] = useState([]);
  const [originalInforms, setOriginalInforms] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [deleting, setDeleting] = useState({});
  const [deletingAll, setDeletingAll] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [newInform, setNewInform] = useState({
    informId: "",
    Address: "",
    Port: "",
    Version: "",
    Community: "",
    "User Name": "",
    "Auth Mode": "",
    Password: "",
    "Priv Auth Mode": "",
    "Priv Password": "",
  });

  // Add validation state
  const [validationErrors, setValidationErrors] = useState({});

  // Validation function
  const validateField = (name, value) => {
    switch (name) {
      case "Address": {
        if (!value) return "Address is required";
        if (!validateIPv4(value)) return "Invalid IPv4 address";
        return "";
      }
      case "Port": {
        if (!value) return "Port is required";
        const port = parseInt(value);
        if (isNaN(port) || port < 0 || port > 65535) {
          return "Port must be between 0 and 65535";
        }
        return "";
      }
      case "Version": {
        if (!value) return "Version is required";
        if (!["v1", "v2c", "v3"].includes(value)) {
          return "Version must be v1, v2c or v3";
        }
        return "";
      }
      case "Community": {
        if (newInform.Version === "v2c" && !value) {
          return "Community string is required for v2c";
        }
        return "";
      }
      case "User Name":
      case "Password":
      case "Auth Mode":
      case "Priv Auth Mode":
      case "Priv Password": {
        if (["v1", "v3"].includes(newInform.Version) && !value) {
          return `${name} is required for ${newInform.Version}`;
        }
        if (name === "Auth Mode" && value && !["SHA", "MD5"].includes(value)) {
          return "Auth Mode must be SHA or MD5";
        }
        if (
          name === "Priv Auth Mode" &&
          value &&
          !["DES", "AES"].includes(value)
        ) {
          return "Priv Auth Mode must be DES or AES";
        }
        return "";
      }
      default:
        return "";
    }
  };

  useEffect(() => {
    fetchInforms();
  }, [deviceId]);

  useEffect(() => {
    // Check for changes by comparing current informs with original informs
    const hasDataChanged =
      JSON.stringify(informs) !== JSON.stringify(originalInforms);
    setHasChanges(hasDataChanged);
  }, [informs, originalInforms]);

  const fetchInforms = async () => {
    try {
      setLoading(true);
      const response = await axios.post(GET_SNMP_INFORMS, { deviceId });
      if (response) {
        const informsArray = Object.entries(response.informs || {}).map(
          ([id, inform]) => ({
            id,
            ...inform,
          })
        );
        setInforms(informsArray);
        setOriginalInforms(informsArray); // Store original data for comparison
      } else {
        setInforms([]);
        setOriginalInforms([]);
      }
    } catch (error) {
      console.error("Error fetching informs:", error);
      setInforms([]);
      setOriginalInforms([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleting((prev) => ({ ...prev, [id]: true }));
    try {
      const response = await axios.delete(DELETE_ONE_SNMP_INFORMS, {
        data: {
          deviceId,
          id,
        },
      });

      if (response?.statusCode === 200) {
        toast.success("SNMP Inform deleted successfully");
        fetchInforms();
      } else {
        toast.error(response?.message || "Delete failed");
      }
    } catch (error) {
      toast.error("Failed to delete SNMP inform");
    } finally {
      setDeleting((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleDeleteAll = async () => {
    setDeletingAll(true);
    try {
      const response = await axios.delete(DELETE_ALL_SNMP_INFORMS, {
        data: {
          deviceId,
        },
      });

      if (response?.statusCode === 200) {
        toast.success("All SNMP Informs deleted successfully");
        fetchInforms();
      } else {
        toast.error(response?.message || "Delete all failed");
      }
    } catch (error) {
      toast.error("Failed to delete all SNMP informs");
    } finally {
      setDeletingAll(false);
    }
  };

  const handleInputChange = (e, field) => {
    const value = e.target.value;

    if (field === "Version") {
      const newFields = {
        ...newInform,
        [field]: value,
        ...(value === "v2c"
          ? {
              "User Name": "",
              "Auth Mode": "",
              Password: "",
              "Priv Auth Mode": "",
              "Priv Password": "",
            }
          : value === "v1" || value === "v3"
          ? {
              Community: "",
            }
          : {}),
      };
      setNewInform(newFields);
      setValidationErrors({});
    } else {
      setNewInform((prev) => ({ ...prev, [field]: value }));
      const error = validateField(field, value);
      setValidationErrors((prev) => ({
        ...prev,
        [field]: error,
      }));
    }
  };

  // Modified handleAddSave
  const handleAddSave = async () => {
    try {
      setSaveLoading(true); // Start loading

      // Validate all fields before submission
      const errors = {};
      Object.keys(newInform).forEach((key) => {
        const error = validateField(key, newInform[key]);
        if (error) errors[key] = error;
      });

      if (Object.keys(errors).length > 0) {
        setValidationErrors(errors);
        toast.error("Please fix validation errors");
        return;
      }

      const payload = {
        deviceId,
        isUpdate: false,
        informs: {
          [newInform.informId]: {
            Address: newInform.Address,
            Port: newInform.Port,
            Version: newInform.Version,
            ...(newInform.Version === "v2c"
              ? {
                  Community: newInform.Community,
                }
              : {
                  "User Name": newInform["User Name"],
                  "Auth Mode": newInform["Auth Mode"],
                  Password: newInform["Password"],
                  "Priv Auth Mode": newInform["Priv Auth Mode"],
                  "Priv Password": newInform["Priv Password"],
                }),
          },
        },
      };

      const response = await axios.post(CREATE_SNMP_INFORMS_DATA, payload);

      if (response?.statusCode === 200) {
        toast.success("SNMP Inform created successfully");
        fetchInforms();
        resetForm();
      } else {
        toast.error(response?.message || "Failed to create SNMP Inform");
      }
    } catch (error) {
      console.error("Error creating SNMP inform:", error);
      toast.error("Failed to create SNMP Inform");
    } finally {
      setSaveLoading(false); // Stop loading regardless of outcome
    }
  };

  // Add form reset function
  const resetForm = () => {
    setNewInform({
      informId: "",
      Address: "",
      Port: "",
      Version: "",
      Community: "",
      "User Name": "",
      "Auth Mode": "",
      Password: "",
      "Priv Auth Mode": "",
      "Priv Password": "",
    });
    setValidationErrors({});
  };

  const handleAddCancel = () => {
    setIsAdding(false);
    setNewInform({
      informId: "",
      Address: "",
      Port: "",
      Version: "",
      Community: "",
      "User Name": "",
      "Auth Mode": "",
      Password: "",
      "Priv Auth Mode": "",
      "Priv Password": "",
    });
  };

  // Modified isInformFormValid
  const isInformFormValid = () => {
    const requiredFields = ["informId", "Address", "Port", "Version"];
    const isRequiredFieldsFilled = requiredFields.every(
      (field) => newInform[field]?.toString().trim() !== ""
    );

    // Version-specific validation
    const isVersionSpecificValid =
      newInform.Version === "v2c"
        ? newInform.Community?.trim() !== ""
        : newInform.Version === "v1" || newInform.Version === "v3"
        ? newInform["User Name"]?.trim() !== "" &&
          newInform["Auth Mode"]?.trim() !== "" &&
          newInform["Password"]?.trim() !== "" &&
          newInform["Priv Auth Mode"]?.trim() !== "" &&
          newInform["Priv Password"]?.trim() !== ""
        : false;

    // Validate all fields
    const errors = {};
    Object.keys(newInform).forEach((key) => {
      if (
        newInform.Version === "v2c" &&
        ["User Name", "Priv Auth Mode", "Priv Password"].includes(key)
      ) {
        return; // Skip V1 fields when v2c is selected
      }
      if (
        newInform.Version === "v1" ||
        (newInform.Version === "v3" && key === "Community")
      ) {
        return; // Skip Community field when V1 is selected
      }
      const error = validateField(key, newInform[key]);
      if (error) errors[key] = error;
    });

    return (
      isRequiredFieldsFilled &&
      isVersionSpecificValid &&
      Object.keys(errors).length === 0
    );
  };

  useImperativeHandle(ref, () => ({
    handleAddClick: () => setIsAdding(true),
    handleAddCancel,
    handleAddSave,
    handleDeleteAll,
    fetchInforms,
  }));

  return (
    <div className="table-responsive">
      <Table className={snmpInformsStyles.table.alignMiddle} bordered>
        <thead>
          <tr>
            <th scope="col" style={snmpInformsStyles.header.cell}>
              ID {isAdding && <span className="text-danger">*</span>}
            </th>
            <th scope="col" style={snmpInformsStyles.header.cell}>
              Address {isAdding && <span className="text-danger">*</span>}
            </th>
            <th scope="col" style={snmpInformsStyles.header.cell}>
              Port (0-65535){" "}
              {isAdding && <span className="text-danger">*</span>}
            </th>
            <th scope="col" style={snmpInformsStyles.header.cell}>
              Version {isAdding && <span className="text-danger">*</span>}
            </th>
            <th scope="col" style={snmpInformsStyles.header.cell}>
              Community{" "}
              {isAdding && newInform.Version === "v2c" && (
                <span className="text-danger">*</span>
              )}
            </th>
            <th scope="col" style={snmpInformsStyles.header.cell}>
              User Name{" "}
              {isAdding && ["v1", "v3"].includes(newInform.Version) && (
                <span className="text-danger">*</span>
              )}
            </th>
            <th scope="col" style={snmpInformsStyles.header.cell}>
              Auth Mode{" "}
              {isAdding && ["v1", "v3"].includes(newInform.Version) && (
                <span className="text-danger">*</span>
              )}
            </th>
            <th scope="col" style={snmpInformsStyles.header.cell}>
              Password{" "}
              {isAdding && ["v1", "v3"].includes(newInform.Version) && (
                <span className="text-danger">*</span>
              )}
            </th>
            <th scope="col" style={snmpInformsStyles.header.cell}>
              Priv Auth Mode{" "}
              {isAdding && ["v1", "v3"].includes(newInform.Version) && (
                <span className="text-danger">*</span>
              )}
            </th>
            <th scope="col" style={snmpInformsStyles.header.cell}>
              Priv Password{" "}
              {isAdding && ["v1", "v3"].includes(newInform.Version) && (
                <span className="text-danger">*</span>
              )}
            </th>
            {isAdmin && (
              <th
                scope="col"
                style={{
                  ...snmpInformsStyles.header.actionCell,
                  display: "flex",
                  gap: "4px",
                }}
              >
                <div>
                  <Button
                    style={{
                      ...buttonStyles.iconButton,
                      ...snmpInformsStyles.deleteButton,
                    }}
                    id="deleteAllBtn"
                    onClick={handleDeleteAll}
                    disabled={deletingAll || informs.length === 0}
                  >
                    {deletingAll ? (
                      <Spinner size="sm" />
                    ) : (
                      <i className="ri-delete-bin-line" />
                    )}
                  </Button>
                  <UncontrolledTooltip target="deleteAllBtn">
                    Delete All
                  </UncontrolledTooltip>
                </div>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {isAdding && (
            <tr>
              <td>
                <Input
                  type="text"
                  value={newInform.informId}
                  onChange={(e) => handleInputChange(e, "informId")}
                  placeholder="ID"
                />
              </td>
              <td>
                <Input
                  type="text"
                  value={newInform.Address}
                  onChange={(e) => handleInputChange(e, "Address")}
                  placeholder="IPv4 Address"
                  invalid={!!validationErrors.Address}
                />
                <FormFeedback>{validationErrors.Address}</FormFeedback>
              </td>
              <td>
                <Input
                  type="number"
                  value={newInform.Port}
                  onChange={(e) => handleInputChange(e, "Port")}
                  placeholder="Port (0-65535)"
                  min={0}
                  max={65535}
                  invalid={!!validationErrors.Port}
                  onFocus={(e) =>
                    e.target.addEventListener(
                      "wheel",
                      function (e) {
                        e.preventDefault();
                      },
                      { passive: false }
                    )
                  }
                />
                <FormFeedback>{validationErrors.Port}</FormFeedback>
              </td>
              <td>
                <Input
                  type="select"
                  value={newInform.Version}
                  onChange={(e) => handleInputChange(e, "Version")}
                >
                  <option value="">Select Version</option>
                  <option value="v2c">v2c</option>
                  <option value="v1">v1</option>
                  <option value="v3">v3</option>
                </Input>
              </td>
              <td>
                <Input
                  type="text"
                  value={newInform.Community}
                  onChange={(e) => handleInputChange(e, "Community")}
                  placeholder="Community"
                  disabled={newInform.Version !== "v2c"}
                />
              </td>
              <td>
                <Input
                  type="text"
                  value={newInform["User Name"]}
                  onChange={(e) => handleInputChange(e, "User Name")}
                  placeholder="User Name"
                  disabled={
                    newInform.Version !== "v1" && newInform.Version !== "v3"
                  }
                  autoComplete="new-username"
                  autoFill="off"
                  data-form-type="other"
                />
              </td>
              <td>
                <Input
                  type="select"
                  value={newInform["Auth Mode"]}
                  onChange={(e) => handleInputChange(e, "Auth Mode")}
                  disabled={
                    newInform.Version !== "v1" && newInform.Version !== "v3"
                  }
                >
                  <option value="">Select Auth Mode</option>
                  <option value="SHA">SHA</option>
                  <option value="MD5">MD5</option>
                </Input>
              </td>
              <td>
                <Input
                  type="password"
                  value={newInform["Password"]}
                  onChange={(e) => handleInputChange(e, "Password")}
                  placeholder="Password"
                  disabled={
                    newInform.Version !== "v1" && newInform.Version !== "v3"
                  }
                  autoComplete="new-password"
                  autoFill="off"
                  data-form-type="other"
                />
              </td>
              <td>
                <Input
                  type="select"
                  value={newInform["Priv Auth Mode"]}
                  onChange={(e) => handleInputChange(e, "Priv Auth Mode")}
                  disabled={
                    newInform.Version !== "v1" && newInform.Version !== "v3"
                  }
                >
                  <option value="">Select Auth Mode</option>
                  <option value="DES">DES</option>
                  <option value="AES">AES</option>
                </Input>
              </td>
              <td>
                <Input
                  type="password"
                  value={newInform["Priv Password"]}
                  onChange={(e) => handleInputChange(e, "Priv Password")}
                  placeholder="Priv Password"
                  disabled={
                    newInform.Version !== "v1" && newInform.Version !== "v3"
                  }
                  autoComplete="new-password"
                  autoFill="off"
                  data-form-type="other"
                />
              </td>
              {isAdmin && (
                <td
                  style={{
                    ...snmpInformsStyles.cell.sticky,
                    display: "flex",
                    gap: "4px",
                  }}
                >
                  <div>
                    <Button
                      style={{
                        ...buttonStyles.iconButton,
                        ...buttonStyles.saveButton,
                      }}
                      onClick={handleAddSave}
                      disabled={saveLoading || !isInformFormValid()}
                      id="saveBtn"
                    >
                      {saveLoading ? (
                        <Spinner size="sm" />
                      ) : (
                        <i className="ri-save-line" />
                      )}
                    </Button>
                    <UncontrolledTooltip target="saveBtn">
                      Save SNMP Inform
                    </UncontrolledTooltip>
                  </div>
                </td>
              )}
            </tr>
          )}
          {loading ? (
            <tr>
              <td colSpan="9" className="text-center">
                <Loader />
              </td>
            </tr>
          ) : informs.length === 0 ? (
            <tr>
              <td colSpan="11" className="text-center">
                <NoDataFound />
              </td>
            </tr>
          ) : (
            informs.map((inform, index) => (
              <tr key={index}>
                <td>{inform.id}</td>
                <td>{inform.Address}</td>
                <td>{inform.Port}</td>
                <td>{inform.Version}</td>
                <td>{inform.Community}</td>
                <td>{inform["User Name"]}</td>
                <td>{inform["Auth Mode"]}</td>
                <td>{inform["Password"]}</td>
                <td>{inform["Priv Auth Mode"]}</td>
                <td>{inform["Priv Password"]}</td>
                {isAdmin && (
                  <td style={snmpInformsStyles.cell.sticky}>
                    <Button
                      style={{
                        ...buttonStyles.iconButton,
                        ...snmpInformsStyles.deleteButton,
                      }}
                      onClick={() => handleDelete(inform.id)}
                      disabled={deleting[inform.id]}
                      id={`delete-${inform.id}`}
                    >
                      {deleting[inform.id] ? (
                        <Spinner size="sm" />
                      ) : (
                        <i className="ri-delete-bin-line" />
                      )}
                    </Button>
                    <UncontrolledTooltip target={`delete-${inform.id}`}>
                      Delete SNMP Inform
                    </UncontrolledTooltip>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
});

SNMPInforms.displayName = "SNMPInforms";
export default SNMPInforms;
