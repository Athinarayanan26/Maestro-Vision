// App.js
import { React, useEffect, useState } from "react";
import classnames from 'classnames';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaEdit, FaEraser, FaTrashAlt } from "react-icons/fa";

import { toast } from "react-toastify";
import "./table.css"
import { useFormik } from "formik";
import Loadersm from "../../../../Components/Common/Loadersm"
import { getAclConfigData, addAclRuleData, getAclRuleData, deleteAclRuleData, createActionData } from "../../../../store/AdvancedPacketBroker/action";
import {
    UncontrolledTooltip, Modal,
    ModalBody,
    ModalFooter,
    ModalHeader, Container, Input, Row, Col, Nav, NavItem, NavLink, Spinner, TabContent, TabPane, CardTitle, CardText, Button, Card
} from "reactstrap";
import { Table, TableBody, tr, td } from "@mui/material";

const ActionGroupForm = ({ actionid }) => {


    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const deviceOsVersion = useParams().osVersion;
    const [activeTab, setActiveTab] = useState('1');
    const [modal_list, setmodal_list] = useState(false);
    const [ruleid, setRuleid] = useState('');
    const [ruleType, setRuleType] = useState("l2");
    const tog_list = () => {
        setmodal_list(!modal_list);
    };


    const { pro_aclLoading, pro_getacldata, pro_getaclruledata, pro_actionLoading, pro_getactiondata } = useSelector((state) => ({
        pro_aclLoading: state?.AdvancedPP_reducer?.pro_aclLoading,
        pro_getacldata: state?.AdvancedPP_reducer?.pro_getacldata,
        pro_getaclruledata: state?.AdvancedPP_reducer?.pro_getaclruledata,
        pro_actionLoading: state?.AdvancedPP_reducer?.pro_aclLoading,
        pro_getactiondata: state?.AdvancedPP_reducer?.pro_getactiondata,
    }));
    // useEffect(() => {
    //     dispatch(getAclConfigData(deviceIpAddress));
    //     dispatch(getAclRuleData({
    //         "deviceId": deviceIpAddress,
    //         "group": actionid
    //     }));

    // }, [dispatch, deviceIpAddress]);

    // useEffect(() => {
    //     if (!pro_aclLoading) {
    //         dispatch(getAclRuleData({
    //             "deviceId": deviceIpAddress,
    //             "group": actionid
    //         }));
    //     }
    // }, [!pro_aclLoading]);

   

    const editvalue = pro_getactiondata.Id["3"] ? pro_getactiondata.Id["3"] : {};
console.log(pro_getactiondata)
    const ruleEntries = Object.entries(pro_getaclruledata);

    // Tabs
    const toggle = (tab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
        }
    };


    const updateActionData = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: false,
        initialValues: {
            rule_ids: '',
        },
        onSubmit: async (values) => {
            var ruleid = String(values.rule_ids)
            const configfield = {

            }
            delete values.rule_ids;
            const requestParams = {
                "deviceId": deviceIpAddress,
                "isUpdate": false,
                "aclGroups": {
                    group_id: {
                        "rules": {
                            ruleid: {
                                "Rule Cfg": values,
                                "Rule Type": ruleType
                            }
                        }
                    }
                }
            }
            requestParams.aclGroups[actionid] = requestParams.aclGroups.group_id;

            requestParams.aclGroups[actionid].rules[ruleid] = requestParams.aclGroups[actionid].rules.ruleid;
            delete requestParams.aclGroups[actionid].rules.ruleid;
            delete requestParams.aclGroups.group_id;
            //return;
            dispatch(addAclRuleData(requestParams));
        },
    });


    const onDeleteRule = (ruleid) => {
        dispatch(deleteAclRuleData(
            {
                "deviceId": "10.200.10.131",
                "group": actionid.split('_')[1],
                "index": ruleid
            }
        ))
    }



    const initialData = {
        deviceId: "10.200.10.131",
        isUpdate: false,
        Id: {
            9: {
                "Additional Action": {
                    "Erspan Encapsulation": {
                        "Switch": 0,
                        "Erspan Dmac": "66:55:55:55:55:59",
                        "Erspan Dip": "1.1.1.1",
                        "Erspan Type": "ERSPAN_I",
                        "Erspan Dscp": 22,
                        "Erspan Session Id": 999
                    },
                    "Add Tenant Tag": {
                        "Switch": 0,
                        "TenantVni": 0,
                        "TenantId": ""
                    },
                    "Add VLAN": {
                        "Switch": 0,
                        "Vlan Load Balance Mode": "wrr",
                        "Load Balance Weight": "50",
                        "Vlans": [34]
                    },
                    "Designated Strip": {
                        "Switch": 1,
                        "stripTypeOfOffset": "Header",
                        "stripOffset": "100",
                        "stripLength": "50"
                    },
                    "Time Stamping": {
                        "Switch": 0
                    },
                    "Slice": {
                        "Switch": 1,
                        "sliceBytes": 1500,
                        "sliceType": "Fixed",
                        "sliceFlagUpdate": true
                    },
                    "VXLAN Encapsulation": {
                        "Switch": 1,
                        "vxlanDmac": "00:11:22:33:44:55",
                        "vxlanDip": "192.168.1.1",
                        "vxlanDport": "4789",
                        "vxlanVni": 5000,
                        "vxlanDscp": 46
                    },
                    "Remove Tunnel Header MPLS": {
                        "Switch": 1,
                        "mplsLayers": ["0"]
                    },
                    "Remove Tunnel Header VXLAN": {
                        "Switch": 1,
                        "vxlanLayers": ["0"]
                    },
                    "Remove Tunnel Header VLAN": {
                        "Switch": 1,
                        "VlanLayers": ["0"]
                    },
                    "Remove Tunnel Header GRE": {
                        "Switch": 0,
                        "RemoveTunnelHeaderGreUpdateCrc": 1
                    },
                    "GRE Encapsulation": {
                        "Switch": 1,
                        "GreDmac": "ff:ff:ff:ff:ff:11:27",
                        "GreDip": "192.168.1.225"
                    },
                    "Desensitization": {
                        "DesensitizationSelectMode": "customize",
                        "DesensitizationFrom": 2,
                        "DesensitizationTo": 5,
                        "DesensitizationRegex": ["aaa"],
                        "DesensitizationSetHex": 255
                    },
                    "Refill DMAC Hash": {
                        "Switch": 0,
                        "HashModulus": 23,
                        "IpLen": 1,
                        "FillZeroEnable": 0
                    },
                    "Sample Output": {
                        "Switch": 1,
                        "Sample Output Interval Base": 66,
                        "Sample Output Interval Start": 66,
                        "Sample Output Interval End": 66
                    },
                    "Add MAC Tag": {
                        "Switch": 1,
                        "Mac Tag Port Type": 0,
                        "Mac Tag Region": 0,
                        "Mac Tag Small Province": 0,
                        "Mac Tag Big Province": 0
                    }
                },
                "Basic Action": {
                    "Type": "load_balance",
                    "Interfaces": ["X1", "X2"],
                    "Load Balance Mode": "wrr",
                    "Load Balance Weight": "50"
                }
            }
        }
    };


    const [formData, setFormData] = useState(initialData);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prevData) => {
            if (type === "checkbox") {
                return { ...prevData, [name]: checked };
            }
            return { ...prevData, [name]: value };
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    };






    return (
        <div className="p-3">

            <h5>Action {actionid} {pro_aclLoading ? <Loadersm /> : ""}</h5>
            <div>



                {/* Create rule form */}
                <form
                    className="tablelist-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        updateActionData.handleSubmit();
                        return false;
                    }}
                    action="#"
                >
                    <ModalBody>

                        {/* <Row>
                            <Col md="6">
                                <div className="mb-1 with-50">
                                    <label htmlFor="rule_id" className="form-label" style={{ marginBottom: '0px' }}>
                                        Action Id
                                    </label>
                                    <input
                                        type="text"
                                        id="action_id"
                                        className="form-control  form-control-sm"

                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 123"
                                        required
                                    />
                                </div>

                            </Col>
                            </Row> */}
                        <Row>
                            <h5>Basic Action</h5>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="type" className="form-label" style={{ marginBottom: '0px' }}>
                                        Type
                                    </label>
                                    <input
                                        type="text"
                                        id="type"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Basic Action'] !== undefined ? editvalue['Additional Action']['Basic Action']['Type']: ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>
                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                                        Interfaces
                                    </label>
                                    <input
                                        type="text"
                                        id="Interfaces"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Basic Action'] !== undefined ? editvalue['Additional Action']['Basic Action']['Interfaces']: ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: X1,X2"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="loadbalancemode" className="form-label" style={{ marginBottom: '0px' }}>
                                        Load Balance Mode
                                    </label>
                                    <input
                                        type="text"
                                        id="loadbalancemode"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Basic Action'] !== undefined ? editvalue['Additional Action']['Basic Action']['Load Balance Mode']: ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0XXXX or any"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30 ml-1">
                                    <label htmlFor="loadbalanceweight" className="form-label" style={{ marginBottom: '0px' }}>
                                        Load Balance Weight
                                    </label>
                                    <input
                                        type="text"
                                        id="loadbalanceweight"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Basic Action'] !== undefined ? editvalue['Additional Action']['Basic Action']['Load Balance Weight']: ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 1-4095 or any or 0"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>
                        <Row>
                            <h5>Additional Action</h5>
                            <h6>Erspan Encapsulation</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="erspanencapsulation_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="erspanencapsulation_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Erspan Encapsulation']['Switch'] !== undefined ? editvalue['Additional Action']['Erspan Encapsulation']['Switch'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>
                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="erspandmac" className="form-label" style={{ marginBottom: '0px' }}>
                                        Erspan Dmac
                                    </label>
                                    <input
                                        type="text"
                                        id="erspandmac"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Erspan Encapsulation']['Erspan Dmac'] !== undefined ? editvalue['Additional Action']['Erspan Encapsulation']['Erspan Dmac'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: X1,X2"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="ErspanDip" className="form-label" style={{ marginBottom: '0px' }}>
                                        Erspan Dip
                                    </label>
                                    <input
                                        type="text"
                                        id="ErspanDip"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Erspan Encapsulation']['Erspan Dip'] !== undefined ? editvalue['Additional Action']['Erspan Encapsulation']['Erspan Dip'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0XXXX or any"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30 ml-1">
                                    <label htmlFor="erspantype" className="form-label" style={{ marginBottom: '0px' }}>
                                        Erspan Type
                                    </label>
                                    <input
                                        type="text"
                                        id="erspantype"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Erspan Encapsulation']['Erspan Type'] !== undefined ? editvalue['Additional Action']['Erspan Encapsulation']['Erspan Type'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 1-4095 or any or 0"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30 ml-1">
                                    <label htmlFor="erspandscp" className="form-label" style={{ marginBottom: '0px' }}>
                                        Erspan Dscp
                                    </label>
                                    <input
                                        type="text"
                                        id="erspandscp"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Erspan Encapsulation']['Erspan Dscp'] !== undefined ? editvalue['Additional Action']['Erspan Encapsulation']['Erspan Dscp'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 1-4095 or any or 0"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30 ml-1">
                                    <label htmlFor="erspansessionid" className="form-label" style={{ marginBottom: '0px' }}>
                                        Erspan Session Id
                                    </label>
                                    <input
                                        type="text"
                                        id="erspansessionid"
                                        className="form-control  form-control-sm"
                                        
                                        defaultValue={editvalue['Additional Action']['Erspan Encapsulation']['Erspan Session Id'] !== undefined ? editvalue['Additional Action']['Erspan Encapsulation']['Erspan Session Id'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 1-4095 or any or 0"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>
                        <Row>
                            <h6>Add Tenant Tag</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="addtenanttag_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="addtenanttag_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add Tenant Tag']['Switch'] !== undefined ? editvalue['Additional Action']['Add Tenant Tag']['Switch'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>
                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="TenantVni" className="form-label" style={{ marginBottom: '0px' }}>
                                        TenantVni
                                    </label>
                                    <input
                                        type="text"
                                        id="TenantVni"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add Tenant Tag']['TenantVni'] !== undefined ? editvalue['Additional Action']['Add Tenant Tag']['TenantVni'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: X1,X2"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="TenantId" className="form-label" style={{ marginBottom: '0px' }}>
                                        TenantId
                                    </label>
                                    <input
                                        type="text"
                                        id="TenantId"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add Tenant Tag']['TenantId'] !== undefined ? editvalue['Additional Action']['Add Tenant Tag']['TenantId'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0XXXX or any"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>

                        <Row>
                            <h6>Add CPU VLAN</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="addcpuvlan_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="addcpuvlan_switch"
                                        className="form-control form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add CPU VLAN'] !== null ? editvalue['Additional Action']['Add CPU VLAN']['Switch'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>
                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="cpu_vlan_interfaces" className="form-label" style={{ marginBottom: '0px' }}>
                                    Cpu Vlan Interfaces
                                    </label>
                                    <input
                                        type="text"
                                        id="cpu_vlan_interfaces"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add CPU VLAN'] !== null ? editvalue['Additional Action']['Add CPU VLAN']['Cpu Vlan Interfaces'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: X1,X2"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="cpu_vlan_load_balance_mode" className="form-label" style={{ marginBottom: '0px' }}>
                                    Cpu Vlan Load Balance Mode
                                    </label>
                                    <input
                                        type="text"
                                        id="cpu_vlan_load_balance_mode"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add CPU VLAN'] !== null ? editvalue['Additional Action']['Add CPU VLAN']['Cpu Vlan Load Balance Mode'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0XXXX or any"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="cpu_vlan_load_balance_weight" className="form-label" style={{ marginBottom: '0px' }}>
                                     Cpu Vlan Load Balance Weight
                                    </label>
                                    <input
                                        type="text"
                                        id="cpu_vlan_load_balance_weight"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add CPU VLAN'] !== null ? editvalue['Additional Action']['Add CPU VLAN']['Cpu Vlan Load Balance Weight'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0XXXX or any"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>
                        <Row>
                            <h6>Add VLAN</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="addvlan_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="addvlan_switch"
                                        className="form-control form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add VLAN']['Switch'] !== undefined ? editvalue['Additional Action']['Add VLAN']['Switch'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>
                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="vlanloadbalancemode" className="form-label" style={{ marginBottom: '0px' }}>
                                        Vlan Load Balance Mode
                                    </label>
                                    <input
                                        type="text"
                                        id="vlanloadbalancemode"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add VLAN']['Vlan Load Balance Mode'] !== undefined ? editvalue['Additional Action']['Add VLAN']['Vlan Load Balance Mode'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: X1,X2"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="loadbalanceweight" className="form-label" style={{ marginBottom: '0px' }}>
                                        Load Balance Weight
                                    </label>
                                    <input
                                        type="text"
                                        id="loadbalanceweight"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add VLAN']['Switch'] !== undefined ? editvalue['Additional Action']['Add VLAN']['Switch'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0XXXX or any"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="Vlans" className="form-label" style={{ marginBottom: '0px' }}>
                                        Vlans
                                    </label>
                                    <input
                                        type="text"
                                        id="Vlans"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add VLAN']['Switch'] !== undefined ? editvalue['Additional Action']['Add VLAN']['Switch'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0XXXX or any"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>

                        <Row>
                            <h6>Designated Strip</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="designatedstrip_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="designatedstrip_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Designated Strip']['Switch'] !== undefined ? editvalue['Additional Action']['Designated Strip']['Switch'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>
                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="stripTypeOfOffset" className="form-label" style={{ marginBottom: '0px' }}>
                                        stripTypeOfOffset
                                    </label>
                                    <input
                                        type="text"
                                        id="stripTypeOfOffset"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Time Stamping']['stripTypeOfOffset'] !== undefined ? editvalue['Additional Action']['Time Stamping']['stripTypeOfOffset'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: X1,X2"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="stripOffset" className="form-label" style={{ marginBottom: '0px' }}>
                                        stripOffset
                                    </label>
                                    <input
                                        type="text"
                                        id="stripOffset"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Time Stamping']['stripOffset'] !== undefined ? editvalue['Additional Action']['Time Stamping']['stripOffset'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0XXXX or any"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30  ml-1">
                                    <label htmlFor="stripLength" className="form-label" style={{ marginBottom: '0px' }}>
                                        stripLength
                                    </label>
                                    <input
                                        type="text"
                                        id="stripLength"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Time Stamping']['stripLength'] !== undefined ? editvalue['Additional Action']['Time Stamping']['stripLength'] : ''}
                                        
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0XXXX or any"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>
                        <Row>
                            <h6>Time Stamping</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="timestamping_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="timestamping_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Time Stamping']['Switch'] !== undefined ? editvalue['Additional Action']['Time Stamping']['Switch'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>
                        <Row>
                            <h6>Slice</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="slice_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="slice_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Slice']['Switch'] !== undefined ? editvalue['Additional Action']['Slice']['Switch'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="sliceBytes" className="form-label" style={{ marginBottom: '0px' }}>
                                        sliceBytes
                                    </label>
                                    <input
                                        type="text"
                                        id="sliceBytes"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Slice']['sliceBytes'] !== undefined ? editvalue['Additional Action']['Slice']['sliceBytes'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="sliceType" className="form-label" style={{ marginBottom: '0px' }}>
                                        sliceType
                                    </label>
                                    <input
                                        type="text"
                                        id="sliceType"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Slice']['sliceType'] !== undefined ? editvalue['Additional Action']['Slice']['sliceType'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="sliceFlagUpdate" className="form-label" style={{ marginBottom: '0px' }}>
                                        sliceFlagUpdate
                                    </label>
                                    <input
                                        type="text"
                                        id="sliceFlagUpdate"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Slice']['sliceFlagUpdate'] !== undefined ? editvalue['Additional Action']['Slice']['sliceFlagUpdate'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>

                        <Row>
                            <h6>VXLAN Encapsulation</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="vxlanencapsulation_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="vxlanencapsulation_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['VXLAN Encapsulation']['Switch'] !== undefined ? editvalue['Additional Action']['VXLAN Encapsulation']['Switch'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="vxlanDmac" className="form-label" style={{ marginBottom: '0px' }}>
                                        vxlanDmac
                                    </label>
                                    <input
                                        type="text"
                                        id="vxlanDmac"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['VXLAN Encapsulation']['vxlanDmac'] !== undefined ? editvalue['Additional Action']['VXLAN Encapsulation']['vxlanDmac'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="vxlanDip" className="form-label" style={{ marginBottom: '0px' }}>
                                        vxlanDip
                                    </label>
                                    <input
                                        type="text"
                                        id="vxlanDip"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['VXLAN Encapsulation']['vxlanDip'] !== undefined ? editvalue['Additional Action']['VXLAN Encapsulation']['vxlanDip'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="vxlanDport" className="form-label" style={{ marginBottom: '0px' }}>
                                        vxlanDport
                                    </label>
                                    <input
                                        type="text"
                                        id="vxlanDport"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['VXLAN Encapsulation']['vxlanDport'] !== undefined ? editvalue['Additional Action']['VXLAN Encapsulation']['vxlanDport'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="vxlanVni" className="form-label" style={{ marginBottom: '0px' }}>
                                        vxlanVni
                                    </label>
                                    <input
                                        type="text"
                                        id="vxlanVni"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['VXLAN Encapsulation']['vxlanVni'] !== undefined ? editvalue['Additional Action']['VXLAN Encapsulation']['vxlanVni'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="vxlanDscp" className="form-label" style={{ marginBottom: '0px' }}>
                                        vxlanDscp
                                    </label>
                                    <input
                                        type="text"
                                        id="vxlanDscp"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['VXLAN Encapsulation']['vxlanDscp'] !== undefined ? editvalue['Additional Action']['VXLAN Encapsulation']['vxlanDscp'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>

                    

                        <Row>
                            <h6>Remove Tunnel Header VXLAN</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="removetunnelheadervxlan_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="removetunnelheadervxlan_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Remove Tunnel Header VXLAN']['Switch'] !== undefined ? editvalue['Additional Action']['Remove Tunnel Header VXLAN']['Switch'] : null}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="vxlanLayers" className="form-label" style={{ marginBottom: '0px' }}>
                                    vxlanLayers
                                    </label>
                                    <input
                                        type="text"
                                        id="vxlanLayers"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Remove Tunnel Header VXLAN']['vxlanLayers'] !== undefined ? editvalue['Additional Action']['Remove Tunnel Header VXLAN']['vxlanLayers'] : null}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>

                        <Row>
                            <h6>Remove Tunnel Header MPLS</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="removetunnelheadermpls_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="removetunnelheadermpls_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Remove Tunnel Header MPLS']['Switch'] !== undefined ? editvalue['Additional Action']['Remove Tunnel Header MPLS']['Switch'] : null}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="mplsLayers" className="form-label" style={{ marginBottom: '0px' }}>
                                    mplsLayers
                                    </label>
                                    <input
                                        type="text"
                                        id="mplsLayers"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Remove Tunnel Header MPLS']['mplsLayers'] !== undefined ? editvalue['Additional Action']['Remove Tunnel Header MPLS']['mplsLayers'] : null}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>

                        <Row>
                            <h6>Remove Tunnel Header VLAN</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="removetunnelheadervlan_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="removetunnelheadervlan_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Remove Tunnel Header VLAN']['Switch'] !== undefined ? editvalue['Additional Action']['Remove Tunnel Header VLAN']['Switch'] : null}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="VlanLayers" className="form-label" style={{ marginBottom: '0px' }}>
                                    VlanLayers
                                    </label>
                                    <input
                                        type="text"
                                        id="VlanLayers"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Remove Tunnel Header VLAN']['VlanLayers'] !== undefined ? editvalue['Additional Action']['Remove Tunnel Header VLAN']['VlanLayers'] : null}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>
                        <Row>
                            <h6>Remove Tunnel Header GRE</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="removetunnelheadergre_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="removetunnelheadergre_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Remove Tunnel Header GRE']['Switch'] !== undefined ? editvalue['Additional Action']['Remove Tunnel Header GRE']['Switch'] : null}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="RemoveTunnelHeaderGreUpdateCrc" className="form-label" style={{ marginBottom: '0px' }}>
                                        RemoveTunnelHeaderGreUpdateCrc
                                    </label>
                                    <input
                                        type="text"
                                        id="RemoveTunnelHeaderGreUpdateCrc"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Remove Tunnel Header GRE']['RemoveTunnelHeaderGreUpdateCrc'] !== undefined ? editvalue['Additional Action']['Remove Tunnel Header GRE']['RemoveTunnelHeaderGreUpdateCrc'] : null}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>
                        <Row>
                            <h6>GRE Encapsulation</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="greencapsulation_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="greencapsulation_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['GRE Encapsulation']['Switch'] !== undefined ? editvalue['Additional Action']['GRE Encapsulation']['Switch'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="GreDmac" className="form-label" style={{ marginBottom: '0px' }}>
                                        GreDmac
                                    </label>
                                    <input
                                        type="text"
                                        id="GreDmac"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['GRE Encapsulation']['GreDmac'] !== undefined ? editvalue['Additional Action']['GRE Encapsulation']['GreDmac'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="GreDip" className="form-label" style={{ marginBottom: '0px' }}>
                                        GreDip
                                    </label>
                                    <input
                                        type="text"
                                        id="GreDip"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['GRE Encapsulation']['GreDip'] !== undefined ? editvalue['Additional Action']['GRE Encapsulation']['GreDip'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="GreDscp" className="form-label" style={{ marginBottom: '0px' }}>
                                    GreDscp
                                    </label>
                                    <input
                                        type="text"
                                        id="GreDscp"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['GRE Encapsulation']['GreDscp'] !== undefined ? editvalue['Additional Action']['GRE Encapsulation']['GreDscp'] : null}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                            </Col>
                        </Row>

                        <Row>
                            <h6>Desensitization</h6>
                            <Col md="12">
                                <div className="mb-1 with-30">
                                    <label htmlFor="desensitizationselectmode_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="desensitizationselectmode_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['Switch'] !== undefined ? editvalue['Additional Action']['Desensitization']['Switch'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>
                                <div className="mb-1 with-30">
                                    <label htmlFor="desensitizationselectmode" className="form-label" style={{ marginBottom: '0px' }}>
                                        DesensitizationSelectMode
                                    </label>
                                    <input
                                        type="text"
                                        id="desensitizationselectmode"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['DesensitizationSelectMode'] !== undefined ? editvalue['Additional Action']['Desensitization']['DesensitizationSelectMode'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="DesensitizationFrom" className="form-label" style={{ marginBottom: '0px' }}>
                                        DesensitizationFrom
                                    </label>
                                    <input
                                        type="text"
                                        id="DesensitizationFrom"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['DesensitizationFrom'] !== undefined ? editvalue['Additional Action']['Desensitization']['DesensitizationFrom'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="DesensitizationTo" className="form-label" style={{ marginBottom: '0px' }}>
                                        DesensitizationTo
                                    </label>
                                    <input
                                        type="text"
                                        id="DesensitizationTo"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['DesensitizationTo'] !== undefined ? editvalue['Additional Action']['Desensitization']['DesensitizationTo'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="DesensitizationRegex" className="form-label" style={{ marginBottom: '0px' }}>
                                        DesensitizationRegex
                                    </label>
                                    <input
                                        type="text"
                                        id="DesensitizationRegex"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['DesensitizationRegex'] !== undefined ? editvalue['Additional Action']['Desensitization']['DesensitizationRegex'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="DesensitizationSetHex" className="form-label" style={{ marginBottom: '0px' }}>
                                        DesensitizationSetHex
                                    </label>
                                    <input
                                        type="text"
                                        id="DesensitizationSetHex"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['DesensitizationSetHex'] !== undefined ? editvalue['Additional Action']['Desensitization']['DesensitizationSetHex'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="DesensitizationKeywordOffset" className="form-label" style={{ marginBottom: '0px' }}>
                                        DesensitizationKeywordOffset
                                    </label>
                                    <input
                                        type="text"
                                        id="DesensitizationKeywordOffset"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['DesensitizationKeywordOffset'] !== undefined ? editvalue['Additional Action']['Desensitization']['DesensitizationKeywordOffset'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="DesensitizationKeywordLength" className="form-label" style={{ marginBottom: '0px' }}>
                                        DesensitizationKeywordLength
                                    </label>
                                    <input
                                        type="text"
                                        id="DesensitizationKeywordLength"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['DesensitizationKeywordLength'] !== undefined ? editvalue['Additional Action']['Desensitization']['DesensitizationKeywordLength'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="DesensitizationOffsetType" className="form-label" style={{ marginBottom: '0px' }}>
                                        DesensitizationOffsetType
                                    </label>
                                    <input
                                        type="text"
                                        id="DesensitizationOffsetType"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['DesensitizationOffsetType'] !== undefined ? editvalue['Additional Action']['Desensitization']['DesensitizationOffsetType'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="DesensitizationOffset" className="form-label" style={{ marginBottom: '0px' }}>
                                        DesensitizationOffset
                                    </label>
                                    <input
                                        type="text"
                                        id="DesensitizationOffset"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['DesensitizationOffset'] !== undefined ? editvalue['Additional Action']['Desensitization']['DesensitizationOffset'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="DesensitizationLength" className="form-label" style={{ marginBottom: '0px' }}>
                                        DesensitizationLength
                                    </label>
                                    <input
                                        type="text"
                                        id="DesensitizationLength"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Desensitization']['DesensitizationLength'] !== undefined ? editvalue['Additional Action']['Desensitization']['DesensitizationLength'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>
                            </Col>
                        </Row>

                        <Row>
                            <h6>Refill DMAC Hash</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="refill_dmac_hash_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="refill_dmac_hash_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Refill DMAC Hash']['Switch'] !== undefined ? editvalue['Additional Action']['Refill DMAC Hash']['Switch'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="hashmodulus" className="form-label" style={{ marginBottom: '0px' }}>
                                        HashModulus
                                    </label>
                                    <input
                                        type="text"
                                        id="hashmodulus"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Refill DMAC Hash']['HashModulus'] !== undefined ? editvalue['Additional Action']['Refill DMAC Hash']['HashModulus'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="iplen" className="form-label" style={{ marginBottom: '0px' }}>
                                        IpLen
                                    </label>
                                    <input
                                        type="text"
                                        id="iplen"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Refill DMAC Hash']['IpLen'] !== undefined ? editvalue['Additional Action']['Refill DMAC Hash']['IpLen'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="fillzeroenable" className="form-label" style={{ marginBottom: '0px' }}>
                                        FillZeroEnable
                                    </label>
                                    <input
                                        type="text"
                                        id="fillzeroenable"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Refill DMAC Hash']['FillZeroEnable'] !== undefined ? editvalue['Additional Action']['Refill DMAC Hash']['FillZeroEnable'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>


                            </Col>
                        </Row>


                        <Row>
                            <h6>Sample Output</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="sample_output_switch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="sample_output_switch"
                                        className="form-control  form-control-sm"
                                        defaultValue={(editvalue['Additional Action']['Sample Output'] !== undefined && editvalue['Additional Action']['Sample Output'] !== null) ? editvalue['Additional Action']['Sample Output']['Switch'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="sample_output_interval_base" className="form-label" style={{ marginBottom: '0px' }}>
                                        Sample Output Interval Base
                                    </label>
                                    <input
                                        type="text"
                                        id="sample_output_interval_base"
                                        className="form-control  form-control-sm"
                                        defaultValue={(editvalue['Additional Action']['Sample Output'] !== undefined && editvalue['Additional Action']['Sample Output'] !== null) ? editvalue['Additional Action']['Sample Output']['sample_output_interval_base'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="sample_output_interval_start" className="form-label" style={{ marginBottom: '0px' }}>
                                        Sample Output Interval Start
                                    </label>
                                    <input
                                        type="text"
                                        id="sample_output_interval_start"
                                        className="form-control  form-control-sm"
                                        defaultValue={(editvalue['Additional Action']['Sample Output'] !== undefined && editvalue['Additional Action']['Sample Output'] !== null)? editvalue['Additional Action']['Sample Output']['Sample Output Interval Start'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="sample_output_interval_end" className="form-label" style={{ marginBottom: '0px' }}>
                                        Sample Output Interval End
                                    </label>
                                    <input
                                        type="text"
                                        id="sample_output_interval_end"
                                        className="form-control  form-control-sm"
                                        defaultValue={(editvalue['Additional Action']['Sample Output'] !== undefined && editvalue['Additional Action']['Sample Output'] !== null )? editvalue['Additional Action']['Sample Output']['Sample Output Interval End'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>


                            </Col>
                        </Row>



                        <Row>
                            <h6>Add MAC Tag</h6>
                            <Col md="12">

                                <div className="mb-1 with-30">
                                    <label htmlFor="addmagtagswitch" className="form-label" style={{ marginBottom: '0px' }}>
                                        Switch
                                    </label>
                                    <input
                                        type="text"
                                        id="addmagtagswitch"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add MAC Tag']['Switch'] !== undefined ? editvalue['Additional Action']['Add MAC Tag']['Switch'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="mac_tag_port_type" className="form-label" style={{ marginBottom: '0px' }}>
                                        Mac Tag Port Type
                                    </label>
                                    <input
                                        type="number"
                                        id="mac_tag_port_type"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add MAC Tag']['Mac Tag Port Type'] !== undefined ? editvalue['Additional Action']['Add MAC Tag']['Mac Tag Port Type'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="mag_tag_region" className="form-label" style={{ marginBottom: '0px' }}>
                                        Mac Tag Region
                                    </label>
                                    <input
                                        type="number"
                                        id="mag_tag_region"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add MAC Tag']['Mac Tag Region'] !== undefined ? editvalue['Additional Action']['Add MAC Tag']['Mac Tag Region'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="mac_tag_small_province" className="form-label" style={{ marginBottom: '0px' }}>
                                        Mac Tag Small Province
                                    </label>
                                    <input
                                        type="number"
                                        id="mac_tag_small_province"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add MAC Tag']['Mac Tag Small Province'] !== undefined ? editvalue['Additional Action']['Add MAC Tag']['Mac Tag Small Province'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                        required
                                    />
                                </div>

                                <div className="mb-1 with-30">
                                    <label htmlFor="mac_tag_big_province" className="form-label" style={{ marginBottom: '0px' }}>
                                        Mac Tag Big Province
                                    </label>
                                    <input
                                        type="number"
                                        id="mac_tag_big_province"
                                        className="form-control  form-control-sm"
                                        defaultValue={editvalue['Additional Action']['Add MAC Tag']['Mac Tag Big Province'] !== undefined ? editvalue['Additional Action']['Add MAC Tag']['Mac Tag Big Province'] : ''}
                                        onChange={updateActionData.handleChange}
                                        onBlur={updateActionData.handleBlur}
                                        placeholder="Ex: 0"
                                        required
                                    />
                                </div>


                            </Col>
                        </Row>
                        {/* New form field end */}




                    </ModalBody>
                    <ModalFooter className="d-inline-flex">
                        <div className="hstack gap-2 justify-content-end">
                            <button
                                type="button"
                                className="btn btn-sm btn-light"
                                onClick={() => setmodal_list(false)}
                            >
                                Close
                            </button>
                            <button type="submit" className="btn btn-sm btn-success" id="add-btn">
                                Add Action
                            </button>
                            {/*<button type="button" className="btn btn-success" id="edit-btn">Update</button>*/}
                        </div>
                    </ModalFooter>
                </form>


            </div>


            {/* Add Modal */}
            <Modal
                isOpen={modal_list}
                toggle={() => {
                    tog_list();
                }}
                centered
            >
                <ModalHeader
                    className="bg-light p-3"
                    toggle={() => {
                        tog_list();
                    }}
                >
                    {" "}
                    Add User{" "}
                </ModalHeader>
                <form
                    className="tablelist-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        updateActionData.handleSubmit();
                        return false;
                    }}
                    action="#"
                >
                    <ModalBody>
                        <div className="mb-3" id="modal-id" style={{ display: "none" }}>
                            <label htmlFor="id-field" className="form-label" style={{ marginBottom: '0px' }}>
                                ID
                            </label>
                            <input
                                type="text"
                                id="id-field"
                                className="form-control  form-control-sm"
                                placeholder="ID"
                                readOnly
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                                Destination IP
                            </label>
                            <input
                                type="text"
                                id="deviceId"
                                className="form-control  form-control-sm"
                                defaultValue={" "}
                                onChange={updateActionData.handleChange}
                                onBlur={updateActionData.handleBlur}
                                placeholder="Enter Name"
                                required
                                disabled
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                                User Name
                            </label>
                            <input
                                type="text"
                                id="username"
                                className="form-control  form-control-sm"
                                onChange={updateActionData.handleChange}
                                onBlur={updateActionData.handleBlur}
                                placeholder="Enter Name"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="email" className="form-label" style={{ marginBottom: '0px' }}>
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                className="form-control  form-control-sm"
                                onChange={updateActionData.handleChange}
                                onBlur={updateActionData.handleBlur}
                                placeholder="Enter Email"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                Password
                            </label>
                            <input
                                type="text"
                                id="password"
                                className="form-control  form-control-sm"
                                onChange={updateActionData.handleChange}
                                onBlur={updateActionData.handleBlur}
                                placeholder="Enter Password."
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                Phone
                            </label>
                            <input
                                type="tel"
                                id="phoneNumber"
                                className="form-control  form-control-sm"
                                onChange={updateActionData.handleChange}
                                onBlur={updateActionData.handleBlur}
                                placeholder="Enter Phone no.with country code +91 8888888888"
                                pattern="[+]{1}[0-9]{1,3} [0-9]{7,15}"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="role" className="form-label" style={{ marginBottom: '0px' }}>
                                Role
                            </label>
                            <select
                                className="form-select"
                                data-trigger
                                name="role"
                                onChange={updateActionData.handleChange}
                                onBlur={updateActionData.handleBlur}
                                id="role"
                                required
                            >
                                <option value="">Select Role</option>
                                <option value="ROLE_ADMIN">Admin</option>
                                <option value="ROLE_USER">User</option>
                            </select>
                        </div>
                    </ModalBody>
                    <ModalFooter>
                        <div className="hstack gap-2 justify-content-end">
                            <button
                                type="button"
                                className="btn btn-light"
                                onClick={() => setmodal_list(false)}
                            >
                                Close
                            </button>
                            <button type="submit" className="btn btn-success" id="add-btn">
                                Add New User
                            </button>
                            {/*<button type="button" className="btn btn-success" id="edit-btn">Update</button>*/}
                        </div>
                    </ModalFooter>
                </form>
            </Modal>
        </div>
    );
};

export default ActionGroupForm;
