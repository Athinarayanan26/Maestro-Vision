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
import { getAclConfigData,addAclRuleData,getAclRuleData } from "../../../../store/AdvancedPacketBroker/action";
import {
    UncontrolledTooltip, Modal,
    ModalBody,
    ModalFooter,
    ModalHeader, Container, Input, Row, Col, Nav, NavItem, NavLink, Spinner, TabContent, TabPane, CardTitle, CardText, Button, Card
} from "reactstrap";
import { Table, TableBody, tr, td } from "@mui/material";

const ACLGroupForm = ({ groupid }) => {


    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const deviceOsVersion = useParams().osVersion;
    const [activeTab, setActiveTab] = useState('1');
    const [modal_list, setmodal_list] = useState(false);
    const [ruleType, setRuleType] = useState("l2");
    const tog_list = () => {
        setmodal_list(!modal_list);
    };


    const { pro_aclLoading, pro_getacldata ,pro_getaclruledata} = useSelector((state) => ({
        pro_aclLoading: state?.AdvancedPP_reducer?.pro_aclLoading,
        pro_getacldata: state?.AdvancedPP_reducer?.pro_getacldata,
        pro_getaclruledata: state?.AdvancedPP_reducer?.pro_getaclruledata,
    }));
    useEffect(() => {
        dispatch(getAclConfigData(deviceIpAddress));
        dispatch(getAclRuleData({
            "deviceId": deviceIpAddress,
            "group": groupid
        }));
                
    }, [dispatch, deviceIpAddress]);

    useEffect(() => {
        if(!pro_aclLoading){
            dispatch(getAclRuleData({
                "deviceId": deviceIpAddress,
                "group": groupid
            }));
        }
      }, [!pro_aclLoading]);



    const ruleEntries = Object.entries(pro_getaclruledata);

    // Tabs
    const toggle = (tab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
        }
    };

    // Sample data
    const rulelistdata = [
        {
            id: 1, name: 'John Doe', rule_config: {
                "Dip": "192.168.1.0",
                "Dip Mask": 24,
                "Dport Min": 55,
                "Dport Max": 1111,
                "Proto Min": 17,
                "Proto Max": 17,
                "Sip": "192.168.2.0",
                "Sip Mask": 24,
                "Sport Min": 1112,
                "Sport Max": 1112,
                "Vlan Min": 4095,
                "Vlan Max": 4095
            }, age: "tuple4", agea: 28
        },
        {
            id: 2, name: 'Jane Smith', rule_config: {
                "Dip": "192.168.1.0",
                "Dip Mask": 24,
                "Dport Min": 55,
                "Dport Max": 1111,
                "Proto Min": 17,
                "Proto Max": 17,
                "Sip": "192.168.2.0",
                "Sip Mask": 24,
                "Sport Min": 1112,
                "Sport Max": 1112,
                "Vlan Min": 4095,
                "Vlan Max": 4095
            }, age: "tuple4", agea: 28
        },
        {
            id: 3, name: 'Sam Green', rule_config: {
                "Dip": "192.168.1.0",
                "Dip Mask": 24,
                "Dport Min": 55,
                "Dport Max": 1111,
                "Proto Min": 17,
                "Proto Max": 17,
                "Sip": "192.168.2.0",
                "Sip Mask": 24,
                "Sport Min": 1112,
                "Sport Max": 1112,
                "Vlan Min": 4095,
                "Vlan Max": 4095
            }, age: "tuple4", agea: 28
        },
    ];
    const addRuleData = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: false,
        initialValues: {
       
        },
        onSubmit: async (values) => {
            const ruleid = values.rule_id
            delete values.rule_id;
            const requestParams = {
                "deviceId": deviceIpAddress,
                "isUpdate": false,
                "aclGroups": {
                    group_id: {
                        "rules": {
                            rule_id: {
                                "Rule Cfg": values,
                                "Rule Type": ruleType
                            }
                        }
                    }
                }
            }
            requestParams.aclGroups[groupid] = requestParams.aclGroups.group_id;
            delete requestParams.aclGroups.group_id;
            requestParams.aclGroups[groupid].rules[ruleid] = requestParams.aclGroups[groupid].rules.rule_id;
            delete requestParams.aclGroups[groupid].rules.rule_id;
            dispatch(addAclRuleData(requestParams));
        },
    });
    return (
        <div className="p-3">

            <h5>{groupid} {pro_aclLoading ? <Loadersm/> : ""}</h5>
            <div>
                <Nav tabs>
                    <NavItem>
                        <NavLink
                            className={classnames({ active: activeTab === '1' })}
                            onClick={() => { toggle('1'); }}
                        >
                            Create Rule
                        </NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink
                            className={classnames({ active: activeTab === '2' })}
                            onClick={() => { toggle('2'); }}
                        >
                            Rules
                        </NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink
                            className={classnames({ active: activeTab === '3' })}
                            onClick={() => { toggle('3'); }}
                        >
                            Stats
                        </NavLink>
                    </NavItem>
                </Nav>

                <TabContent activeTab={activeTab}>
                    <TabPane tabId="1" className='p-2' >

                        {/* Create rule form */}
                        <form
                            className="tablelist-form"
                            onSubmit={(e) => {
                                e.preventDefault();
                                addRuleData.handleSubmit();
                                return false;
                            }}
                            action="#"
                        >
                            <ModalBody>

                                <Row>
                                    <Col md="6">
                                    <div className="mb-1 with-50">
                                                <label htmlFor="rule_id" className="form-label" style={{ marginBottom: '0px' }}>
                                                    Rule Id
                                                </label>
                                                <input
                                                    type="text"
                                                    id="rule_id"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Rule Id"
                                                    required
                                                />
                                            </div>
                                        <div className="mb-1 with-50  ml-1">
                                            <label htmlFor="rule_type" className="form-label" style={{ marginBottom: '0px' }}>
                                                Rule Type
                                            </label>
                                            <select
                                                className="form-select form-select-sm"
                                                data-trigger
                                                name="rule_type"
                                                onChange={() => {
                                                    setRuleType(document.getElementById("rule_type").value);
                                                    
                                                }}
                                                onBlur={addRuleData.handleBlur}
                                                id="rule_type"
                                                required
                                            >

                                                <option value="l2">L2</option>
                                                <option value="tuple4">Tuple 4</option>
                                                <option value="tuple6">Tuple 6</option>
                                                <option value="combined">Combined</option>
                                                <option value="ipset4">IPSET 4</option>
                                                <option value="ipset6">IPSET 6</option>
                                                <option value="packet_type">Packet Type</option>
                                                <option value="imsi">IMSI</option>
                                                <option value="url">URL</option>
                                                <option value="tcpflag">TCPFLAG</option>
                                                <option value="regex">Regex</option>
                                            </select>
                                        </div>
                                    </Col></Row>
                                <Row>
                                    <Col md="12">

                                        {ruleType === "l2" ? <>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                                                    dmac
                                                </label>
                                                <input
                                                    type="text"
                                                    id="dmac"
                                                    className="form-control  form-control-sm"
                                                    defaultValue={deviceIpAddress}
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                                    required
                                                />
                                            </div>
                                            <div className="mb-1 with-30  ml-1">
                                                <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                                                    smac
                                                </label>
                                                <input
                                                    type="text"
                                                    id="smac"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30  ml-1">
                                                <label htmlFor="email" className="form-label" style={{ marginBottom: '0px' }}>
                                                    ether_type
                                                </label>
                                                <input
                                                    type="email"
                                                    id="ether_type"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0XXXX or any"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                                    vlan_l1
                                                </label>
                                                <input
                                                    type="text"
                                                    id="vlan_l1"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 1-4095 or any or 0"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    vlan_l2
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="vlan_l2"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: ibid."
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    vlan_l3
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="vlan_l3"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: ibid."
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    vlan_l4
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="vlan_l4"
                                                    className="form-control  form-control-sm  form-control  form-control-sm-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: ibid."
                                                    required
                                                />
                                            </div>

                                        </> : <></>}
                                        {ruleType === "tuple4" ? <>

                                            <Col md="12">

                                                <div className="mb-1 with-30">
                                                    <label htmlFor="sip" className="form-label" style={{ marginBottom: '0px' }}>
                                                        sip
                                                    </label>
                                                    <input
                                                        type="text"
                                                        id="sip"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: ibid."
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-1 with-30 ml-1">
                                                    <label htmlFor="sip_mask" className="form-label" style={{ marginBottom: '0px' }}>
                                                        sip_mask
                                                    </label>
                                                    <input
                                                        type="number"
                                                        id="sip_mask"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 0-32"
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-1 with-30 ml-1">
                                                    <label htmlFor="dip" className="form-label" style={{ marginBottom: '0px' }}>
                                                        dip
                                                    </label>
                                                    <input
                                                        type="text"
                                                        id="dip"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 2.2.2.2"
                                                        required
                                                    />
                                                </div>


                                                <div className="mb-1 with-30 ml-1">
                                                    <label htmlFor="dip_mask" className="form-label" style={{ marginBottom: '0px' }}>
                                                        dip_mask
                                                    </label>
                                                    <input
                                                        type="number"
                                                        id="dip_mask"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 0-32"
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-1 with-30 ">
                                                    <label htmlFor="proto_min" className="form-label" style={{ marginBottom: '0px' }}>
                                                        proto_min
                                                    </label>
                                                    <input
                                                        type="number"
                                                        id="proto_min"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 0-255"
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-1 with-30 ml-1">
                                                    <label htmlFor="proto_max" className="form-label" style={{ marginBottom: '0px' }}>
                                                        proto_max
                                                    </label>
                                                    <input
                                                        type="number"
                                                        id="proto_max"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 0-255"
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-1 with-30 ml-1">
                                                    <label htmlFor="sport_min" className="form-label" style={{ marginBottom: '0px' }}>
                                                        sport_min
                                                    </label>
                                                    <input
                                                        type="number"
                                                        id="sport_min"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 0-65535"
                                                        required
                                                    />
                                                </div>
                                                <div className="mb-1 with-30 ml-1">
                                                    <label htmlFor="sport_max" className="form-label" style={{ marginBottom: '0px' }}>
                                                        sport_max
                                                    </label>
                                                    <input
                                                        type="number"
                                                        id="sport_max"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 0-65535"
                                                        required
                                                    />
                                                </div>
                                                <div className="mb-1 with-30">
                                                    <label htmlFor="dport_min" className="form-label" style={{ marginBottom: '0px' }}>
                                                        dport_min
                                                    </label>
                                                    <input
                                                        type="number"
                                                        id="dport_min"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 0-65535"
                                                        required
                                                    />
                                                </div>
                                                <div className="mb-1 with-30 ml-1">
                                                    <label htmlFor="dport_max" className="form-label" style={{ marginBottom: '0px' }}>
                                                        dport_max
                                                    </label>
                                                    <input
                                                        type="number"
                                                        id="dport_max"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 0-65535"
                                                        required
                                                    />
                                                </div>
                                                <div className="mb-1 with-30 ml-1">
                                                    <label htmlFor="vlan_min" className="form-label" style={{ marginBottom: '0px' }}>
                                                        vlan_min
                                                    </label>
                                                    <input
                                                        type="number"
                                                        id="vlan_min"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 0-4095"
                                                        required
                                                    />
                                                </div>
                                                <div className="mb-1 with-30 ml-1">
                                                    <label htmlFor="vlan_max" className="form-label" style={{ marginBottom: '0px' }}>
                                                        vlan_max
                                                    </label>
                                                    <input
                                                        type="number"
                                                        id="vlan_max"
                                                        className="form-control  form-control-sm"
                                                        onChange={addRuleData.handleChange}
                                                        onBlur={addRuleData.handleBlur}
                                                        placeholder="Ex: 0-4095"
                                                        required
                                                    />
                                                </div>
                                            </Col>
                                        </> : <></>}
                                        {ruleType === "tuple6" ? <>


                                            <div className="mb-1 with-30">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    sip
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="sip"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: ibid."
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    sip_mask
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="sip_mask"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-128"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    dip
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="dip"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-128"
                                                    required
                                                />
                                            </div>


                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    dip_mask
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="dip_mask"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-32"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    proto_min
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="proto_min"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-255"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    proto_max
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="proto_max"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-255"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    sport_min
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="sport_min"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-65535"
                                                    required
                                                />
                                            </div>
                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    sport_max
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="sport_max"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-65535"
                                                    required
                                                />
                                            </div>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    dport_min
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="dport_min"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-65535"
                                                    required
                                                />
                                            </div>
                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    dport_max
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="dport_max"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-65535"
                                                    required
                                                />
                                            </div>
                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    vlan_min
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="vlan_min"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-4095"
                                                    required
                                                />
                                            </div>
                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    vlan_max
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="vlan_max"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-4095"
                                                    required
                                                />
                                            </div>

                                        </> : <></>}
                                        {ruleType === "combined" ? <>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                                    Rule
                                                </label>
                                                <input
                                                    type="text"
                                                    id="rulecombined"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: [0.......N] "
                                                    required
                                                />
                                            </div>
                                        </> : <></>}
                                        {ruleType === "ipset4" ? <>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    sip
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="sip"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-4095"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    dip
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="dip"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-4095"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    sport
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="sport"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-65535"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    dport
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="dport"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-65535"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    proto
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="proto"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-255"
                                                    required
                                                />
                                            </div>
                                        </> : <></>}
                                        {ruleType === "ipset6" ? <>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    sip
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="sip"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-4095"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    dip
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="dip"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-4095"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    sport
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="sport"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-65535"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    dport
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="dport"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-65535"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    proto
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="proto"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0-255"
                                                    required
                                                />
                                            </div>

                                        </> : <></>}
                                        {ruleType === "packet_type" ? <>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                                    packet_type
                                                </label>
                                                <input
                                                    type="text"
                                                    id="packet_type"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: [60,100],[120-200],[250-300]"
                                                    required
                                                />
                                            </div>
                                            <Col md="12 d-flex">
                                                <Table>
                                                    <TableBody>
                                                        <tr>
                                                            <td width="200px">Highest priority type</td>
                                                            <td>netflow_template,netflow_data,sflow,decrypted</td>
                                                        </tr>
                                                        <tr>
                                                            <td>Normal type</td>
                                                            <td>error, vlan, mpls, gre, vxlan, ssl_tls, ipip, ip6, ip6ip, ip6ip6, teredo, ipsec_ah,ipsec_esp,gtpu,gtpv0,gtpv1,gtpv2,http,http2,sip,rtp, rtcp gtpu, gtpv0, gtpv1, gtpv2, http, http2, sip, rtp, rtcp, diameter, sgs_ap,s1ap,ngap,ftp,pop3,smtp,dns,radius,coap,pptp,2tp, https, icmp, bgp, ospf, isis, gtp, sctp</td>
                                                        </tr>
                                                    </TableBody>
                                                </Table>
                                            </Col>
                                        </> : <></>}
                                        {ruleType === "imsi" ? <>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                                    imsi
                                                </label>
                                                <input
                                                    type="text"
                                                    id="imsi"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder=""
                                                    required
                                                />
                                            </div>
                                        </> : <></>}
                                        {ruleType === "url" ? <>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                                    url
                                                </label>
                                                <input
                                                    type="text"
                                                    id="url"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: Max length 1024 bytes"
                                                    required
                                                />
                                            </div>
                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                                    host
                                                </label>
                                                <input
                                                    type="text"
                                                    id="host"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: Max length 1024 bytes"
                                                    required
                                                />
                                            </div>
                                        </> : <></>}
                                        {ruleType === "tcpflag" ? <>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                                    flags
                                                </label>
                                                <input
                                                    type="text"
                                                    id="flags"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: "
                                                    required
                                                />
                                            </div>
                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                                    payload_len
                                                </label>
                                                <input
                                                    type="text"
                                                    id="payload_len"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: "
                                                    required
                                                />
                                            </div>
                                        </> : <></>}
                                        {ruleType === "regex" ? <>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                                                    regex
                                                </label>
                                                <input
                                                    type="text"
                                                    id="regex"
                                                    className="form-control  form-control-sm"
                                                    defaultValue=""
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder='Ex: "abc","def","hij"'
                                                    required
                                                />
                                            </div>
                                            <div className="mb-1 with-30  ml-1">
                                                <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                                                    combined_regex
                                                </label>
                                                <input
                                                    type="text"
                                                    id="combined_regex"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: !200&100"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30  ml-1">
                                                <label htmlFor="role" className="form-label" style={{ marginBottom: '0px' }}>
                                                    Search Type
                                                </label>
                                                <select
                                                    className="form-select form-select-sm"
                                                    data-trigger
                                                    name="role"
                                                    onChange={() => {
                                                        setRuleType(document.getElementById("rule_type123").value)
                                                    }}
                                                    onBlur={addRuleData.handleBlur}
                                                    id="rule_type123"
                                                    required
                                                >

                                                    <option value="full_packet">full_packet</option>
                                                    <option value="solid_window">solid_window</option>
                                                    <option value="float_window">float_window</option>
                                                </select>
                                            </div>
                                            <div className="mb-1 with-30  ml-1">
                                                <label htmlFor="role" className="form-label" style={{ marginBottom: '0px' }}>
                                                    search_start_type
                                                </label>
                                                <select
                                                    className="form-select form-select-sm"
                                                    data-trigger
                                                    name="role"
                                                    onChange={() => {
                                                        setRuleType(document.getElementById("rule_type123").value)
                                                    }}
                                                    onBlur={addRuleData.handleBlur}
                                                    id="rule_type123"
                                                    required
                                                >

                                                    <option value="from_l2_load">from_l2_load</option>
                                                    <option value="from_l3_load">from_l3_load</option>
                                                    <option value="from_l4_load">from_l4_load</option>
                                                </select>
                                            </div>
                                            <div className="mb-1 with-30">
                                                <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                                    search_area
                                                </label>
                                                <input
                                                    type="text"
                                                    id="search_area"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: [60,100],[120-200],[250-300]"
                                                    required
                                                />
                                            </div>
                                        </> : <></>}

                                    </Col>
                                </Row>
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
                                        Add Rule
                                    </button>
                                    {/*<button type="button" className="btn btn-success" id="edit-btn">Update</button>*/}
                                </div>
                            </ModalFooter>
                        </form>


                    </TabPane>
                    <TabPane tabId="2" className='p-2' >
                        <Row>
                            <Col md={12}>
                                <div className="table-responsive table-card p-2 mb-1">
                                    <table className="table align-middle table-nowrap">
                                        <thead>
                                            <tr>
                                                <th className="fixed-col">Rule Id</th>
                                                <th>Rule Type</th>
                                                <th>Rule Configuration</th>
                                                <th className="fixed-col">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {Object.entries(pro_getaclruledata).map(([ruleId, ruleData]) => (
                                                <tr key={ruleId}>
                                                    <td className="fixed-col">{ruleId}</td>
                                                    <td>{ruleData.rule_type}</td>
                                                    <td>
                                                    {Object.entries(ruleData.rule_cfg).map(([key, value]) => (
                                                            <span key={key}><b>{key}:</b> {value} </span>
                                                        ))}
                                                    </td>
                                                    
                                                    <td className="vstack gap-2 p-2 fixed-col" style={{ display: '-webkit-box' }}>
                                                        <div className="edit" id='editrule001' style={{ display: '-webkit-box' }}>
                                                            <button
                                                                className="btn btn-sm btn-success edit-item-btn iconsetup"
                                                                data-bs-toggle="modal"
                                                                data-bs-target="#showModal"
                                                            >
                                                                <FaEdit />
                                                            </button>
                                                            <UncontrolledTooltip
                                                                placement="bottom"
                                                                target="editrule001"
                                                            >
                                                                Edit Rule
                                                            </UncontrolledTooltip>
                                                        </div>
                                                        <div
                                                            id="clear_stats123"
                                                        >
                                                            <button
                                                                className="btn btn-sm btn-warning clear-item-btn iconsetup"

                                                            >
                                                                <FaEraser />
                                                            </button>
                                                            <UncontrolledTooltip
                                                                placement="bottom"
                                                                target="clear_stats123"
                                                            >
                                                                Clear Stats
                                                            </UncontrolledTooltip>
                                                        </div>
                                                        <div
                                                            className="remove"
                                                            id='deleterule001'
                                                        >
                                                            <button
                                                                className="btn btn-sm btn-danger remove-item-btn iconsetup"
                                                                data-bs-toggle="modal"
                                                                data-bs-target="#deleteRecordModal"
                                                            >
                                                                <FaTrashAlt />
                                                            </button>
                                                            <UncontrolledTooltip
                                                                placement="bottom"
                                                                target="deleterule001"
                                                            >
                                                                Delete Rule
                                                            </UncontrolledTooltip>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </Col>
                        </Row>
                    </TabPane>
                    <TabPane tabId="3" className='p-2' >
                        rule stats diagram
                    </TabPane>
                </TabContent>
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
                        addRuleData.handleSubmit();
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
                                defaultValue={deviceIpAddress}
                                onChange={addRuleData.handleChange}
                                onBlur={addRuleData.handleBlur}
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
                                onChange={addRuleData.handleChange}
                                onBlur={addRuleData.handleBlur}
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
                                onChange={addRuleData.handleChange}
                                onBlur={addRuleData.handleBlur}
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
                                onChange={addRuleData.handleChange}
                                onBlur={addRuleData.handleBlur}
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
                                onChange={addRuleData.handleChange}
                                onBlur={addRuleData.handleBlur}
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
                                onChange={addRuleData.handleChange}
                                onBlur={addRuleData.handleBlur}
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

export default ACLGroupForm;
