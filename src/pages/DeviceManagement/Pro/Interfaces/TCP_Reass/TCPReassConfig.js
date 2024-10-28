import React, { useState, useEffect,useRef } from 'react';
import axios from 'axios';
import { Card, CardBody, Input, Table, Spinner, Button, FormFeedback,Popover,PopoverBody,UncontrolledTooltip } from 'reactstrap';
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

  const [filters, setFilters] = useState({
    field: '',
    value: ''
  });
  const [openPopover, setOpenPopover] = useState('');
  
  // Add refs for filter buttons
  const fieldFilterRef = useRef(null);
  const valueFilterRef = useRef(null);

  // Add filter handling functions
  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const togglePopover = (field) => {
    setOpenPopover(openPopover === field ? '' : field);
  };

  // Add click outside handler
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
        max_pkt_num: parseInt(response["Max Pkt Num"] || validationRules.max_pkt_num.defaultValue),
        tcp_session_timeout: parseInt(response["Tcp Session Timeout"] || validationRules.tcp_session_timeout.defaultValue),
        tcp_stream_timeout: parseInt(response["Tcp Stream Timeout"] || validationRules.tcp_stream_timeout.defaultValue),
        bidirect_reass_enable: parseInt(response["Bidirect Reass Enable"] || validationRules.bidirect_reass_enable.defaultValue),
        find_in_adjust_cache_enable: parseInt(response["Find In Adjust Cache Enable"] || validationRules.find_in_adjust_cache_enable.defaultValue),
        first_cache_num: parseInt(response["First Cache Num"] || validationRules.first_cache_num.defaultValue)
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
        finalFields[key] = parseInt(editingFields[key] || validationRules[key].defaultValue);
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
          if (value === parseInt(validationRules[key].defaultValue) && !editingFields[key]) {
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
  .filter(([key, value]) => {
    // Check if matches field filter
    const fieldMatch = filters.field ? 
      (validationRules[key]?.label || key).toLowerCase().includes(filters.field.toLowerCase()) : 
      true;

    // Check if matches value filter
    const valueMatch = filters.value ? 
      value.toString().toLowerCase().includes(filters.value.toLowerCase()) : 
      true;

    // Check if matches search term
    const searchMatch = searchTerm ? 
      key.toLowerCase().includes(searchTerm.toLowerCase()) ||
      value.toString().toLowerCase().includes(searchTerm.toLowerCase()) : 
      true;

    return fieldMatch && valueMatch && searchMatch;
  })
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

  const cardStyle = {
    boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
    borderRadius: '8px',
    border: 'none'
  };

  const inputStyle = {
    width: '120px',
    height: '35px',
    borderRadius: '6px',
    fontSize: '0.9rem',
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out'
  };

  const labelStyle = {
    fontSize: '0.9rem',
    color: '#495057',
    fontWeight: '500',
    marginBottom: '8px'
  };

  const searchInputStyle = {
    maxWidth: '300px',
    marginBottom: '20px',
    borderRadius: '6px',
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6'
  };

  const buttonStyle = {
    borderRadius: '6px',
    padding: '6px 16px',
    fontWeight: '500',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)' 
  };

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
        onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
        style={inputStyle}
      />
    );
  };

  return (
    <div className="p-3">
     
        <div className="mb-4">
    
          
          <div className="row g-4">
            {filteredEntries.map(([key, value]) => (
              <div key={key} className="col-md-4">
                <div className="d-flex flex-column">
                  <label className="form-label" style={labelStyle}>
                    {validationRules[key]?.label || key}
                  </label>
                  <div className="d-flex align-items-center gap-2">
                    {renderField(key)}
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

        <div className="d-flex justify-content-end gap-2 mt-4">
        {hasEditingFields && (
  <>
    <Button 
      id="saveChangesBtn"
      onClick={handleSubmitAll} 
      disabled={isSaving}
      style={{
        height: '28px',
        padding: '0 10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        borderRadius: '4px',
        background: '#e6fff0',
        border: '1px solid #10b981',
        color: '#10b981',
        marginRight: '0px',
        fontSize: '13px',
        fontWeight: '500'
      }}
    >
      {isSaving ? (
        <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
      ) : (
        <>
          <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
          <span>Save</span>
        </>
      )}
    </Button>
    <UncontrolledTooltip placement="bottom" target="saveChangesBtn">
      Save Changes
    </UncontrolledTooltip>

    <Button 
      id="cancelChangesBtn"
      onClick={handleCancelAll} 
      disabled={isSaving}
      style={{
        height: '28px',
        padding: '0 10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        borderRadius: '4px',
        background: '#ffe6e6',
        border: '1px solid #ef4444',
        color: '#ef4444',
        fontSize: '13px',
        fontWeight: '500'
      }}
    >
      <i className="ri-close-line" style={{ fontSize: '14px' }}></i>
      <span>Cancel</span>
    </Button>
    <UncontrolledTooltip placement="bottom" target="cancelChangesBtn">
      Cancel Changes
    </UncontrolledTooltip>
  </>
)}
        </div>

    </div>
  );
};

export default TCPReassConf;
