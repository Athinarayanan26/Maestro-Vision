import React, { useState } from 'react';
import { Row, Col, Button, Input, UncontrolledTooltip, FormFeedback, Spinner } from 'reactstrap';
import { RiDeleteBin6Line, RiRefreshLine, RiAddLine } from 'react-icons/ri';
import classnames from 'classnames';
import { buttonStyles } from '../CommonStyle';

const ACLGroupCombined = ({ groupid, addRuleData, deviceId, onPayloadChange }) => {
    const [ruleFormData, setRuleFormData] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [activeRuleTypes, setActiveRuleTypes] = useState(['l2']); // Start with L2 rule type

    const RULE_TYPES = [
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
        l2: [
            { name: 'Destination Mac', type: 'text', placeholder: 'Ex: 2001:db8:85a3::8a2e:370:1' },
            { name: 'Source Mac', type: 'text', placeholder: 'Ex: 2001:db8:85a3::8a2e:370:09' },
            { name: 'Ether Type', type: 'text', placeholder: 'Ex: 0x8100' },
            { name: 'Vlan L1', type: 'number', min: 0, max: 4095, placeholder: 'Ex: 23' },
            { name: 'Vlan L2', type: 'number', min: 0, max: 4095, placeholder: 'Ex: 22' },
            { name: 'Vlan L3', type: 'number', min: 0, max: 4095, placeholder: 'Ex: 0' },
            { name: 'Vlan L4', type: 'number', min: 0, max: 4095, placeholder: 'Ex: 0' }
        ],
        tuple4: [
            { name: 'Source Ip', type: 'text', placeholder: 'Ex: 192.168.2.0' },
            { name: 'Source Ip Mask', type: 'number', min: 0, max: 32, placeholder: 'Ex: 24' },
            { name: 'Destination Ip', type: 'text', placeholder: 'Ex: 192.168.1.0' },
            { name: 'Destination Ip Mask', type: 'number', min: 0, max: 32, placeholder: 'Ex: 24' },
            { name: 'Source Port Min', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 1112' },
            { name: 'Source Port Max', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 1112' },
            { name: 'Destination Port Min', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 55' },
            { name: 'Destination Port Max', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 1111' },
            { name: 'Proto Min', type: 'number', min: 0, max: 255, placeholder: 'Ex: 17' },
            { name: 'Proto Max', type: 'number', min: 0, max: 255, placeholder: 'Ex: 17' },
            { name: 'Vlan Min', type: 'number', min: 0, max: 4095, placeholder: 'Ex: 4095' },
            { name: 'Vlan Max', type: 'number', min: 0, max: 4095, placeholder: 'Ex: 4095' }
        ],
        tuple6: [
            { name: 'Source Ip', type: 'text', placeholder: 'Ex: 192:168::2:0' },
            { name: 'Source Ip Mask', type: 'number', min: 0, max: 32, placeholder: 'Ex: 24' },
            { name: 'Destination Ip', type: 'text', placeholder: 'Ex: 192:168::1:0' },
            { name: 'Destination Ip Mask', type: 'number', min: 0, max: 32, placeholder: 'Ex: 24' },
            { name: 'Source Port Min', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 1112' },
            { name: 'Source Port Max', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 1112' },
            { name: 'Destination Port Min', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 55' },
            { name: 'Destination Port Max', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 1111' },
            { name: 'Proto Min', type: 'number', min: 0, max: 255, placeholder: 'Ex: 17' },
            { name: 'Proto Max', type: 'number', min: 0, max: 255, placeholder: 'Ex: 17' },
            { name: 'Vlan Min', type: 'number', min: 0, max: 4095, placeholder: 'Ex: 4095' },
            { name: 'Vlan Max', type: 'number', min: 0, max: 4095, placeholder: 'Ex: 4095' }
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

        ipset4: [
            { name: 'Source Ip', type: 'text', placeholder: 'Ex: 116.79.219.78' },
            { name: 'Destination Ip', type: 'text', placeholder: 'Ex: 2.2.2.2' },
            { name: 'Source Port', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 2123' },
            { name: 'Destination Port', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 34' },
            { name: 'Proto', type: 'number', min: 0, max: 255, placeholder: 'Ex: 17' }
        ],

        ipset6: [
            { name: 'Source Ip', type: 'text', placeholder: 'Ex: 2001:0db8:85a3:0000:0000:8a2e:0370:7334' },
            { name: 'Destination Ip', type: 'text', placeholder: 'Ex: 2001:0db8:85a3:0000:0000:8a2e:0370:7331' },
            { name: 'Source Port', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 2123' },
            { name: 'Destination Port', type: 'number', min: 0, max: 65535, placeholder: 'Ex: 34' },
            { name: 'Proto', type: 'number', min: 0, max: 255, placeholder: 'Ex: 17' }
        ],

        imsi: [
            { name: 'Imsi', type: 'number', placeholder: 'Ex: 431' }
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

    const updateParentFormValues = (ruleType, ruleData) => {

        const payload = {
            deviceId: deviceId,
            isUpdate: false,
            aclGroups: {
                [groupid]: {
                    rules: {
                        [parseInt(addRuleData.values?.rule_ids)]: {
                            "Rule Type": "combined",
                            "Rule Cfg": [{
                                "Rule Type": ruleType,
                                "Rule Cfg": ruleData || {}
                            }]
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

    const resetRule = (ruleType) => {
        setRuleFormData(prev => ({
            ...prev,
            [ruleType]: {}
        }));
        updateParentFormValues(ruleType, {});
    };

    const handleFieldChange = (ruleType, fieldName, value) => {
        if (fieldName === 'Ether Type' && !/^(0[0-9A-Fa-f]{4}|any)$/.test(value)) {
            return;
        }

        if (fieldName.startsWith('Vlan')) {
            const numValue = parseInt(value);
            if (!(value === 'any' || value === '0' || (numValue >= 1 && numValue <= 4095))) {
                return;
            }
        }

        const formattedFieldName = fieldName.replace(/\s+/g, ' ');

        const newRuleData = {
            ...ruleFormData[ruleType],
            [formattedFieldName]: value
        };

        setRuleFormData(prev => ({
            ...prev,
            [ruleType]: newRuleData
        }));

        updateParentFormValues(ruleType, newRuleData);
    };

    const addRuleType = (selectedType) => {
        if (!activeRuleTypes.includes(selectedType)) {
            setActiveRuleTypes([...activeRuleTypes, selectedType]);
        }
    };

    const removeRuleType = (ruleType) => {
        setActiveRuleTypes(activeRuleTypes.filter(type => type !== ruleType));
        setRuleFormData(prev => {
            const newData = { ...prev };
            delete newData[ruleType];
            return newData;
        });
    };

    const renderRuleFields = (ruleType) => {
        const fields = RULE_TYPE_FIELDS[ruleType];
        if (!fields) return null;

        return (
            <div className="rule-section mb-4">
                <div className="d-flex align-items-center justify-content-between mb-3" style={{ position: 'sticky', top: 0, background: '#fff', zIndex: 1, padding: '10px 0' }}>
                    <h5 className="mb-0">{RULE_TYPES.find(r => r.value === ruleType)?.label}</h5>
                    <div>
                        <Button
                            style={{ ...buttonStyles.base, ...buttonStyles.saveButton, marginRight: '8px' }}
                            onClick={() => resetRule(ruleType)}
                            id={`resetRule${ruleType}`}
                        >
                            <RiRefreshLine className="me-1" />
                        </Button>
                        <UncontrolledTooltip placement="top" target={`resetRule${ruleType}`}>
                            Reset {ruleType} rule
                        </UncontrolledTooltip>

                        <Button
                            style={{ ...buttonStyles.base, ...buttonStyles.saveButton }}
                            onClick={() => removeRuleType(ruleType)}
                            id={`deleteRule${ruleType}`}
                        >
                            <RiDeleteBin6Line className="me-1" />
                        </Button>
                        <UncontrolledTooltip placement="top" target={`deleteRule${ruleType}`}>
                            Remove {ruleType} rule
                        </UncontrolledTooltip>
                    </div>
                </div>
                <Row>
                    {fields.map(field => (
                        <Col md="6" key={field.name} className="mb-3">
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
                                            value={ruleFormData[ruleType]?.[field.name] || ''}
                                            onChange={(e) => handleFieldChange(ruleType, field.name, e.target.value)}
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
                                            value={ruleFormData[ruleType]?.[field.name] || ''}
                                            onChange={(e) => handleFieldChange(ruleType, field.name, e.target.value)}
                                            min={field.min}
                                            max={field.max}
                                            onFocus={(e) => field.type === 'number' && e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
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
            </div>
        );
    };

    return (
        <div>
            <div className="rule-container" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {activeRuleTypes.map((ruleType, index) => (
                    <React.Fragment key={ruleType}>
                        {renderRuleFields(ruleType)}
                        {index < activeRuleTypes.length - 1 && (
                            <hr style={{ margin: '20px 0', borderTop: '2px solid #eee' }} />
                        )}
                    </React.Fragment>
                ))}


                <input
                    type="hidden"
                    id="rulecombined"
                    name="rulecombined"
                    value={JSON.stringify(ruleFormData)}
                />
            </div>
            {activeRuleTypes.length < Object.keys(RULE_TYPE_FIELDS).length && (
                <div className="d-flex flex-wrap gap-2 justify-content-center mt-3">
                    {RULE_TYPES.map(type => {
                        if (!activeRuleTypes.includes(type.value)) {
                            return (
                                <Button
                                    key={type.value}
                                    style={{ ...buttonStyles.base, ...buttonStyles.saveButton }}
                                    onClick={() => addRuleType(type.value)}
                                    id={`addRule${type.value}`}
                                >
                                    <RiAddLine className="me-1" />
                                    {type.label}
                                </Button>
                            );
                        }
                        return null;
                    })}
                </div>
            )}

        </div>
    );
};

export default ACLGroupCombined;