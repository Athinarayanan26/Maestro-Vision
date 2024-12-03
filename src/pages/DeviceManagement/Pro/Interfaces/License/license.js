import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Row, Col, Spinner, Table, Button, UncontrolledTooltip, Input, FormGroup } from 'reactstrap';
import { useParams } from 'react-router-dom';
import NoDataFound from "../../NoData";
import { GET_LICENSE_DATA, UPDATE_LICENSE_DATA } from "../../../../../helpers/url_helper";
import { RiRefreshLine, RiEditLine, RiSaveLine, RiCloseLine } from "react-icons/ri";
import { systemInfoStyles, buttonStyles } from "../../CommonStyle";
import { toast } from "react-toastify";
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';

const License = () => {
  const { isAdmin } = useDeviceManagement();
  const [licenseData, setLicenseData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editedData, setEditedData] = useState({});
  const [saving, setSaving] = useState(false);
  const { id: deviceId } = useParams();

  // List of fields that should use switch input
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
        fetchLicenseData();
        toast.error(response?.message || "Failed to update license data", { toastId: "update-error", pauseOnFocusLoss: false });
      }
    } catch (error) {
      fetchLicenseData()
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
    return (
      <div className="text-center">
        <Spinner color="primary" />
      </div>
    );
  }

  if (!licenseData || Object.keys(licenseData).length === 0) {
    return <NoDataFound />;
  }

  const renderInput = (key, value) => {
    if (switchFields.includes(key)) {
      return (
        <div className="form-check form-switch d-flex align-items-center" style={{ margin: 0 }}>
        <Input
          type="switch"
          className="form-check-input"
          checked={parseInt(editedData[key] || 0) === 1}
          onChange={(e) => handleInputChange(key, e.target.checked)}
          style={{
            width: '40px',
            height: '20px',
            cursor: 'pointer',
            marginBottom: 0,
            marginTop: 0
          }}
        />
      </div>
      );
    }
    return (
      <Input
        type="text"
        value={editedData[key] !== undefined && editedData[key] !== null ? editedData[key].toString() : ''}
        onChange={(e) => handleInputChange(key, e.target.value)}
        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
      />
    );
  };

  const renderValue = (key, value) => {
    if (value === "" || value === null || value === undefined) return "";
    if (typeof value === 'object' && value !== null) {
      return Object.entries(value).map(([k, v]) => (
        <div key={k}>
          <strong>{k}:</strong> {v === "" || v === null || v === undefined ? "" : v}
        </div>
      ));
    }
    if (switchFields.includes(key)) {
      return (
        <div className="form-check form-switch d-flex align-items-center" style={{ margin: 0 }}>
        <Input
          type="switch"
          className="form-check-input"
          checked={parseInt(value || 0) === 1}
          readOnly
          style={{
            width: '40px',
            height: '20px',
            cursor: 'default',
            marginBottom: 0,
            marginTop: 0
          }}
        />
      </div>
      );
    }
    return value.toString();
  };

  return (
    <>
      <div style={systemInfoStyles.toolbar}>
        <Button
          id="refreshBtn"
          style={systemInfoStyles.refreshButton}
          onClick={fetchLicenseData}
          disabled={loading || saving}
        >
          {loading ? (
            <Spinner style={systemInfoStyles.spinner} />
          ) : (
            <RiRefreshLine style={systemInfoStyles.icon} />
          )}
        </Button>
        <UncontrolledTooltip placement="bottom" target="refreshBtn">
          Refresh Data
        </UncontrolledTooltip>
        {isAdmin && (
          <>
            {!editMode ? (
              <Button
                id="editBtn"
                style={systemInfoStyles.editButton}
                onClick={handleEdit}
              >
                <RiEditLine style={systemInfoStyles.icon} />
              </Button>
            ) : (
              <>
                <Button
                  id="saveBtn"
                  style={systemInfoStyles.saveButton}
                  onClick={handleSave}
                  disabled={saving}
                >
                  {saving ? (
                    <Spinner size="sm" />
                  ) : (
                    <RiSaveLine style={systemInfoStyles.icon} />
                  )}
                </Button>
                <Button
                  id="resetBtn"
                  style={systemInfoStyles.closeButton}
                  onClick={handleReset}
                  disabled={saving}
                >
                  <RiCloseLine style={systemInfoStyles.icon} />
                </Button>
              </>
            )}
          </>
        )}
      </div>

      <Row>
        <Col md={4}>
          <div className="table-responsive">
            <Table hover className="mb-0" style={{ backgroundColor: '#fff' }}>
              <tbody>
                {Object.entries(licenseData).slice(0, Math.ceil(Object.entries(licenseData).length / 3)).map(([key, value], index) => (
                  <tr key={index}>
                    <td style={{fontWeight: 'bold'}}>{key}</td>
                    <td style={{color: '#666', wordBreak: 'break-all'}}>
                      {editMode ? renderInput(key, value) : renderValue(key, value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Col>
        <Col md={4}>
          <div className="table-responsive">
            <Table hover className="mb-0" style={{ backgroundColor: '#fff' }}>
              <tbody>
                {Object.entries(licenseData).slice(Math.ceil(Object.entries(licenseData).length / 3), Math.ceil(2 * Object.entries(licenseData).length / 3)).map(([key, value], index) => (
                  <tr key={index}>
                    <td style={{fontWeight: 'bold'}}>{key}</td>
                    <td style={{color: '#666', wordBreak: 'break-all'}}>
                      {editMode ? renderInput(key, value) : renderValue(key, value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Col>
        <Col md={4}>
          <div className="table-responsive">
            <Table hover className="mb-0" style={{ backgroundColor: '#fff' }}>
              <tbody>
                {Object.entries(licenseData).slice(Math.ceil(2 * Object.entries(licenseData).length / 3)).map(([key, value], index) => (
                  <tr key={index}>
                    <td style={{fontWeight: 'bold'}}>{key}</td>
                    <td style={{color: '#666', wordBreak: 'break-all'}}>
                      {editMode ? renderInput(key, value) : renderValue(key, value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Col>
      </Row>
    </>
  );
};

export default License;
