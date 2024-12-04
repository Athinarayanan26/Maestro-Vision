// App.js
import { React, useEffect, useState } from "react";
import classnames from 'classnames';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaEdit, FaEraser, FaTrashAlt } from "react-icons/fa";
import "./table.css"
import { useFormik } from "formik";
import Loadersm from "../../../../Components/Common/Loadersm"
import { getAclConfigData, addAclRuleData, getAclRuleData, deleteAclRuleData, updateAclRuleData } from "../../../../store/AdvancedPacketBroker/action";
import {
    UncontrolledTooltip,
    ModalBody,
    ModalFooter, Row, Col, Nav, NavItem, NavLink, Spinner, TabContent, TabPane, CardTitle, CardText, Button, Card
} from "reactstrap";
import { Table, TableBody, tr, td } from "@mui/material";
const ACLGroupCombined = ({ groupid }) => {


    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const deviceOsVersion = useParams().osVersion;
    const [activeTab, setActiveTab] = useState('1');
    const [modal_list, setmodal_list] = useState(false);
    const [modal_update_list, setmodal_update_list] = useState(false);
    const [showModals, setShowModals] = useState(false);
    const [ruleid, setRuleid] = useState('');
    const [ruleType, setRuleType] = useState("l2");
    const [updateRuleType, setUpdateRuleType] = useState("l2");
    const [updateRuleConfig, setUpdateRuleConfig] = useState({})
    const [updateRuleId, setUpdateRuleId] = useState("")
    const tog_list = () => {
        setmodal_list(!modal_list);
    };

    const [isOpen, setIsOpen] = useState(false);
    const closeModal = () => setIsOpen(false);

    const { pro_aclLoading, pro_getacldata, pro_getaclruledata } = useSelector((state) => ({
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
        if (!pro_aclLoading) {
            dispatch(getAclRuleData({
                "deviceId": deviceIpAddress,
                "group": groupid
            }));
        }
    }, [!pro_aclLoading]);



    // Tabs
    const toggle = (tab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
        }
    };


    const addRuleData = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: false,
        initialValues: {
            rule_ids: '',
        },
        onSubmit: async (values) => {
            var ruleid = String(values.rule_ids)
            delete values.rule_ids;
            var requestParams = {}
            requestParams = {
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
            requestParams.aclGroups[groupid] = requestParams.aclGroups.group_id;

            requestParams.aclGroups[groupid].rules[ruleid] = requestParams.aclGroups[groupid].rules.ruleid;
            delete requestParams.aclGroups[groupid].rules.ruleid;
            delete requestParams.aclGroups.group_id;
            dispatch(addAclRuleData(requestParams));
        },
    });


    const onDeleteRule = (ruleid) => {
        dispatch(deleteAclRuleData(
            {
                "deviceId": deviceIpAddress,
                "group": groupid.split('_')[1],
                "index": ruleid
            }
        ))
    }





    const updateRuleData = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: true,
        initialValues: {
        },
        onSubmit: async (values) => {
            var ruleid = String(values.rule_ids)
            delete values.rule_ids;
            const requestParams = {
                "deviceId": deviceIpAddress,
                "isUpdate": true,
                "aclGroups": {
                    groupid: {
                        "rules": {
                            updateRuleId: {
                                "Rule Cfg": values,
                                "Rule Type": updateRuleType
                            }
                        }
                    }
                }
            }



            requestParams.aclGroups[groupid] = requestParams.aclGroups.groupid;

            requestParams.aclGroups[groupid].rules[updateRuleId] = requestParams.aclGroups[groupid].rules.updateRuleId;
            delete requestParams.aclGroups[groupid].rules.updateRuleId;
            delete requestParams.aclGroups.groupid;
            //return; 
            dispatch(updateAclRuleData(requestParams));
        },
    });


    return (
        <div className="p-3">
            <div>
                        <form
                            className="tablelist-form"  
                            onSubmit={(e) => {
                                e.preventDefault();
                                addRuleData.handleSubmit();
                                return false;
                            }}
                            action="#"
                        >
                           

                                <Row>
                                    <Col md="6">
                                        <div className="mb-1 with-50">
                                            <label htmlFor="rule_id" className="form-label" style={{ marginBottom: '0px' }}>
                                                Rule Id
                                            </label>
                                            <input
                                                type="text"
                                                id="rule_ids"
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
                                                <option value="" default>Select...</option>
                                                <option value="l2">L2</option>
                                                <option value="tuple4">Tuple 4</option>
                                                <option value="tuple6">Tuple 6</option>
                                               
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
                                                    Dmac
                                                </label>
                                                <input
                                                    type="text"
                                                    id="Dmac"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                                    required
                                                />
                                            </div>
                                            <div className="mb-1 with-30  ml-1">
                                                <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                                                    Smac
                                                </label>
                                                <input
                                                    type="text"
                                                    id="Smac"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 00:1A:2B:3C:4D:5E"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30  ml-1">
                                                <label htmlFor="email" className="form-label" style={{ marginBottom: '0px' }}>
                                                    Ether Type
                                                </label>
                                                <input
                                                    type="text"
                                                    id="Ether Type"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 0XXXX or any"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="password" className="form-label" style={{ marginBottom: '0px' }}>
                                                    Vlan L1
                                                </label>
                                                <input
                                                    type="number"
                                                    id="Vlan L1"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 1-4095 or any or 0"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    Vlan L2
                                                </label>
                                                <input
                                                    type="number"
                                                    id="Vlan L2"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 123"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    Vlan L3
                                                </label>
                                                <input
                                                    type="number"
                                                    id="Vlan L3"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 123"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-1 with-30 ml-1">
                                                <label htmlFor="phoneNumber" className="form-label" style={{ marginBottom: '0px' }}>
                                                    Vlan L4
                                                </label>
                                                <input
                                                    type="number"
                                                    id="Vlan L4"
                                                    className="form-control  form-control-sm  form-control  form-control-sm-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 123"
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
                                                        placeholder="Ex: 192.168.1.1"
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
                                                    placeholder="Ex: 192.168.1.1"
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
                                                    placeholder="Ex: 116.79.219.77"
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
                                                    placeholder="Ex: 2.2.2.2"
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
                                                    placeholder="Ex: 2001:db8::1"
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
                                                    placeholder="Ex: 2001:db8::1"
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
                                                    placeholder="Ex: vxlan"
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
                                                    type="number"
                                                    id="imsi"
                                                    className="form-control  form-control-sm"
                                                    onChange={addRuleData.handleChange}
                                                    onBlur={addRuleData.handleBlur}
                                                    placeholder="Ex: 3104101234567890"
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
                                                    placeholder="Ex: http://www.example.com/index.html"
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
                                                    placeholder="Ex: SYN, ACK"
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
                                                    placeholder="Ex: 123"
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
                           
                           
                        </form>
            </div>
        </div>
    );
};

export default ACLGroupCombined;
