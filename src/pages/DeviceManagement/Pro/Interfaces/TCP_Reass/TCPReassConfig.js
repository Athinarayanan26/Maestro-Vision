import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Card, CardBody, Input, Spinner} from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_TCP_REASSEMBLY_CONFIG, UPDATE_TCP_REASSEMBLY_CONFIG } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';

const TCPReassConf = React.forwardRef(function TCPReassConf({ searchTerm }, ref) {
  const [tcpReassInfo, setTcpReassInfo] = useState({
    max_pkt_num: '',
    tcp_session_timeout: '',
    tcp_stream_timeout: '', 
    bidirect_reass_enable: 0,
    find_in_adjust_cache_enable: 0,
    first_cache_num: ''
  });
  const [editingFields, setEditingFields] = useState({});
  const [validationErrors, setValidationErrors] = useState({});
  const { id: deviceIpAddress } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const [openPopover, setOpenPopover] = useState('');

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openPopover &&
        !event.target.closest('.popover') &&
        !event.target.closest('button')) {
        setOpenPopover('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openPopover]);

  const validationRules = {
    max_pkt_num: { label: "Max Pkt Num (0-100)", defaultValue: "50", min: 0, max: 100 },
    tcp_session_timeout: { label: "Tcp Session Timeout (0-120)", defaultValue: "20", min: 0, max: 120 },
    tcp_stream_timeout: { label: "Tcp Stream Timeout (0-120)", defaultValue: "20", min: 0, max: 120 },
    bidirect_reass_enable: { label: "Bidirect Reass Enable ", defaultValue: "0", min: 0, max: 1 },
    find_in_adjust_cache_enable: { label: "Find In Adjust Cache Enable ", defaultValue: "0", min: 0, max: 1 },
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

      setEditingFields({});
      setHasChanges(false);

      const mappedData = {
        max_pkt_num: response["Max Pkt Num"]?.toString() || '',
        tcp_session_timeout: response["Tcp Session Timeout"]?.toString() || '',
        tcp_stream_timeout: response["Tcp Stream Timeout"]?.toString() || '',
        bidirect_reass_enable: response["Bidirect Reass Enable"] === 1 ? 1 : 0,
        find_in_adjust_cache_enable: response["Find In Adjust Cache Enable"] === 1 ? 1 : 0,
        first_cache_num: response["First Cache Num"]?.toString() || ''
      };

      setTcpReassInfo(mappedData);
      setValidationErrors({});
    } catch (error) {
      console.error('Error fetching TCP Reass info:', error);
      setTcpReassInfo({
        max_pkt_num: '',
        tcp_session_timeout: '',
        tcp_stream_timeout: '',
        bidirect_reass_enable: 0,
        find_in_adjust_cache_enable: 0,
        first_cache_num: ''
      });
      setEditingFields({});
      setValidationErrors({});
    } finally {
      setIsLoading(false);
    }
  };

  const validateField = (key, value) => {
    const rule = validationRules[key];
    if (!rule) return true;

    if (rule.min !== undefined && rule.max !== undefined) {
      const numValue = parseInt(value);
      return !isNaN(numValue) && numValue >= rule.min && numValue <= rule.max;
    }
    return true;
  };

  const handleInputChange = (key, value) => {
    const parsedValue = parseInt(value);
    setEditingFields(prevState => ({
      ...prevState,
      [key]: isNaN(parsedValue) ? value : parsedValue
    }));

    setValidationErrors(prevState => ({
      ...prevState,
      [key]: !validateField(key, value)
    }));

    setHasChanges(true);
  };

  const handleSubmitAll = async () => {
    setIsSaving(true);
    try {
      const hasErrors = Object.entries(editingFields).some(([key, value]) => !validateField(key, value));
      if (hasErrors) {
        toast.error("Please fix validation errors before submitting", { toastId: "validation-error", pauseOnFocusLoss: false });
        return;
      }

      const mappedFields = {};
      Object.entries(editingFields).forEach(([key, value]) => {
        if (value !== tcpReassInfo[key]) {
          switch(key) {
            case 'max_pkt_num':
              mappedFields["Max Pkt Num"] = parseInt(value);
              break;
            case 'tcp_session_timeout':
              mappedFields["Tcp Session Timeout"] = parseInt(value);
              break;
            case 'tcp_stream_timeout':
              mappedFields["Tcp Stream Timeout"] = parseInt(value);
              break;
            case 'bidirect_reass_enable':
              mappedFields["Bidirect Reass Enable"] = parseInt(value);
              break;
            case 'find_in_adjust_cache_enable':
              mappedFields["Find In Adjust Cache Enable"] = parseInt(value);
              break;
            case 'first_cache_num':
              mappedFields["First Cache Num"] = parseInt(value);
              break;
          }
        }
      });

      if (Object.keys(mappedFields).length === 0) {
        toast.info("No changes to save", { toastId: "no-changes", pauseOnFocusLoss: false });
        setIsSaving(false);
        return;
      }

      const payload = {
        deviceId: deviceIpAddress,
        isUpdate: true,
        ...mappedFields
      };

      const response = await axios.post(UPDATE_TCP_REASSEMBLY_CONFIG, payload);
      if (response?.statusCode === 200) {
        toast.success("Configuration updated successfully", { toastId: "update-success", pauseOnFocusLoss: false });
        setEditingFields({});
        setHasChanges(false);
        fetchTCPReassInfo();
      } else {
        const errorMessage = response?.message || "Failed to update configuration";
        toast.error(errorMessage, { toastId: "update-error", pauseOnFocusLoss: false });
        fetchTCPReassInfo();
      }
    } catch (error) {
      console.error("Error updating fields:", error);
      toast.error("Failed to update configuration", { toastId: "update-error", pauseOnFocusLoss: false });
      fetchTCPReassInfo();
    } finally {
      setIsSaving(false);
    }
  };

  React.useImperativeHandle(ref, () => ({
    handleSubmitAll,
    hasEditingFields: hasChanges,
    fetchTcpReassConfig: fetchTCPReassInfo
  }));

  if (isLoading) {
    return (
      <Card>
        <CardBody className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
          <Spinner color="primary" />
        </CardBody>
      </Card>
    );
  }

  const renderField = (key) => {
    const toggleFields = ['bidirect_reass_enable', 'find_in_adjust_cache_enable'];

    if (toggleFields.includes(key)) {
      return (
        <div className="form-check form-switch">
          <Input
            type="switch"
            className="form-check-input"
            checked={editingFields[key] !== undefined ? 
              parseInt(editingFields[key]) === 1 : 
              parseInt(tcpReassInfo[key]) === 1}
            onChange={(e) => handleInputChange(key, e.target.checked ? "1" : "0")}
            disabled={isSaving}
            style={{
              width: '40px',
              height: '20px',
              cursor: 'pointer'
            }}
          />
        </div>
      );
    }

    return (
      <Input
        type="number"
        value={editingFields[key] ?? tcpReassInfo[key]}
        onChange={(e) => handleInputChange(key, e.target.value)}
        disabled={isSaving}
        placeholder={`default: ${validationRules[key]?.defaultValue}`}
        min={validationRules[key]?.min}
        max={validationRules[key]?.max}
        invalid={validationErrors[key]}
        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
        style={inputStyle}
      />
    );
  };

  const inputStyle = {
    width: '120px',
    height: '35px',
    borderRadius: '6px',
    fontSize: '0.9rem',
    border: '1px solid #dee2e6',
    transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out'
  };

  const labelStyle = {
    fontSize: '0.9rem',
    color: '#495057',
    fontWeight: '500',
    marginBottom: '8px'
  };

  return (
    <div className="p-3">
      <div className="mb-4">
        <div className="row g-4">
          {Object.keys(validationRules).map((key) => (
            <div key={key} className="col-md-4">
              <div className="d-flex flex-column">
                <label className="form-label" style={labelStyle}>
                  {validationRules[key]?.label || key}
                </label>
                <div className="d-flex align-items-center gap-2">
                  {isLoading ? <Spinner size="sm" color="primary" /> : renderField(key)}
                  {validationErrors[key] && (
                    <small className="text-danger" style={{ fontSize: '0.75rem' }}>
                      ({validationRules[key]?.min}-{validationRules[key]?.max})
                    </small>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default TCPReassConf;
