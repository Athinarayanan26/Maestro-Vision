import React, { useState } from 'react';
import { Row, Col, Button, Input, UncontrolledTooltip, Nav, NavItem, NavLink, TabContent, TabPane, FormFeedback, Spinner } from 'reactstrap';
import { RiAddLine, RiDeleteBin6Line, RiRefreshLine } from 'react-icons/ri';
import classnames from 'classnames';

const ACLGroupCombined = ({ groupid, addRuleData, deviceId ,payload, onPayloadChange}) => {
    const [ruleConfigs, setRuleConfigs] = useState([{ ruleType: '', id: addRuleData.values?.rule_ids }]);
    const [activeTab, setActiveTab] = useState('0');
    const [payload, setPayload] = useState({});
    const [ruleFormData, setRuleFormData] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const AVAILABLE_RULE_TYPES = [
        { value: 'l2', label: 'L2' },
        { value: 'tuple4', label: 'Tuple 4' },
        { value: 'tuple6', label: 'Tuple 6' },
        { value: 'ipset4', label: 'IPSET 4' },
        { value: 'ipset6', label: 'IPSET 6' },
        { value: 'packet_type', label: 'Packet Type' },
        { value: 'imsi', label: 'IMSI' },
        { value: 'url', label: 'URL' },
        { value: 'tcpflag', label: 'TCPFLAG' },
        { value: 'regex', label: 'Regex' }
    ];

    const RULE_TYPE_FIELDS = {
        tuple4: [
            { name: 'Dip', type: 'text', placeholder: 'Enter Destination IP' },
            { name: 'Dip Mask', type: 'number', min: 0, max: 32 },
            { name: 'Dport Max', type: 'number', min: 0, max: 65535 },
            { name: 'Dport Min', type: 'number', min: 0, max: 65535 },
            { name: 'Proto Max', type: 'number', min: 0, max: 255 },
            { name: 'Proto Min', type: 'number', min: 0, max: 255 },
            { name: 'Sip', type: 'text', placeholder: 'Enter Source IP' },
            { name: 'Sip Mask', type: 'number', min: 0, max: 32 },
            { name: 'Sport Max', type: 'number', min: 0, max: 65535 },
            { name: 'Sport Min', type: 'number', min: 0, max: 65535 },
            { name: 'Vlan Max', type: 'number', min: 0, max: 4095 },
            { name: 'Vlan Min', type: 'number', min: 0, max: 4095 }
        ],
        l2: [
            { name: 'Dmac', type: 'text', placeholder: 'Enter Destination MAC' },
            { name: 'Ether Type', type: 'text', placeholder: 'Enter Ether Type' },
            { name: 'Smac', type: 'text', placeholder: 'Enter Source MAC' },
            { name: 'Vlan L1', type: 'number', min: 0, max: 4095 },
            { name: 'Vlan L2', type: 'number', min: 0, max: 4095 },
            { name: 'Vlan L3', type: 'number', min: 0, max: 4095 },
            { name: 'Vlan L4', type: 'number', min: 0, max: 4095 }
        ],
        packet_type: [
            { name: 'Packet Type', type: 'select', options: ['vxlan', 'tcp', 'udp'] }
        ]
    };

    const updateParentFormValues = (configs) => {
        const payload = {
            deviceId: deviceId,
            isUpdate: "false", 
            aclGroups: {
                [groupid]: {
                    rules: {
                        [addRuleData.values?.rule_ids]: {
                            "Rule Type": "combined",
                            "Rule Cfg": configs.map(rule => ({
                                "Rule Type": rule.ruleType,
                                "Rule Cfg": ruleFormData[addRuleData.values?.rule_ids] || {}
                            }))
                        }
                    }
                }
            }
        };

        onPayloadChange(payload);

        if (addRuleData && addRuleData.setFieldValue) {
            addRuleData.setFieldValue('rulecombined', JSON.stringify(payload));
        }
    };

    const addNewRule = () => {
        const hasEmptyRule = ruleConfigs.some(rule => !rule.ruleType);
        
        if (!hasEmptyRule && ruleConfigs.length < 10) {
            const newConfigs = [...ruleConfigs, { ruleType: '', id: addRuleData.values?.rule_ids }];
            setRuleConfigs(newConfigs);
            updateParentFormValues(newConfigs);
            setActiveTab((ruleConfigs.length).toString());
        }
    };

    const removeRule = (id, index) => {
        const newConfigs = ruleConfigs.filter((_, idx) => idx !== index);
        setRuleConfigs(newConfigs);
        updateParentFormValues(newConfigs);
        setActiveTab(Math.max(0, index - 1).toString());
    };

    const handleRuleTypeChange = (id, value, index) => {
        const newConfigs = ruleConfigs.map((rule, idx) => 
            idx === index ? { ...rule, ruleType: value } : rule
        );
        setRuleConfigs(newConfigs);
        updateParentFormValues(newConfigs);
    };

    const resetRule = () => {
        setRuleFormData(prev => ({
            ...prev,
            [addRuleData.values?.rule_ids]: {}
        }));
        
        const newConfigs = ruleConfigs.map(rule => ({
            ...rule,
            "Rule Cfg": {}
        }));
        
        updateParentFormValues(newConfigs);
    };

    const handleFieldChange = (fieldName, value) => {
        if (fieldName === 'Ether Type') {
            if (!/^(0[0-9A-Fa-f]{4}|any)$/.test(value)) {
                return;
            }
        }

        if (fieldName.startsWith('Vlan')) {
            const numValue = parseInt(value);
            if (!(value === 'any' || value === '0' || (numValue >= 1 && numValue <= 4095))) {
                return;
            }
        }

        if (fieldName === 'regex') {
            if (!/^"[^"]+",("[^"]+")*$/.test(value)) {
                return;
            }
        }

        if (fieldName === 'combined_regex') {
            if (!/^[!&0-9]+$/.test(value)) {
                return;
            }
        }

        const formattedFieldName = fieldName.replace(/\s+/g, ' ');
        
        setRuleFormData(prev => ({
            ...prev,
            [addRuleData.values?.rule_ids]: {
                ...prev[addRuleData.values?.rule_ids],
                [formattedFieldName]: value
            }
        }));
        
        const updatedConfigs = ruleConfigs.map(rule => ({
            ...rule,
            "Rule Cfg": {
                ...ruleFormData[addRuleData.values?.rule_ids],
                [formattedFieldName]: value
            }
        }));
        
        updateParentFormValues(updatedConfigs);
    };

    const renderRuleFields = (ruleConfig) => {
        const fields = RULE_TYPE_FIELDS[ruleConfig.ruleType];
        if (!fields) return null;

        return (
            <Row>
                {fields.map(field => (
                    <Col md="6" key={field.name}>
                        <div style={{
                            padding: '8px 16px',
                            background: '#fff',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            height: '100%',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                            <span style={{
                                fontSize: '14px',
                                color: '#333',
                                fontWeight: '500'
                            }}>
                                {field.name}
                            </span>
                            {isLoading ? (
                                <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                            ) : (
                                field.type === 'select' ? (
                                    <Input
                                        type="select"
                                        value={ruleFormData[addRuleData.values?.rule_ids]?.[field.name] || ''}
                                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                                        style={{
                                            width: '200px',
                                            height: '36px'
                                        }}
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
                                        value={ruleFormData[addRuleData.values?.rule_ids]?.[field.name] || ''}
                                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                                        min={field.min}
                                        max={field.max}
                                        onFocus={(e) => field.type === 'number' && e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                                        style={{
                                            width: '200px',
                                            height: '36px'
                                        }}
                                    />
                                )
                            )}
                            {field.type === 'number' && (
                                <FormFeedback>
                                    Value must be between {field.min} and {field.max}
                                </FormFeedback>
                            )}
                        </div>
                    </Col>
                ))}
            </Row>
        );
    };

    const selectedRuleTypes = ruleConfigs.map(rule => rule.ruleType).filter(Boolean);

    const getAvailableRuleTypes = (currentRuleType) => {
        return AVAILABLE_RULE_TYPES.filter(type => 
            !selectedRuleTypes.includes(type.value) || type.value === currentRuleType
        );
    };

    return (
        <div className="rule-container">
                    <Row className="mb-3">
                        <Col md="12">
                            <div className="d-flex align-items-center mb-2">
                                <Nav tabs className="flex-grow-1">
                                    {ruleConfigs.map((rule, index) => (
                                        <NavItem key={index} style={{padding: '2px'}}>
                                            <NavLink
                                                style={{padding: '3px'}}
                                                className={classnames({ active: activeTab === index.toString() })}
                                                onClick={() => setActiveTab(index.toString())}
                                            >
                                                <div className="d-flex align-items-center gap-2">
                                                    <Input
                                                        type="select"
                                                        value={rule.ruleType}
                                                        onChange={(e) => handleRuleTypeChange(rule.id, e.target.value, index)}
                                                        onClick={(e) => e.stopPropagation()}
                                                        style={{
                                                            width: '120px',
                                                            height: '35px',
                                                            fontSize: '12px',
                                                            padding: '0px 10px'
                                                        }}
                                                    >
                                                        <option value="">Select Rule...</option>
                                                        {getAvailableRuleTypes(rule.ruleType).map(type => (
                                                            <option key={type.value} value={type.value}>
                                                                {type.label}
                                                            </option>
                                                        ))}
                                                    </Input>
                                                    <RiRefreshLine
                                                        className="reset-icon"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            resetRule();
                                                        }}
                                                        id={`resetRule${index}`}
                                                    />
                                                    <UncontrolledTooltip placement="top" target={`resetRule${index}`}>
                                                        Reset rule
                                                    </UncontrolledTooltip>
                                                    {index > 0 && (
                                                        <>
                                                            <RiDeleteBin6Line 
                                                                className="delete-icon" 
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    removeRule(rule.id, index);
                                                                }}
                                                                id={`deleteRule${index}`}
                                                            />
                                                            <UncontrolledTooltip placement="top" target={`deleteRule${index}`}>
                                                                Remove rule
                                                            </UncontrolledTooltip>
                                                        </>
                                                    )}
                                                </div>
                                            </NavLink>
                                        </NavItem>
                                    ))}
                                </Nav>
                                <Button 
                                    color="primary" 
                                    size="sm"
                                    onClick={addNewRule}
                                    disabled={ruleConfigs.length >= 10 || ruleConfigs.some(rule => !rule.ruleType)}
                                    id="addRuleBtn"
                                    className="ms-2"
                                >
                                    <RiAddLine className="me-1" />
                                </Button>
                                <UncontrolledTooltip placement="top" target="addRuleBtn">
                                    {ruleConfigs.some(rule => !rule.ruleType) 
                                        ? "Please select rule type for existing tab" 
                                        : "Add new rule (max 10)"}
                                </UncontrolledTooltip>
                            </div>

                            <TabContent activeTab={activeTab}>
                                {ruleConfigs.map((ruleConfig, index) => (
                                    <TabPane key={index} tabId={index.toString()}>
                                        <div className="mt-3">
                                            {ruleConfig.ruleType && renderRuleFields(ruleConfig)}
                                        </div>
                                    </TabPane>
                                ))}
                            </TabContent>
                        </Col>
                    </Row>

                    <input 
                        type="hidden"
                        id="rulecombined"
                        name="rulecombined"
                        value={JSON.stringify(ruleConfigs)}
                    />
              
        </div>
    );
};

export default ACLGroupCombined;