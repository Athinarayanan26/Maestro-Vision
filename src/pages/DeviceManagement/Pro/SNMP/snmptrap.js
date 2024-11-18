import React, { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Card,
  CardBody,
  CardHeader,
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

// Reusable Input Component
const SNMPTrapInput = ({ type, value, onChange, placeholder, field }) => {
  if (type === "select") {
    return (
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e, field)}
      >
        <option value="">Select Version</option>
        <option value="v2c">v2c</option>
        <option value="V1">V1</option>
      </Input>
    );
  }

  return (
    <Input
      type={type}
      value={value}
      onChange={(e) => onChange(e, field)}
      placeholder={placeholder}
      onFocus={type === "number" ? (e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false }) : undefined}
    />
  );
};

const SNMPTrap = forwardRef(({ showAddForm }, ref) => {
  document.title = "PM-NMS | SNMP Trap";
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(true);
  const [traps, setTraps] = useState([]);
  const [columns, setColumns] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState({});
  const [deletingAll, setDeletingAll] = useState(false);
  const [newTrap, setNewTrap] = useState({});

  const handleAddCancel = () => {
    setIsAdding(false);
    setNewTrap(columns.reduce((acc, key) => ({ ...acc, [key]: "" }), {}));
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
          ...trap
        }));
        
        if (trapsArray.length > 0) {
          const columnKeys = Object.keys(trapsArray[0]).filter(key => key !== 'id');
          setColumns(columnKeys);
          setNewTrap(columnKeys.reduce((acc, key) => ({ ...acc, [key]: "" }), {}));
        }
        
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
    setNewTrap(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const handleAddTrap = async () => {
    setSaving(true);
    try {
      const payload = {
        deviceId,
        isUpdate: false,
        traps: {
          [Date.now()]: {
            ...newTrap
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
        setNewTrap(columns.reduce((acc, key) => ({ ...acc, [key]: "" }), {}));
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

  const isTrapFormValid = () => {
    return Object.values(newTrap).some(value => value !== "") && 
           Object.values(newTrap).every(value => value !== "");
  };

  return (
        <div className="table-responsive">
          <Table className="table-hover table-centered align-middle table-nowrap mb-0">
            <thead>
              <tr>
                {columns.map((column, index) => (
                  <th key={index}>{column}</th>
                ))}
                <th style={{ width: "150px", position: 'sticky', right: 0, background: 'white' }}>Actions</th>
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
                            type={column === "Port" ? "number" : column === "Version" ? "select" : column.includes("Password") ? "password" : "text"}
                            value={newTrap[column] || ""}
                            onChange={handleInputChange}
                            placeholder={`Enter ${column}`}
                            field={column}
                          />
                        </td>
                      ))}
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

                          <Button
                            style={{
                              ...buttonStyles.iconButton,
                              ...snmpInformsStyles.deleteButton
                            }}
                            onClick={() => setIsAdding(false)}
                            disabled={saving}
                            id="cancelBtn"
                          >
                            <i className="ri-close-line" style={iconStyles.base} />
                          </Button>
                          <UncontrolledTooltip target="cancelBtn">
                            Cancel
                          </UncontrolledTooltip>
                        </div>
                      </td>
                    </tr>
                  )}
                  {traps.length === 0 ? (
                    <tr>
                      <td colSpan={columns.length + 1} className="text-center">
                        No traps found
                      </td>
                    </tr>
                  ) : (
                    traps.map((trap, index) => (
                      <tr key={index}>
                        {columns.map((column, colIndex) => (
                          <td key={colIndex}>{trap[column]}</td>
                        ))}
                        <td style={tableStyles.stickyLeftCell}>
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
                        </td>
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