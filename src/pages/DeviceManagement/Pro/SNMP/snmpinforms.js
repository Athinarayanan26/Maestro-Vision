import React, { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import { useDispatch} from "react-redux";
import { toast } from "react-toastify";
import axios from "axios";
import {
  Table,
  UncontrolledTooltip,
  Input,
  Button,
  Spinner,
  FormFeedback
} from "reactstrap";
import { GET_SNMP_INFORMS, CREATE_SNMP_INFORMS_DATA, DELETE_ONE_SNMP_INFORMS, DELETE_ALL_SNMP_INFORMS } from "../../../../helpers/url_helper";
import { buttonStyles, snmpInformsStyles } from "../CommonStyle";

const SNMPInforms = forwardRef(({ showAddForm }, ref) => {
  document.title = "PM-NMS | SNMP Informs";
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(true);
  const [informs, setInforms] = useState([]);
  const [editingRow, setEditingRow] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState({});
  const [deletingAll, setDeletingAll] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [newInform, setNewInform] = useState({
    informId: "",
    Address: "",
    Community: "",
    Port: "",
    Version: "",
    "User Name": "",
    "Priv Auth Mode": "",
    "Priv Password": ""
  });

  useEffect(() => {
    fetchInforms();
  }, [deviceId]);

  const fetchInforms = async () => {
    try {
      setLoading(true);
      const response = await axios.post(GET_SNMP_INFORMS, { deviceId });
      if (response) {
        const informsArray = Object.entries(response.informs || {}).map(([id, inform]) => ({
          id,
          ...inform,
          // additionalProperties: inform.additionalProperties || {}
        }));
        setInforms(informsArray);
      } else {
        setInforms([]);
      }
    } catch (error) {
      console.error("Error fetching informs:", error);
      setInforms([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleting(prev => ({ ...prev, [id]: true }));
    setDeleteLoading(true);
    try {
      const response = await axios.delete(DELETE_ONE_SNMP_INFORMS, {
        data: {
          deviceId,
          id
        }
      });

      if (response?.statusCode === 200) {
        toast.success("SNMP Inform deleted successfully", {
          toastId: 'delete-success',
          pauseOnFocusLoss: false
        });
        fetchInforms();
      } else {
        toast.error(response?.message || "Delete failed", {
          toastId: 'delete-error',
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to delete SNMP inform", {
        toastId: 'delete-error',
        pauseOnFocusLoss: false
      });
    } finally {
      setDeleting(prev => ({ ...prev, [id]: false }));
      setDeleteLoading(false);
    }
  };

  const handleDeleteAll = async () => {
    setDeletingAll(true);
    setDeleteLoading(true);
    try {
      const response = await axios.delete(DELETE_ALL_SNMP_INFORMS, {
        data: {
          deviceId
        }
      });

      if (response?.statusCode === 200) {
        toast.success("All SNMP Informs deleted successfully", {
          toastId: 'delete-all-success',
          pauseOnFocusLoss: false
        });
        fetchInforms();
      } else {
        toast.error(response?.message || "Delete all failed", {
          toastId: 'delete-all-error',
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to delete all SNMP informs", {
        toastId: 'delete-all-error',
        pauseOnFocusLoss: false
      });
    } finally {
      setDeletingAll(false);
      setDeleteLoading(false);
    }
  };

  const handleInputChange = (e, field) => {
    setNewInform(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const handleAddSave = async () => {
    setSaving(true);
    setSaveLoading(true);
    try {
      const payload = {
        deviceId,
        isUpdate: false,
        informs: {
          [newInform.informId]: {
            Address: newInform.Address,
            Community: newInform.Community,
            Port: parseInt(newInform.Port, 10),
            Version: newInform.Version,
            "User Name": newInform["User Name"],
            "Priv Auth Mode": newInform["Priv Auth Mode"],
            "Priv Password": newInform["Priv Password"]
          }
        }
      };

      const response = await axios.post(CREATE_SNMP_INFORMS_DATA, payload);

      if (response?.statusCode === 200) {
        toast.success("SNMP Inform created successfully", {
          toastId: 'create-success',
          pauseOnFocusLoss: false
        });
        setIsAdding(false);
        fetchInforms();
      } else {
        toast.error(response?.message || "Creation failed", {
          toastId: 'create-error',
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to create SNMP inform", {
        toastId: 'create-error',
        pauseOnFocusLoss: false
      });
    } finally {
      setSaving(false);
      setSaveLoading(false);
    }
  };

  const handleAddCancel = () => {
    setIsAdding(false);
    setNewInform({
      informId: "",
      Address: "",
      Community: "",
      Port: "",
      Version: "",
      "User Name": "",
      "Priv Auth Mode": "",
      "Priv Password": ""
    });
  };

  const isInformFormValid = () => {
    const requiredFields = ['informId', 'Address', 'Port', 'Version'];
    return requiredFields.every(field => newInform[field]?.trim() !== "") &&
      Object.values(newInform).some(value => value !== "");
  };

  useImperativeHandle(ref, () => ({
    handleAddClick: () => setIsAdding(true),
    handleAddCancel,
    handleAddSave,
    handleDeleteAll,
    fetchInforms
  }));

  return (
    <Table className={snmpInformsStyles.table.alignMiddle} bordered>
      <thead>
        <tr>
          <th scope="col" style={snmpInformsStyles.header.cell}>ID</th>
          <th scope="col" style={snmpInformsStyles.header.cell}>Address</th>
          <th scope="col" style={snmpInformsStyles.header.cell}>Port (0-65535)</th>
          <th scope="col" style={snmpInformsStyles.header.cell}>Version (v2c/V1)</th>
          <th scope="col" style={snmpInformsStyles.header.cell}>Community</th>
          <th scope="col" style={snmpInformsStyles.header.cell}>User Name</th>
          <th scope="col" style={snmpInformsStyles.header.cell}>Priv Auth Mode (DES/AES)</th>
          <th scope="col" style={snmpInformsStyles.header.cell}>Priv Password</th>
          <th scope="col" style={{...snmpInformsStyles.header.actionCell, display: 'flex', gap: '4px'}}>
            <Button 
              style={{...buttonStyles.iconButton, ...buttonStyles.saveButton}}
              id="saveAllBtn" 
              disabled={saving}
            >
              {saveLoading ? <Spinner size="sm" /> : <i className="ri-save-line" />}
            </Button>
            <UncontrolledTooltip target="saveAllBtn">Save All</UncontrolledTooltip>

            <Button 
              style={{...buttonStyles.iconButton, ...snmpInformsStyles.deleteButton}}
              id="deleteAllBtn" 
              onClick={handleDeleteAll}
              disabled={deletingAll || informs.length === 0}
            >
              {deleteLoading ? <Spinner size="sm" /> : <i className="ri-delete-bin-line" />}
            </Button>
            <UncontrolledTooltip target="deleteAllBtn">Delete All</UncontrolledTooltip>
          </th>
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
                placeholder="Address"
              />
            </td>
            <td>
              <Input
                type="number"
                value={newInform.Port}
                onChange={(e) => handleInputChange(e, "Port")}
                placeholder="Port"
                min={0}
                max={65535}
                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
              />
              <FormFeedback>Value must be between 0 and 65535</FormFeedback>
            </td>
            <td>
              <Input
                type="select"
                value={newInform.Version}
                onChange={(e) => handleInputChange(e, "Version")}
              >
                <option value="">Select Version</option>
                <option value="v2c">v2c</option>
                <option value="V1">V1</option>
              </Input>
            </td>
            <td>
              <Input
                type="text"
                value={newInform.Community}
                onChange={(e) => handleInputChange(e, "Community")}
                placeholder="Community"
              />
            </td>
            <td>
              <Input
                type="text"
                value={newInform["User Name"]}
                onChange={(e) => handleInputChange(e, "User Name")}
                placeholder="User Name"
              />
            </td>
            <td>
              <Input
                type="select"
                value={newInform["Priv Auth Mode"]}
                onChange={(e) => handleInputChange(e, "Priv Auth Mode")}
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
              />
            </td>
            <td style={{...snmpInformsStyles.cell.sticky, display: 'flex', gap: '4px'}}>
              <Button
                style={{...buttonStyles.iconButton, ...buttonStyles.saveButton}}
                onClick={handleAddSave}
                disabled={saving || !isInformFormValid()}
                id="saveBtn"
              >
                {saveLoading ? <Spinner size="sm" /> : <i className="ri-save-line" />}
              </Button>
              <UncontrolledTooltip target="saveBtn">
                Save SNMP Inform
              </UncontrolledTooltip>
              <Button
                style={{...buttonStyles.iconButton, ...snmpInformsStyles.deleteButton}}
                onClick={handleAddCancel}
                disabled={saving}
                id="cancelBtn"
              >
                <i className="ri-close-line" />
              </Button>
              <UncontrolledTooltip target="cancelBtn">
                Cancel
              </UncontrolledTooltip>
            </td>
          </tr>
        )}
        {loading ? (
          <tr>
            <td colSpan="9" className="text-center">
              <Loader />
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
              <td>{inform["Priv Auth Mode"]}</td>
              <td>{inform["Priv Password"]}</td>
              <td style={snmpInformsStyles.cell.sticky}>
                <Button
                  style={{...buttonStyles.iconButton, ...snmpInformsStyles.deleteButton}}
                  onClick={() => handleDelete(inform.id)}
                  disabled={deleting[inform.id]}
                  id={`delete-${inform.id}`}
                >
                  {deleteLoading ? (
                    <Spinner size="sm" />
                  ) : (
                    <i className="ri-delete-bin-line" />
                  )}
                </Button>
                <UncontrolledTooltip target={`delete-${inform.id}`}>
                  Delete SNMP Inform
                </UncontrolledTooltip>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
});

SNMPInforms.displayName = 'SNMPInforms';
export default SNMPInforms;
