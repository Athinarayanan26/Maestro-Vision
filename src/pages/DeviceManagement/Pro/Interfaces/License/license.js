import React, { useState, useEffect } from "react";
import { Card, CardBody, Container, Row, Col, Table, Spinner, Input, FormGroup, Label, Switch, UncontrolledTooltip } from "reactstrap";
import { useParams } from "react-router-dom";
import axios from "axios";
import { GET_LICENSE_DATA, UPDATE_LICENSE_DATA } from "../../../../../helpers/url_helper";
import NoDataFound from "../../NoData";
import { RiRefreshLine, RiEditLine, RiSaveLine, RiCloseLine } from "react-icons/ri";
import { systemInfoStyles, buttonStyles, formStyles } from "../../CommonStyle";
import { toast } from "react-toastify";

const License = () => {
  document.title = "MV-NMS | System Information";
  const [licenseData, setLicenseData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editedData, setEditedData] = useState({});
  const [saving, setSaving] = useState(false);
  const { id: deviceId } = useParams();

  // List of fields that should use switch input with range 0-1 and default 1
  const switchFields = [
    'Func Action Node Add Cpu Header',
    'Func Action Node Add Cpu Pbb',
    'Func Action Node Add Cpu Vlan', 
    'Func Action Node Add Mac Tag',
    'Func Action Node Add Tenant Tag',
    'Func Action Node Add Vlan',
    'Func Action Node Desensitization',
    'Func Action Node Designated Strip',
    'Func Action Node Edit Mac',
    'Func Action Node Erspan Encapsulation',
    'Func Action Node Gre Encapsulation',
    'Func Action Node Refill Dmac Hash',
    'Func Action Node Remove Tunnel Header Gre',
    'Func Action Node Remove Tunnel Header Gre Update Crc',
    'Func Action Node Remove Tunnel Header Mpls',
    'Func Action Node Remove Tunnel Header Vlan',
    'Func Action Node Remove Tunnel Header Vxlan',
    'Func Action Node Sample Output',
    'Func Action Node Slice',
    'Func Action Node Time Stamping',
    'Func Action Node Vxlan Encapsulation',
    'Func Cluster Mode Support',
    'Func Deduplication',
    'Func Dpdk Tm',
    'Func Flow Regex',
    'Func Netflow',
    'Func Sflow',
    'Func Sfrte Acl Combined',
    'Func Sfrte Acl L2',
    'Func Sfrte Acl Tuple',
    'Func Ssl',
    'Func Ssl Concatenation',
    'Func Tcp Encap',
    'Func Tcp Reass',
    'Func Tcpip Stack',
    'Func Vide Traf Ident'
  ];

  const fetchLicenseData = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_LICENSE_DATA, {
        deviceId: deviceId
      });
      setLicenseData(response || {});
      setEditedData(response || {});
    } catch (error) {
      console.error("Error fetching license data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLicenseData();
  }, [deviceId]);

  const capitalizeAndFormat = (str) => {
    return str.split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const handleEdit = () => {
    setEditMode(true);
  };

  const handleReset = () => {
    setEditedData(licenseData);
    setEditMode(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const modifiedFields = {};
      Object.keys(editedData).forEach(key => {
        if (editedData[key] !== licenseData[key] && editedData[key] !== '') {
          // Parse all values to integers
          modifiedFields[key] = parseInt(editedData[key]) || 0;
        }
      });

      if (Object.keys(modifiedFields).length === 0) {
        toast.warning("No changes to save", { toastId: "no-changes", pauseOnFocusLoss: false });
        setSaving(false);
        return;
      }

      const response = await axios.post(UPDATE_LICENSE_DATA, {
        deviceId: deviceId,
        isUpdate: true,
        ...modifiedFields
      });

      if (response?.statusCode === 200) {
        toast.success("License data updated successfully", { toastId: "update-success", pauseOnFocusLoss: false });
        setLicenseData(editedData);
        setEditMode(false);
      } else {
        toast.error(response?.message || "Failed to update license data", { toastId: "update-error", pauseOnFocusLoss: false });
      }
    } catch (error) {
      console.error("Error saving license data:", error);
      toast.error("Failed to update license data", { toastId: "update-error", pauseOnFocusLoss: false });
    }
    setSaving(false);
  };

  const handleInputChange = (key, value) => {
    setEditedData(prev => ({
      ...prev,
      [key]: switchFields.includes(key) ? (value ? 1 : 0) : value
    }));
  };

  if (loading) {
    return <div className="text-center"><Spinner /></div>;
  }

  if (!licenseData || Object.keys(licenseData).length === 0) {
    return <NoDataFound />;
  }

  const entries = Object.entries(licenseData);
  const chunkSize = Math.ceil(entries.length / 4);
  const firstPart = entries.slice(0, chunkSize);
  const secondPart = entries.slice(chunkSize, chunkSize * 2);
  const thirdPart = entries.slice(chunkSize * 2, chunkSize * 3);
  const fourthPart = entries.slice(chunkSize * 3);

  const renderInput = (key, value) => {
    if (switchFields.includes(key)) {
      return (
        <FormGroup switch>
          <Input
            type="switch"
            checked={parseInt(editedData[key] || 0) === 1}
            onChange={(e) => handleInputChange(key, e.target.checked)}
          />
        </FormGroup>
      );
    } else {
      return (
        <Input
          type="text"
          style={formStyles.input}
          value={editedData[key] !== undefined && editedData[key] !== null ? editedData[key].toString() : ''}
          onChange={(e) => handleInputChange(key, e.target.value)}
          onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
        />
      );
    }
  };

  const renderValue = (key, value) => {
    if (value === "" || value === null || value === undefined) return "";
    if (typeof value === 'object' && value !== null) {
      return Object.entries(value).map(([k, v]) => (
        <div key={k}>
          <strong>{capitalizeAndFormat(k)}:</strong> {v === "" || v === null || v === undefined ? "" : v}
        </div>
      ));
    }
    if (switchFields.includes(key)) {
      return (
        <FormGroup switch>
          <Input
            type="switch"
            checked={parseInt(value || 0) === 1}
            disabled={true}
          />
        </FormGroup>
      );
    }
    return value.toString();
  };

  return (
    <React.Fragment>
      <div style={systemInfoStyles.toolbar}>
        <button
          style={systemInfoStyles.refreshButton}
          onClick={fetchLicenseData}
          disabled={loading || saving}
          id="refreshBtn"
        >
          {loading ? (
            <Spinner style={systemInfoStyles.spinner} />
          ) : (
            <RiRefreshLine style={systemInfoStyles.icon} />
          )}
        </button>
        <UncontrolledTooltip placement="top" target="refreshBtn">
          Refresh
        </UncontrolledTooltip>

        {!editMode ? (
          <button
            style={{...buttonStyles.iconButton, ...buttonStyles.resetButton}}
            onClick={handleEdit}
            id="editBtn"
          >
            <RiEditLine style={systemInfoStyles.icon} />
          </button>
        ) : (
          <>
            <button
              style={{...buttonStyles.iconButton, ...buttonStyles.saveButton}}
              onClick={handleSave}
              disabled={saving}
              id="saveBtn"
            >
              {saving ? (
                <Spinner size="sm" />
              ) : (
                <RiSaveLine style={systemInfoStyles.icon} />
              )}
            </button>
            <button
              style={{...buttonStyles.iconButton, ...buttonStyles.resetButton}}
              onClick={handleReset}
              disabled={saving}
              id="resetBtn"
            >
              <RiCloseLine style={systemInfoStyles.icon} />
            </button>
          </>
        )}
      </div>
 
      <div className="row">
        <div className="col-md-3">
          {firstPart.map(([key, value], index) => (
            <div key={index} className="d-flex justify-content-between align-items-center p-2 border-bottom">
              <strong>{capitalizeAndFormat(key)}:</strong>
              <div>
                {editMode ? renderInput(key, value) : renderValue(key, value)}
              </div>
            </div>
          ))}
        </div>

        <div className="col-md-3">
          {secondPart.map(([key, value], index) => (
            <div key={index} className="d-flex justify-content-between align-items-center p-2 border-bottom">
              <strong>{capitalizeAndFormat(key)}:</strong>
              <div>
                {editMode ? renderInput(key, value) : renderValue(key, value)}
              </div>
            </div>
          ))}
        </div>

        <div className="col-md-3">
          {thirdPart.map(([key, value], index) => (
            <div key={index} className="d-flex justify-content-between align-items-center p-2 border-bottom">
              <strong>{capitalizeAndFormat(key)}:</strong>
              <div>
                {editMode ? renderInput(key, value) : renderValue(key, value)}
              </div>
            </div>
          ))}
        </div>

        <div className="col-md-3">
          {fourthPart.map(([key, value], index) => (
            <div key={index} className="d-flex justify-content-between align-items-center p-2 border-bottom">
              <strong>{capitalizeAndFormat(key)}:</strong>
              <div>
                {editMode ? renderInput(key, value) : renderValue(key, value)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </React.Fragment>
  );
};

export default License;
