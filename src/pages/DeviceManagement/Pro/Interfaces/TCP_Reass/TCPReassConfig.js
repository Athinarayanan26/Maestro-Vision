import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardBody, Button, Input, Table, Placeholder, Spinner } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_TCP_REASSEMBLY_CONFIG, DOMAIN, PORT_8081, PROTOCOL } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';

const TCPReassConf = ({ searchTerm, showNewTCPReassForm, setShowNewTCPReassForm }) => {
  const [tcpReassInfo, setTcpReassInfo] = useState({});
  const [editingFields, setEditingFields] = useState({});
  const { id: deviceIpAddress } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState({});

  useEffect(() => {
    fetchTCPReassInfo();
  }, [deviceIpAddress]);

  const fetchTCPReassInfo = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(GET_TCP_REASSEMBLY_CONFIG, {
        deviceId: deviceIpAddress
      });
      const { deviceId, ...tcpReassData } = response;
      setTcpReassInfo(tcpReassData);
    } catch (error) {
      console.error('Error fetching TCP Reass info:', error);
      setTcpReassInfo({});
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (key, value) => {
    setEditingFields(prevState => ({
      ...prevState,
      [key]: value
    }));
  };

  const handleSubmit = async (key) => {
    setIsSaving(prev => ({ ...prev, [key]: true }));
    try {
      const payload = {
        deviceId: deviceIpAddress,
        isUpdate: true,
        [key]: editingFields[key]
      };
      const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpreass/updateconfig`, payload);
      if (response?.statusCode === 200) {
        toast.success(`${key} updated successfully`, { toastId: `update-success-${key}`, pauseOnFocusLoss: false });
        setEditingFields(prevState => ({ ...prevState, [key]: undefined }));
        setTcpReassInfo(prevState => ({ ...prevState, [key]: editingFields[key] }));
      } else {
        const errorMessage = JSON.parse(response?.message)?.errval || `Failed to update ${key}`;
        toast.error(errorMessage, { toastId: `update-error-${key}`, pauseOnFocusLoss: false });
      }
    } catch (error) {
      console.error(`Error updating ${key}:`, error);
      toast.error(`Failed to update ${key}`, { toastId: `update-error-${key}`, pauseOnFocusLoss: false });
    } finally {
      setIsSaving(prev => ({ ...prev, [key]: false }));
    }
  };

  const handleEdit = (key) => {
    setEditingFields(prevState => ({ ...prevState, [key]: tcpReassInfo[key] }));
  };

  const handleCancel = (key) => {
    setEditingFields(prevState => ({ ...prevState, [key]: undefined }));
  };

  if (isLoading) {
    return (
      <Card>
        <CardBody>
          <Placeholder animation="glow">
            <Placeholder xs={12} />
            <Placeholder xs={12} />
            <Placeholder xs={12} />
            <Placeholder xs={12} />
            <Placeholder xs={12} />
            <Placeholder xs={12} />
          </Placeholder>
        </CardBody>
      </Card>
    );
  }

  const renderInputField = (key, value) => {
    if (typeof value === 'boolean') {
      return (
        <Input
          type="select"
          name={key}
          value={editingFields[key]?.toString() || value.toString()}
          onChange={(e) => handleInputChange(key, e.target.value === 'true')}
          disabled={isSaving[key]}
        >
          <option value="true">True</option>
          <option value="false">False</option>
        </Input>
      );
    } else if (typeof value === 'number') {
      return (
        <Input
          type="number"
          name={key}
          onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
          value={editingFields[key] ?? value}
          onChange={(e) => handleInputChange(key, Number(e.target.value))}
          disabled={isSaving[key]}
        />
      );
    } else {
      return (
        <Input
          type="text"
          name={key}
          value={editingFields[key] ?? value}
          onChange={(e) => handleInputChange(key, e.target.value)}
          disabled={isSaving[key]}
        />
      );
    }
  };

  const filteredEntries = Object.entries(tcpReassInfo)
    .filter(([key, value]) => 
      key.toLowerCase().includes(searchTerm.toLowerCase()) ||
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <React.Fragment>
      <Table bordered>

        <tbody>
          {filteredEntries.map(([key, value]) => (
            <tr key={key}>
              <td style={{ textAlign: 'center' }}>{key}</td>
              <td style={{ width: '40%', textAlign: 'center' }} >
                {editingFields[key] !== undefined ? renderInputField(key, value) : <span>{value.toString()}</span>}
              </td>
              <td style={{ textAlign: 'center' }}>
                {editingFields[key] !== undefined ? (
                  <>
                    <button color="success" onClick={() => handleSubmit(key)} className="me-2" style={{border: 'none'}} disabled={isSaving[key]}>
                      {isSaving[key] ? <Spinner size="sm" /> : <i className="ri-save-line"></i>}
                    </button>
                    <button color="danger" onClick={() => handleCancel(key)} style={{border: 'none'}} disabled={isSaving[key]}>
                      <i className="ri-close-line"></i>
                    </button>
                  </>
                ) : (
                  <button color="info" onClick={() => handleEdit(key)} style={{border: 'none'}}>
                    <i className="ri-edit-line"></i>
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </React.Fragment>
  );
};

export default TCPReassConf;
