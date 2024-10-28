// App.js
import { React, useEffect, useState } from "react";
import classnames from 'classnames';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaEdit, FaEraser, FaTrashAlt } from "react-icons/fa";
import { UncontrolledTooltip } from "reactstrap";
import { ToastContainer, toast } from "react-toastify";
import "./table.css"

import { getAclConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { Container, Input, Row, Col, Nav, NavItem, NavLink, Spinner, TabContent, TabPane, CardTitle, CardText, Button, Card } from "reactstrap";

const ACLGroupForm = ({ groupid }) => {


    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const deviceOsVersion = useParams().osVersion;
    const [activeTab, setActiveTab] = useState('1');


    useEffect(() => {
        dispatch(getAclConfigData(deviceIpAddress));
    }, [dispatch, deviceIpAddress]);


    const { pro_aclLoading, pro_getacldata } = useSelector((state) => ({
        pro_aclLoading: state?.AdvancedPP_reducer?.pro_aclLoading,
        pro_getacldata: state?.AdvancedPP_reducer?.pro_getacldata,
    }));

    // Tabs
    const toggle = (tab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
        }
    };


    console.log(pro_getacldata)
    // Sample data
    const data = [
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


    return (
        <div>

            <h5>Group {groupid}</h5>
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
                        creating rules
                    </TabPane>
                    <TabPane tabId="2" className='p-2' >
                        <Row>
                            <Col md={12}>
                                <div className="table-responsive table-card p-2 mb-1">
                                    <table className="table align-middle table-nowrap">
                                        <thead>
                                            <tr>
                                                <th className="fixed-col">Rule Id</th>
                                                
                                                <th>Rule Configuration</th>
                                                <th>Rule Type</th>
                                                <th className="fixed-col">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data.map((item) => (
                                                <tr key={item.id}>
                                                    <td className="fixed-col">{item.id}</td>

                                                    <td>
                                                        {Object.entries(item.rule_config).map(([key, value]) => (
                                                            <span  key={key}><b>{key}:</b> {value} </span>
                                                        ))}
                                                    </td>
                                                    <td>{item.age}</td>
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

        </div>
    );
};

export default ACLGroupForm;
