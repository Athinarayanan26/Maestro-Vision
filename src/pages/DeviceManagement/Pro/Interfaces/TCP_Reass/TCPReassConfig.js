import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardBody, Input, Table, Spinner, Button, FormFeedback } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_TCP_REASSEMBLY_CONFIG, DOMAIN, PORT_8081, PROTOCOL } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';

const TCPReassConf = ({ searchTerm }) => {
  const [tcpReassInfo, setTcpReassInfo] = useState({});
  const [editingFields, setEditingFields] = useState({});
  const [validationErrors, setValidationErrors] = useState({});
  const { id: deviceIpAddress } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const validationRules = {
    max_pkt_num: { label: "Max Pkt Num (0-100)", defaultValue: "50", min: 0, max: 100 },
    tcp_session_timeout: { label: "Tcp Session Timeout (0-120)", defaultValue: "20", min: 0, max: 120 },
    tcp_stream_timeout: { label: "Tcp Stream Timeout (0-120)", defaultValue: "20", min: 0, max: 120 },
    bidirect_reass_enable: { label: "Bidirect Reass Enable (0-1)", defaultValue: "0", min: 0, max: 1 },
    find_in_adjust_cache_enable: { label: "Find In Adjust Cache Enable (0-1)", defaultValue: "0", min: 0, max: 1 },
    first_cache_num: { label: "First Cache Num", defaultValue: "0" }
  };

  useEffect(() => {
    fetchTCPReassInfo();
  }, [deviceIpAddress]);

  const fetchTCPReassInfo = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(GET_TCP_REASSEMBLY_CONFIG, {
        deviceId: deviceIpAddress
      });
      
      const mappedData = {
        max_pkt_num: response["Max Pkt Num"] || validationRules.max_pkt_num.defaultValue,
        tcp_session_timeout: response["Tcp Session Timeout"] || validationRules.tcp_session_timeout.defaultValue,
        tcp_stream_timeout: response["Tcp Stream Timeout"] || validationRules.tcp_stream_timeout.defaultValue,
        bidirect_reass_enable: response["Bidirect Reass Enable"] || validationRules.bidirect_reass_enable.defaultValue,
        find_in_adjust_cache_enable: response["Find In Adjust Cache Enable"] || validationRules.find_in_adjust_cache_enable.defaultValue,
        first_cache_num: response["First Cache Num"] || validationRules.first_cache_num.defaultValue
      };

      setTcpReassInfo(mappedData);
    } catch (error) {
      console.error('Error fetching TCP Reass info:', error);
      setTcpReassInfo({});
    } finally {
      setIsLoading(false);
    }
  };

  const validateField = (key, value) => {
    const rule = validationRules[key];
    if (!rule) return true;

    if (rule.min !== undefined && rule.max !== undefined) {
      const numValue = Number(value);
      return !isNaN(numValue) && numValue >= rule.min && numValue <= rule.max;
    }
    return true;
  };

  const handleInputChange = (key, value) => {
    setEditingFields(prevState => ({
      ...prevState,
      [key]: value
    }));

    setValidationErrors(prevState => ({
      ...prevState,
      [key]: !validateField(key, value)
    }));
  };

  const handleSubmitAll = async () => {
    setIsSaving(true);
    try {
      const hasErrors = Object.entries(editingFields).some(([key, value]) => !validateField(key, value));
      if (hasErrors) {
        toast.error("Please fix validation errors before submitting", { toastId: "validation-error", pauseOnFocusLoss: false });
        return;
      }

      // Only process fields that are being edited
      const finalFields = {};
      Object.keys(editingFields).forEach(key => {
        finalFields[key] = editingFields[key] || validationRules[key].defaultValue;
      });

      const mappedFields = {};
      if (finalFields.max_pkt_num !== undefined) mappedFields["Max Pkt Num"] = finalFields.max_pkt_num;
      if (finalFields.tcp_session_timeout !== undefined) mappedFields["Tcp Session Timeout"] = finalFields.tcp_session_timeout;
      if (finalFields.tcp_stream_timeout !== undefined) mappedFields["Tcp Stream Timeout"] = finalFields.tcp_stream_timeout;
      if (finalFields.bidirect_reass_enable !== undefined) mappedFields["Bidirect Reass Enable"] = finalFields.bidirect_reass_enable;
      if (finalFields.find_in_adjust_cache_enable !== undefined) mappedFields["Find In Adjust Cache Enable"] = finalFields.find_in_adjust_cache_enable;
      if (finalFields.first_cache_num !== undefined) mappedFields["First Cache Num"] = finalFields.first_cache_num;

      const payload = {
        deviceId: deviceIpAddress,
        isUpdate: true,
        ...mappedFields
      };

      const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpreass/updateconfig`, payload);
      if (response?.statusCode === 200) {
        // Show toast only for updated fields
        Object.entries(finalFields).forEach(([key, value]) => {
          if (value === validationRules[key].defaultValue && !editingFields[key]) {
            toast.success(`${validationRules[key].label} updated with default value: ${value}`, 
              { toastId: `update-${key}`, pauseOnFocusLoss: false });
          }
        });
        setEditingFields({});
        setTcpReassInfo(prev => ({ ...prev, ...finalFields }));
        fetchTCPReassInfo();
      } else {
        const errorMessage = JSON.parse(response?.message)?.errval || "Failed to update fields";
        toast.error(errorMessage, { toastId: "update-error-all", pauseOnFocusLoss: false });
      }
    } catch (error) {
      console.error("Error updating fields:", error);
      toast.error("Failed to update fields", { toastId: "update-error-all", pauseOnFocusLoss: false });
    } finally {
      setIsSaving(false);
    }
  };

  // Rest of the component remains the same...
  // (keeping all the render functions, handlers and JSX unchanged since they work correctly with the updated logic)

  const handleEdit = (key) => {
    setEditingFields(prevState => ({
      ...prevState,
      [key]: tcpReassInfo[key] || ''
    }));
  };

  const handleCancel = (key) => {
    setEditingFields(prev => {
      const newFields = { ...prev };
      delete newFields[key];
      return newFields;
    });
    setValidationErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[key];
      return newErrors;
    });
  };

  const handleCancelAll = () => {
    setEditingFields({});
    setValidationErrors({});
  };

  if (isLoading) {
    return (
      <Card>
        <CardBody className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
          <Spinner color="primary" />
        </CardBody>
      </Card>
    );
  }

  const renderBidirectReassInput = () => {
    const key = 'bidirect_reass_enable';
    return key in editingFields ? (
      <div>
        <Input
          type="number"
          name={key}
          placeholder="default: 0"
          value={editingFields[key] ?? tcpReassInfo[key]}
          onChange={(e) => handleInputChange(key, e.target.value)}
          disabled={isSaving}
          min={0}
          max={1}
          onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
          invalid={validationErrors[key]}
        />
        {validationErrors[key] && (
          <FormFeedback>Value must be 0 or 1</FormFeedback>
        )}
      </div>
    ) : (
      <span>{tcpReassInfo[key]?.toString()}</span>
    );
  };

  const renderFindInAdjustCacheInput = () => {
    const key = 'find_in_adjust_cache_enable';
    return key in editingFields ? (
      <div>
        <Input
          type="number"
          name={key}
          placeholder="default: 0"
          value={editingFields[key] ?? tcpReassInfo[key]}
          onChange={(e) => handleInputChange(key, e.target.value)}
          disabled={isSaving}
          min={0}
          max={1}
          onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
          invalid={validationErrors[key]}
        />
        {validationErrors[key] && (
          <FormFeedback>Value must be 0 or 1</FormFeedback>
        )}
      </div>
    ) : (
      <span>{tcpReassInfo[key]?.toString()}</span>
    );
  };

  const renderFirstCacheNumInput = () => {
    const key = 'first_cache_num';
    return key in editingFields ? (
      <div>
        <Input
          type="number"
          name={key}
          value={editingFields[key] ?? tcpReassInfo[key]}
          onChange={(e) => handleInputChange(key, e.target.value)}
          disabled={isSaving}
          onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
        />
      </div>
    ) : (
      <span>{tcpReassInfo[key]?.toString()}</span>
    );
  };

  const renderMaxPktNumInput = () => {
    const key = 'max_pkt_num';
    return key in editingFields ? (
      <div>
        <Input
          type="number"
          name={key}
          placeholder="default: 50"
          value={editingFields[key] ?? tcpReassInfo[key]}
          onChange={(e) => handleInputChange(key, e.target.value)}
          disabled={isSaving}
          min={0}
          max={100}
          onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
          invalid={validationErrors[key]}
        />
        {validationErrors[key] && (
          <FormFeedback>Value must be between 0 and 100</FormFeedback>
        )}
      </div>
    ) : (
      <span>{tcpReassInfo[key]?.toString()}</span>
    );
  };

  const renderTcpSessionTimeoutInput = () => {
    const key = 'tcp_session_timeout';
    return key in editingFields ? (
      <div>
        <Input
          type="number"
          name={key}
          placeholder="default: 20"
          value={editingFields[key] ?? tcpReassInfo[key]}
          onChange={(e) => handleInputChange(key, e.target.value)}
          disabled={isSaving}
          min={0}
          max={120}
          onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
          invalid={validationErrors[key]}
        />
        {validationErrors[key] && (
          <FormFeedback>Value must be between 0 and 120</FormFeedback>
        )}
      </div>
    ) : (
      <span>{tcpReassInfo[key]?.toString()}</span>
    );
  };

  const renderTcpStreamTimeoutInput = () => {
    const key = 'tcp_stream_timeout';
    return key in editingFields ? (
      <div>
        <Input
          type="number"
          name={key}
          placeholder="default: 20"
          value={editingFields[key] ?? tcpReassInfo[key]}
          onChange={(e) => handleInputChange(key, e.target.value)}
          disabled={isSaving}
          min={0}
          max={120}
          onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
          invalid={validationErrors[key]}
        />
        {validationErrors[key] && (
          <FormFeedback>Value must be between 0 and 120</FormFeedback>
        )}
      </div>
    ) : (
      <span>{tcpReassInfo[key]?.toString()}</span>
    );
  };

  const filteredEntries = Object.entries(tcpReassInfo)
    .filter(([key, value]) =>
      key.toLowerCase().includes(searchTerm.toLowerCase()) ||
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const order = [
        'bidirect_reass_enable',
        'find_in_adjust_cache_enable',
        'first_cache_num',
        'max_pkt_num',
        'tcp_session_timeout',
        'tcp_stream_timeout'
      ];
      return order.indexOf(a[0]) - order.indexOf(b[0]);
    });

  const hasEditingFields = Object.keys(editingFields).length > 0;

  return (
    <React.Fragment>
      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        <Table bordered>
          <thead>
            <tr>
              <th style={{ textAlign: 'center', position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Field</th>
              <th style={{ textAlign: 'center', position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Value</th>
              <th style={{ textAlign: 'center', position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                {hasEditingFields && (
                    <div>
                    <Button color="success" size="sm" onClick={handleSubmitAll} className="me-2" disabled={isSaving}>
                      {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line"></i>}
                      </Button>
                      <Button color="danger" size="sm" onClick={handleCancelAll} disabled={isSaving}>
                        <i className="ri-close-line"></i>
                      </Button>
                    </div>
                )}
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredEntries.map(([key, value]) => (
              <tr key={key}>
                <td style={{ textAlign: 'center' }}>{validationRules[key]?.label || key}</td>
                <td style={{ width: '40%', textAlign: 'center' }} >
                  {key === 'bidirect_reass_enable' && renderBidirectReassInput()}
                  {key === 'find_in_adjust_cache_enable' && renderFindInAdjustCacheInput()}
                  {key === 'first_cache_num' && renderFirstCacheNumInput()}
                  {key === 'max_pkt_num' && renderMaxPktNumInput()}
                  {key === 'tcp_session_timeout' && renderTcpSessionTimeoutInput()}
                  {key === 'tcp_stream_timeout' && renderTcpStreamTimeoutInput()}
                </td>
                <td style={{ textAlign: 'center' }}>
                  {key in editingFields ? (
                    <Button size="sm" color="danger" onClick={() => handleCancel(key)} style={{ border: 'none' }} disabled={isSaving}>
                      <i className="ri-close-line"></i>
                    </Button>
                  ) : (
                    <Button size="sm" color="info" onClick={() => handleEdit(key)} style={{ border: 'none' }} disabled={isSaving}>
                      <i className="ri-edit-line"></i>
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </React.Fragment>
  );
};

export default TCPReassConf;
