import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Input, Button, Spinner, Row, Col, Form, FormGroup, Label, Nav, NavItem, UncontrolledTooltip } from 'reactstrap';
import { toast } from 'react-toastify';
import { buttonStyles } from '../CommonStyle';
import SimpleBar from 'simplebar-react';
import 'react-toastify/dist/ReactToastify.css';
import 'simplebar-react/dist/simplebar.min.css';
import axios from 'axios';
import { PRO_GET_ACL_RULE_URL, PRO_ADD_ACL_RULE_URL, PRO_UPDATE_ACL_RULE_URL, PRO_DELETE_ACL_RULE_URL } from '../../../../helpers/url_helper';
import { RiAddLine, RiRefreshLine, RiSaveLine, RiCloseLine } from 'react-icons/ri';
import { RiBrush2Line } from 'react-icons/ri';
import Select from 'react-select';

const ACLGroupForm = ({ groupid }) => {
  const deviceId = useParams().id;
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('config');
  const [isLoading, setIsLoading] = useState(false);
  const [ruleType, setRuleType] = useState('l2');
  const [ruleId, setRuleId] = useState('');
  const [formData, setFormData] = useState({});
  const [initialFormData, setInitialFormData] = useState({});
  const [groupData, setGroupData] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedRuleTypes, setSelectedRuleTypes] = useState([]);
  const [combinedRules, setCombinedRules] = useState([]);

  useEffect(() => {
    fetchGroupData();
  }, [groupid]);

  const fetchGroupData = async () => {
    try {
      const response = await axios.post(PRO_GET_ACL_RULE_URL, {
        deviceId,
        group: groupid
      });

      setGroupData(response);

    } catch (error) {
      console.error('Error fetching group data:', error);
    }
  };

  const handleDelete = async (index) => {
    try {
      const response = await axios.post(PRO_DELETE_ACL_RULE_URL, {
        deviceId,
        group: groupid,
        index
      });
      if (response?.statusCode === 200) {
        toast.success(response?.message || 'Rule deleted successfully');
        fetchGroupData();
      } else {
        toast.error(response?.message || 'Failed to delete rule');
      }
    } catch (error) {
      toast.error('Failed to delete rule');
    }
  };

  const handleEdit = (rule, index) => {
    setIsEdit(true);
    setRuleId(index);
    setRuleType(rule['Rule Type']);
    setFormData(rule['Rule Cfg']);
    setInitialFormData(rule['Rule Cfg']);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setFormData({});
    setInitialFormData({});
    setRuleId('');
    setRuleType('l2');
    setIsEdit(false);
  };

  const handleResetType = (typeValue) => {
    const fieldsToReset = RULE_TYPE_FIELDS[typeValue] || [];
    const fieldNames = fieldsToReset.map(field => field.name);
    
    const newFormData = { ...formData };
    fieldNames.forEach(fieldName => {
      delete newFormData[fieldName];
    });
    
    setFormData(newFormData);
  };

  const handleGlobalReset = () => {
    setFormData({});
    if (ruleType === 'combined') {
      setCombinedRules([]);
      setSelectedRuleTypes([]);
    }
  };

  const RULE_TYPES = [
    { value: 'l2', label: 'L2' },
    { value: 'tuple4', label: 'Tuple 4' },
    { value: 'tuple6', label: 'Tuple 6' },
    { value: 'ipset4', label: 'IPSET 4' },
    { value: 'ipset6', label: 'IPSET 6' },
    { value: 'packet_type', label: 'Packet Type' },
    { value: 'imsi', label: 'IMSI' },
    { value: 'url', label: 'URL' },
    { value: 'tcpflag', label: 'TCP Flag' },
    { value: 'regex', label: 'Regex' },
    { value: 'combined', label: 'Combined' }
  ];

  const RULE_TYPE_OPTIONS = RULE_TYPES.map(type => ({
    value: type.value,
    label: type.label
  }));

  const RULE_TYPE_FIELDS = {
    l2: [
      { name: 'Destination Mac', type: 'text', placeholder: 'Ex: 2001:db8:85a3::8a2e:370:1' },
      { name: 'Source Mac', type: 'text', placeholder: 'Ex: 2001:db8:85a3::8a2e:370:09' },
      { name: 'Ether Type', type: 'text', placeholder: 'Ex: 0x8100' },
      { name: 'Vlan L1', type: 'number', min: 0, max: 4095 },
      { name: 'Vlan L2', type: 'number', min: 0, max: 4095 },
      { name: 'Vlan L3', type: 'number', min: 0, max: 4095 },
      { name: 'Vlan L4', type: 'number', min: 0, max: 4095 }
    ],
    ipset4: [
      { name: 'Source Ip', type: 'text', placeholder: 'Ex: 116.79.219.78' },
      { name: 'Source Port', type: 'number', min: 0, max: 65535 },
      { name: 'Proto', type: 'number', min: 0, max: 255 },
      { name: 'Destination Ip', type: 'text', placeholder: 'Ex: 2.2.2.2' },
      { name: 'Destination Port', type: 'number', min: 0, max: 65535 }
    ],
    ipset6: [
      { name: 'Source Ip', type: 'text', placeholder: 'Ex: 2001:0db8:85a3:0000:0000:8a2e:0370:7334' },
      { name: 'Source Port', type: 'number', min: 0, max: 65535 },
      { name: 'Proto', type: 'number', min: 0, max: 255 },
      { name: 'Destination Ip', type: 'text', placeholder: 'Ex: 2001:0db8:85a3:0000:0000:8a2e:0370:7331' },
      { name: 'Destination Port', type: 'number', min: 0, max: 65535 }
    ],
    tuple4: [
      { name: 'Source Ip', type: 'text', placeholder: 'Ex: 192.168.2.0' },
      { name: 'Source Ip Mask', type: 'number', min: 0, max: 32 },
      { name: 'Source Port Min', type: 'number', min: 0, max: 65535 },
      { name: 'Source Port Max', type: 'number', min: 0, max: 65535 },
      { name: 'Destination Ip', type: 'text', placeholder: 'Ex: 192.168.1.0' },
      { name: 'Destination Ip Mask', type: 'number', min: 0, max: 32 },
      { name: 'Destination Port Min', type: 'number', min: 0, max: 65535 },
      { name: 'Destination Port Max', type: 'number', min: 0, max: 65535 },
      { name: 'Proto Min', type: 'number', min: 0, max: 255 },
      { name: 'Proto Max', type: 'number', min: 0, max: 255 },
      { name: 'Vlan Min', type: 'number', min: 0, max: 4095 },
      { name: 'Vlan Max', type: 'number', min: 0, max: 4095 }
    ],
    tuple6: [
      { name: 'Source Ip', type: 'text', placeholder: 'Ex: 192:168::2:0' },
      { name: 'Source Ip Mask', type: 'number', min: 0, max: 32 },
      { name: 'Source Port Min', type: 'number', min: 0, max: 65535 },
      { name: 'Source Port Max', type: 'number', min: 0, max: 65535 },
      { name: 'Destination Ip', type: 'text', placeholder: 'Ex: 192:168::1:0' },
      { name: 'Destination Ip Mask', type: 'number', min: 0, max: 32 },
      { name: 'Destination Port Min', type: 'number', min: 0, max: 65535 },
      { name: 'Destination Port Max', type: 'number', min: 0, max: 65535 },
      { name: 'Proto Min', type: 'number', min: 0, max: 255 },
      { name: 'Proto Max', type: 'number', min: 0, max: 255 },
      { name: 'Vlan Min', type: 'number', min: 0, max: 4095 },
      { name: 'Vlan Max', type: 'number', min: 0, max: 4095 }
    ],
    packet_type: [
      {
        name: 'Packet Type',
        type: 'select',
        options: [
          'gtpv1-cdr', 'gtpv2-cdr', 'n11-cdr', 'n2-cdr', 'gtpu-bear', 'ggsn-bear',
          'gtpu', 'n3', 's1-u', 'gn-u', 'gtpv0', 'gtpv1', 'gtpv2',
          'http2', 'sip', 'rtp', 'rtcp', 'diameter', 'sgsap', 's1ap'
        ]
      }
    ],
    imsi: [
      { name: 'Imsi', type: 'text', placeholder: 'Ex: 431' }
    ],
    url: [
      { name: 'Url', type: 'text', placeholder: 'Ex: https://eci.com' },
      { name: 'Host', type: 'text', placeholder: 'Ex: 1.1.1.1' }
    ],
    tcpflag: [
      { name: 'Flags', type: 'text', placeholder: 'Ex: syn,fin,rst' },
      { name: 'Payload Lenth', type: 'text', placeholder: 'Ex: 3' }
    ],
    regex: [
      { name: 'regex', type: 'text', placeholder: 'Ex: "abc","def","hij"' },
      { name: 'Search Area', type: 'text', placeholder: 'Ex: [60,100],[120-200],[250-300]' },
      { name: 'Search Type', type: 'select', options: ['full_packet', 'solid_window', 'float_window'] },
      { name: 'Search Start Type', type: 'select', options: ['from_l2_load', 'from_l3_load', 'from_l4_load'] },
      { name: 'Combined Regex', type: 'text', placeholder: 'Ex: 1&3' },
      { name: 'Regex', type: 'text', placeholder: 'Ex: 1,3' }
    ]
  };

  const handleRuleTypeChange = (e) => {
    if (!isEdit) {
      const newType = e.target.value;
      setRuleType(newType);
      setFormData({});

      if (newType === 'combined') {
        setSelectedRuleTypes([]);
        setCombinedRules([]);
      }
    }
  };

  const handleCombinedTypeChange = (selected) => {
    setSelectedRuleTypes(selected || []);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const hasChanges = () => {
    if (!isEdit) return true;
    return JSON.stringify(formData) !== JSON.stringify(initialFormData);
  };

  const isFormValid = () => {
    if (!ruleId.trim()) return false;

    if (ruleType === 'combined') {
      if (!selectedRuleTypes.length) return false;
      return hasFormData(formData);
    }
    return hasFormData(formData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!ruleId.trim()) {
      toast.error('Please enter a Rule ID');
      return;
    }

    if (ruleType === 'combined' && !selectedRuleTypes.length) {
      toast.error('Please select at least one rule type');
      return;
    }

    setIsLoading(true);
    try {
      let payload;

      if (ruleType === 'combined') {
        const currentTypeData = selectedRuleTypes.length > 0 ? {
          "Rule Cfg": formData,
          "Rule Type": selectedRuleTypes[selectedRuleTypes.length - 1].value
        } : null;

        const finalRules = currentTypeData ? [...combinedRules, currentTypeData] : combinedRules;

        payload = {
          deviceId,
          isUpdate: isEdit ? "true" : "false",
          AclGroups: {
            [groupid]: {
              Rules: {
                [ruleId]: {
                  "Rule Cfg": finalRules,
                  "Rule Type": "combined"
                }
              }
            }
          }
        };
      } else {
        payload = {
          deviceId,
          isUpdate: isEdit ? "true" : "false",
          AclGroups: {
            [groupid]: {
              Rules: {
                [ruleId]: {
                  "Rule Cfg": formData,
                  "Rule Type": ruleType
                }
              }
            }
          }
        };
      }

      const url = isEdit ? PRO_UPDATE_ACL_RULE_URL : PRO_ADD_ACL_RULE_URL;
      const response = await axios.post(url, payload);

      if (response?.statusCode === 200) {
        toast.success(response?.message || `Rule ${isEdit ? 'updated' : 'added'} successfully`);
        handleCloseForm();
        fetchGroupData();
      } else {
        toast.error(response?.message || `Failed to ${isEdit ? 'update' : 'add'} rule`);
      }
    } catch (error) {
      toast.error(`Failed to ${isEdit ? 'update' : 'add'} rule`);
    } finally {
      setIsLoading(false);
    }
  };

  const hasFormData = (data) => {
    return Object.keys(data).length > 0 && Object.values(data).some(value => value !== '');
  };

  const hasTypeFormData = (typeValue) => {
    const fieldsToCheck = RULE_TYPE_FIELDS[typeValue] || [];
    const fieldNames = fieldsToCheck.map(field => field.name);
    
    return fieldNames.some(fieldName => {
      const value = formData[fieldName];
      return value !== undefined && value !== '';
    });
  };

  const renderFormFields = () => {
    if (ruleType === 'combined') {
      return (
        <>
          {selectedRuleTypes.map((type, index) => (
            <div key={index} className="position-relative border p-3 mb-3 mt-3">
              <div
                style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '10px',
                  background: 'white',
                  padding: '0 5px'
                }}
              >
                <span style={{
                  color: '#0d6efd',
                  fontWeight: '500'
                }}>
                  <strong>{type.label}</strong>
                </span>
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '10px',
                  background: 'white',
                  padding: '0 5px'
                }}
              >
                <Button
                  id={`resetBtn${index}`}
                  onClick={() => handleResetType(type.value)}
                  disabled={!hasTypeFormData(type.value)}
                  style={{
                    ...buttonStyles.base,
                    background: '#fff3cd',
                    border: '1px solid #ffc107',
                    color: '#ffc107',
                    opacity: !hasTypeFormData(type.value) ? 0.6 : 1
                  }}
                >
                  <RiBrush2Line style={{ fontSize: '14px' }} />
                </Button>
                <UncontrolledTooltip placement="bottom" target={`resetBtn${index}`}>
                  Reset {type.label} Fields
                </UncontrolledTooltip>
              </div>

              {renderTypeSpecificFields(type.value)}

            </div>
          ))}

          {combinedRules.length > 0 && (
            <div className="mt-4">

              {combinedRules.map((rule, index) => (
                <div key={index} className="position-relative border p-3 mb-2">
                  <div
                    style={{
                      position: 'absolute',
                      top: '-12px',
                      left: '10px',
                      background: 'white',
                      padding: '0 5px'
                    }}
                  >
                    <span style={{
                      color: '#0d6efd',
                      fontWeight: '500'
                    }}>
                      {RULE_TYPES.find(t => t.value === rule["Rule Type"])?.label}
                    </span>
                  </div>
                  <pre>{JSON.stringify(rule["Rule Cfg"], null, 2)}</pre>
                </div>
              ))}
            </div>
          )}
        </>
      );
    }

    return (
      <div>

        {renderTypeSpecificFields(ruleType)}

      </div>
    );
  };

  const renderTypeSpecificFields = (type) => {
    const fields = RULE_TYPE_FIELDS[type];
    if (!fields) return null;

    return (
      <Row>
        {fields.map(field => (
          <Col md={3} key={field.name} className="mb-1">
            <FormGroup>
              <Label>{field.name}</Label>
              {field.type === 'select' ? (
                <Input
                  type="select"
                  value={formData[field.name] || ''}
                  onChange={(e) => handleInputChange(field.name, e.target.value)}
                >
                  <option value="">Select {field.name}</option>
                  {field.options.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </Input>
              ) : (
                <Input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleInputChange(field.name, e.target.value)}
                  min={field.min}
                  max={field.max}
                  onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                />
              )}
            </FormGroup>
          </Col>
        ))}
      </Row>
    );
  };

  const renderContent = () => {
    return (
      <div>
        <div className="d-flex justify-content-end align-items-center mb-3">
          <div className="d-flex align-items-center me-3">
            <Button
              style={{
                ...buttonStyles.base,
                background: activeTab === 'config' ? '#f0f7ff' : 'transparent',
                border: `1px solid ${activeTab === 'config' ? '#0d6efd' : '#e0e0e0'}`,
                color: activeTab === 'config' ? '#0d6efd' : '#666',
                fontWeight: activeTab === 'config' ? '500' : '400'
              }}
              onClick={() => setActiveTab('config')}
            >
              Config
            </Button>
            <div className="mx-2" style={{ width: '1px', height: '24px', background: '#e0e0e0' }}></div>
            <Button
              style={{
                ...buttonStyles.base,
                background: activeTab === 'stats' ? '#f0f7ff' : 'transparent',
                border: `1px solid ${activeTab === 'stats' ? '#0d6efd' : '#e0e0e0'}`,
                color: activeTab === 'stats' ? '#0d6efd' : '#666',
                fontWeight: activeTab === 'stats' ? '500' : '400'
              }}
              onClick={() => setActiveTab('stats')}
            >
              Stats
            </Button>
          </div>

          <div className="d-flex align-items-center gap-2">
            <Button
              id="refreshBtn"
              onClick={fetchGroupData}
              disabled={isLoading}
              style={{
                width: '28px',
                height: '28px',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '4px',
                background: '#e6f3ff',
                border: '1px solid #0d6efd',
                color: '#0d6efd'
              }}
            >
              <RiRefreshLine style={{ fontSize: '14px' }} />
            </Button>
            <UncontrolledTooltip placement="bottom" target="refreshBtn">
              Refresh Rules
            </UncontrolledTooltip>

            {!showForm && activeTab === 'config' && (
              <>
                <Button
                  id="addRuleBtn"
                  onClick={() => setShowForm(true)}
                  style={{
                    width: '28px',
                    height: '28px',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '4px',
                    background: '#e6f3ff',
                    border: '1px solid #0d6efd',
                    color: '#0d6efd'
                  }}
                >
                  <RiAddLine style={{ fontSize: '14px' }} />
                </Button>
                <UncontrolledTooltip placement="bottom" target="addRuleBtn">
                  Add New Rule
                </UncontrolledTooltip>
              </>
            )}

            {showForm && activeTab === 'config' && (
              <>
                <Button
                  id={isEdit ? "updateRuleBtn" : "saveRuleBtn"}
                  onClick={handleSubmit}
                  disabled={isLoading || (isEdit && !hasChanges()) || !isFormValid()}
                  style={{
                    width: '28px',
                    height: '28px',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '4px',
                    background: '#e6fff0',
                    border: '1px solid #10b981',
                    color: '#10b981',
                    opacity: isLoading || (isEdit && !hasChanges()) || !isFormValid() ? 0.6 : 1
                  }}
                >
                  {isLoading ? (
                    <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                  ) : (
                    <RiSaveLine style={{ fontSize: '14px' }} />
                  )}
                </Button>
                <UncontrolledTooltip placement="bottom" target={isEdit ? "updateRuleBtn" : "saveRuleBtn"}>
                  {isEdit ? "Update Rule" : "Save Rule"}
                </UncontrolledTooltip>

                <Button
                  id="globalResetBtn"
                  onClick={handleGlobalReset}
                  disabled={!hasFormData(formData) && (!ruleType === 'combined' || combinedRules.length === 0)}
                  style={{
                    width: '28px',
                    height: '28px',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '4px',
                    background: '#fff3cd',
                    border: '1px solid #ffc107',
                    color: '#ffc107',
                    opacity: (!hasFormData(formData) && (!ruleType === 'combined' || combinedRules.length === 0)) ? 0.6 : 1
                  }}
                >
                  <RiBrush2Line style={{ fontSize: '14px' }} />
                </Button>
                <UncontrolledTooltip placement="bottom" target="globalResetBtn">
                  Reset All Fields
                </UncontrolledTooltip>

                <Button
                  id="closeFormBtn"
                  onClick={handleCloseForm}
                  disabled={isLoading}
                  style={{
                    width: '28px',
                    height: '28px',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '4px',
                    background: '#ffe6e6',
                    border: '1px solid #dc3545',
                    color: '#dc3545'
                  }}
                >
                  <RiCloseLine style={{ fontSize: '14px' }} />
                </Button>
                <UncontrolledTooltip placement="bottom" target="closeFormBtn">
                  Cancel
                </UncontrolledTooltip>

              </>
            )}
          </div>
        </div>

        {activeTab === 'config' && (
          <>
            {showForm && (
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={3}>
                    <FormGroup>
                      <Label>Rule ID</Label>
                      <Input
                        type="text"
                        value={ruleId}
                        onChange={e => setRuleId(e.target.value)}
                        required
                        placeholder="Enter Rule ID"
                        disabled={isEdit}
                      />
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label>Rule Type</Label>
                      <Input
                        type="select"
                        value={ruleType}
                        onChange={handleRuleTypeChange}
                        required
                        disabled={isEdit}
                      >
                        {RULE_TYPES.map(type => (
                          <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                      </Input>
                    </FormGroup>
                  </Col>


                  {ruleType === 'combined' && (
                    <Col md={5}>
                      <FormGroup>
                        <Label>Select Rule Types</Label>
                        <Select
                          isMulti
                          value={selectedRuleTypes}
                          options={RULE_TYPE_OPTIONS.filter(opt => opt.value !== 'combined')}
                          onChange={handleCombinedTypeChange}
                          className="basic-multi-select"
                          classNamePrefix="select"
                        />
                      </FormGroup>
                    </Col>

                  )}

                </Row>

                <SimpleBar style={{ maxHeight: 'calc(100vh - 250px)' }}>
                  {renderFormFields()}
                </SimpleBar>
              </Form>
            )}

            {groupData && groupData.Rules && (
              <div className="mt-4">
                <h5>Existing Rules</h5>
                {Object.entries(groupData.Rules).map(([index, rule]) => (
                  <div key={index} className="border p-3 mb-2 d-flex justify-content-between align-items-center">
                    <div>
                      <strong>Rule {index}</strong> - Type: {rule['Rule Type']}
                    </div>
                    <div className="d-flex gap-2">
                      <Button
                        id={`editBtn${index}`}
                        onClick={() => handleEdit(rule, index)}
                        style={{
                          width: '28px',
                          height: '28px',
                          padding: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '4px',
                          background: '#e6f3ff',
                          border: '1px solid #0d6efd',
                          color: '#0d6efd'
                        }}
                      >
                        <i className="ri-edit-line" style={{ fontSize: '14px' }} />
                      </Button>
                      <UncontrolledTooltip placement="bottom" target={`editBtn${index}`}>
                        Edit Rule
                      </UncontrolledTooltip>

                      <Button
                        id={`deleteBtn${index}`}
                        onClick={() => handleDelete(index)}
                        style={{
                          width: '28px',
                          height: '28px',
                          padding: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '4px',
                          background: '#ffe6e6',
                          border: '1px solid #dc3545',
                          color: '#dc3545'
                        }}
                      >
                        <i className="ri-delete-bin-line" style={{ fontSize: '14px' }} />
                      </Button>
                      <UncontrolledTooltip placement="bottom" target={`deleteBtn${index}`}>
                        Delete Rule
                      </UncontrolledTooltip>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'stats' && (
          <div>Stats Content</div>
        )}
      </div>
    );
  };

  return (
    <div>
      <div className="p-4">
        {renderContent()}
      </div>

    </div>
  );
};

export default ACLGroupForm;
