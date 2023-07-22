/**
@Description      : This file contain Goldstone config form 
**/


import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Form, Row, Col, FloatingLabel, Table, Button } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import { Formik, Field } from "formik";
import {
    getRuleData,
    getOneRuleData,
    setRuleData,
} from "../../../store/PacketProker/action";
import { useParams } from "react-router-dom";


function FilterCriteriaForm(props) {
    const deviceIpAddress = useParams().id;
    const dispatch = useDispatch();
    const PacketProkerMapList = useSelector(
        (state) => state?.PacketProker_reducer?.coOrdinateDataSet
    );

    console.log("PacketProkerMapList", PacketProkerMapList[0].mapId)


    const BrokerUpdateRuleDataSet = useSelector(
        (state) => state?.PacketProker_reducer?.getOneRule_red
    );

    const [submittedData, setSubmittedData] = useState([]);
    console.log('%c⧭', 'color: #ffcc00', submittedData);


    const [brokerRequestBody, setBrokerRequestBody] = useState({
        deviceId: deviceIpAddress,
        counters: "",
        mapid: "",
        ruleid: "",
        stats: "",
        action: "",
        srcmac: "",
        destmac: "",
        ethertype: "",
        ipdst: "",
        ipsrc: "",
        srcipv6: "",
        smask: "",
        dstipv6: "",
        dmask: "",
        ttl: "",
        src_l4port: "",
        dst_l4port: "",
        protocol: "",
        isUpdate:false
    });
    console.log("brokerRequestBody", brokerRequestBody)
    useEffect(() => {
        if (
            BrokerUpdateRuleDataSet &&
            Object.keys(BrokerUpdateRuleDataSet)?.length > 0
        ) {
            setBrokerRequestBody((prevState) => ({
                ...prevState,
                counters: BrokerUpdateRuleDataSet?.counters,
                map_id: PacketProkerMapList[0].mapId,
                rule_id: BrokerUpdateRuleDataSet?.ruleId,
                stats: BrokerUpdateRuleDataSet?.stats,
                action: BrokerUpdateRuleDataSet?.action,
                srcmac: BrokerUpdateRuleDataSet?.srcmac,
                destmac: BrokerUpdateRuleDataSet?.destmac,
                ethertype: BrokerUpdateRuleDataSet?.ethertype,
                ipdst: BrokerUpdateRuleDataSet?.ipdst,
                ipsrc: BrokerUpdateRuleDataSet?.ipsrc,
                srcipv6: BrokerUpdateRuleDataSet?.srcipv6,
                smask: BrokerUpdateRuleDataSet?.smask,
                dstipv6: BrokerUpdateRuleDataSet?.dstipv6,
                dmask: BrokerUpdateRuleDataSet?.dmask,
                ttl: BrokerUpdateRuleDataSet?.ttl,
                src_l4port: BrokerUpdateRuleDataSet?.src_l4port,
                dst_l4port: BrokerUpdateRuleDataSet?.dst_l4port,
                protocol: BrokerUpdateRuleDataSet?.protocol,
            }));
        }
    }, [BrokerUpdateRuleDataSet]);




    const handleSubmit = (event) => {
        dispatch(setRuleData(brokerRequestBody));
        setSubmittedData(brokerRequestBody);
        //setSubmittedData(() => [ brokerRequestBody]); // Add the current brokerRequestBody to the submittedData array
        setBrokerRequestBody({
            // Reset the brokerRequestBody to the initial state after submission
            // You can modify this based on your requirement
            deviceId: deviceIpAddress,
            mapId: PacketProkerMapList[0].mapId,
            counters: "",
            mapid: "",
            ruleid: "",
            stats: "",
            action: "",
            srcmac: "",
            destmac: "",
            ethertype: "",
            ipdst: "",
            ipsrc: "",
            srcipv6: "",
            smask: "",
            dstipv6: "",
            dmask: "",
            ttl: "",
            src_l4port: "",
            dst_l4port: "",
            protocol: "",
        });

    };



    return (
        <>

            <Formik onSubmit={handleSubmit}>
                {({ }) => (
                    <Form>
                        <Col>
                            <FloatingLabel controlId="floatingInput" label="Map ID" className="mb-3">
                                <Field
                                    type="text"
                                    name="map_Id"
                                    placeholder="name"
                                    size="sm"
                                    className="form-control"
                                    value={brokerRequestBody?.mapid}
                                    onChange={(e) => {
                                        setBrokerRequestBody({
                                            ...brokerRequestBody,
                                            mapid: e.target.value,
                                        });
                                    }}


                                />
                            </FloatingLabel>
                        </Col>
                        <Col>
                            <FloatingLabel controlId="floatingInput" label="Rule ID" className="mb-3">
                                <Field
                                    type="text"
                                    name="ruleId"
                                    placeholder="name"
                                    size="sm"
                                    className="form-control"
                                    value={brokerRequestBody?.ruleid}
                                    onChange={(e) => {
                                        setBrokerRequestBody({
                                            ...brokerRequestBody,
                                            ruleid: e.target.value,
                                        });
                                    }}
                                />
                            </FloatingLabel>
                        </Col>
                        <Row>
                            <Col>
                                <div className="col-6">
                                    <label
                                        htmlFor="matchall"
                                        className="form-label fw-bold"
                                    >
                                        Action :
                                    </label>
                                </div>
                                <div className="col-8">
                                    <div className="form-check form-switch">
                                        <Field
                                            type="checkbox"
                                            className="form-check-input"
                                            id="action"
                                            name="action"
                                            checked={brokerRequestBody.action === "Permit"} // Check if the action is "Permit" to set the checkbox state
                                            onChange={(e) => {
                                                const newAction = e.target.checked ? "Permit" : "Deny"; // Ternary operator to set the new action based on checkbox state
                                                setBrokerRequestBody({
                                                    ...brokerRequestBody,
                                                    action: newAction,
                                                });
                                            }}
                                        />
                                    </div>
                                </div>
                            </Col>
                            <Col>
                                <div className="col-6">
                                    <label
                                        htmlFor="stats"
                                        className="form-label fw-bold"
                                    >
                                        Stats :
                                    </label>
                                </div>
                                <div className="col-8">
                                    <div className="form-check form-switch">
                                        <Field
                                            type="checkbox"
                                            className="form-check-input"
                                            id="stats"
                                            name="stats"
                                            checked={brokerRequestBody.stats === "enabled"}
                                            onChange={(e) => {
                                                const newStats = e.target.checked ? "enabled" : "disabled";
                                                setBrokerRequestBody({
                                                    ...brokerRequestBody,
                                                    stats: newStats,
                                                });
                                            }}
                                        />
                                    </div>
                                </div>
                            </Col>
                        </Row>
                        <Table striped bordered hover className="mt-3" >
                            <thead>
                                <tr>
                                    <th colSpan={4}>Available Filters</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>L2</td>
                                    <td>
                                        <FloatingLabel controlId="floatingInput" label="SMAC" className="mb-3">
                                            <Field
                                                type="text"
                                                name="srcmac"
                                                id="srcmac"
                                                size="sm"
                                                className="form-control"
                                                style={{ height: '50px' }}
                                                value={brokerRequestBody?.srcmac}
                                                onChange={(e) => {
                                                    setBrokerRequestBody({
                                                        ...brokerRequestBody,
                                                        srcmac: e.target.value,
                                                    });
                                                }}
                                            />
                                        </FloatingLabel>
                                    </td>
                                    <td>
                                        <FloatingLabel controlId="floatingInput" label="DMAC" className="mb-3">
                                            <Field
                                                type="text"
                                                name="destmac"
                                                id="destmac"
                                                size="sm"
                                                className="form-control"
                                                style={{ height: '50px' }}
                                                value={brokerRequestBody?.destmac}
                                                onChange={(e) => {
                                                    setBrokerRequestBody({
                                                        ...brokerRequestBody,
                                                        destmac: e.target.value,
                                                    });
                                                }}
                                            />
                                        </FloatingLabel>
                                    </td>
                                    <td>
                                        <FloatingLabel controlId="floatingInput" label="Ether Type" className="mb-3">
                                            <Field
                                                type="text"
                                                name="ethertype"
                                                id="ethertype"
                                                size="sm"
                                                className="form-control"
                                                style={{ height: '50px' }}
                                                value={brokerRequestBody?.ethertype}
                                                onChange={(e) => {
                                                    setBrokerRequestBody({
                                                        ...brokerRequestBody,
                                                        ethertype: e.target.value,
                                                    });
                                                }}
                                            />
                                        </FloatingLabel>
                                    </td>
                                </tr>
                                <tr rowSpan={4}>
                                    <td>L3</td>
                                    <td colSpan={3}>
                                        <tr>
                                            <td>
                                                <FloatingLabel controlId="floatingInput" label="DIP" className="mb-3">
                                                    <Field
                                                        type="text"
                                                        name="ipdst"
                                                        id="ipdst"
                                                        size="sm"
                                                        className="form-control"
                                                        style={{ height: '50px' }}
                                                        value={brokerRequestBody?.ipdst}
                                                        onChange={(e) => {
                                                            setBrokerRequestBody({
                                                                ...brokerRequestBody,
                                                                ipdst: e.target.value,
                                                            });
                                                        }}
                                                    />
                                                </FloatingLabel>
                                            </td>
                                            <td>
                                                <FloatingLabel controlId="floatingInput" label="SIP" className="mb-3">
                                                    <Field
                                                        type="text"
                                                        name="ipsrc"
                                                        id="ipsrc"
                                                        size="sm"
                                                        className="form-control"
                                                        style={{ height: '50px' }}
                                                        value={brokerRequestBody?.ipsrc}
                                                        onChange={(e) => {
                                                            setBrokerRequestBody({
                                                                ...brokerRequestBody,
                                                                ipsrc: e.target.value,
                                                            });
                                                        }}
                                                    />
                                                </FloatingLabel>
                                            </td>
                                            <td>
                                                <FloatingLabel controlId="floatingInput" label="SIP V6" className="mb-3">
                                                    <Field
                                                        type="text"
                                                        name="srcipv6"
                                                        id="srcipv6"
                                                        size="sm"
                                                        className="form-control"
                                                        style={{ height: '50px' }}
                                                        value={brokerRequestBody?.srcipv6}
                                                        onChange={(e) => {
                                                            setBrokerRequestBody({
                                                                ...brokerRequestBody,
                                                                srcipv6: e.target.value,
                                                            });
                                                        }}
                                                    />
                                                </FloatingLabel>
                                            </td>
                                            <td>
                                                <FloatingLabel controlId="floatingInput" label="SMASK" className="mb-3">
                                                    <Field
                                                        type="text"
                                                        name="smask"
                                                        id="smask"
                                                        size="sm"
                                                        className="form-control"
                                                        style={{ height: '50px' }}
                                                        value={brokerRequestBody?.smask}
                                                        onChange={(e) => {
                                                            setBrokerRequestBody({
                                                                ...brokerRequestBody,
                                                                smask: e.target.value,
                                                            });
                                                        }}
                                                    />
                                                </FloatingLabel>
                                            </td>
                                        </tr>
                                        <br />
                                        <tr>
                                            <td>
                                                <FloatingLabel controlId="floatingInput" label="DIP V6" className="mb-3">
                                                    <Field
                                                        type="text"
                                                        name="dstipv6"
                                                        id="dstipv6"
                                                        size="sm"
                                                        className="form-control"
                                                        style={{ height: '50px' }}
                                                        value={brokerRequestBody?.dstipv6}
                                                        onChange={(e) => {
                                                            setBrokerRequestBody({
                                                                ...brokerRequestBody,
                                                                dstipv6: e.target.value,
                                                            });
                                                        }}
                                                    />
                                                </FloatingLabel>
                                            </td>
                                            <td>
                                                <FloatingLabel controlId="floatingInput" label="DMASK" className="mb-3">
                                                    <Field
                                                        type="text"
                                                        name="dmask"
                                                        id="dmask"
                                                        size="sm"
                                                        className="form-control"
                                                        style={{ height: '50px' }}
                                                        value={brokerRequestBody?.dmask}
                                                        onChange={(e) => {
                                                            setBrokerRequestBody({
                                                                ...brokerRequestBody,
                                                                dmask: e.target.value,
                                                            });
                                                        }}
                                                    />
                                                </FloatingLabel>
                                            </td>
                                            <td>
                                                <FloatingLabel controlId="floatingInput" label="TTL" className="mb-3">
                                                    <Field
                                                        type="text"
                                                        name="ttl"
                                                        id="ttl"
                                                        size="sm"
                                                        className="form-control"
                                                        style={{ height: '50px' }}
                                                        value={brokerRequestBody?.ttl}
                                                        onChange={(e) => {
                                                            setBrokerRequestBody({
                                                                ...brokerRequestBody,
                                                                ttl: e.target.value,
                                                            });
                                                        }}
                                                    />
                                                </FloatingLabel>
                                            </td>
                                        </tr>
                                    </td>
                                </tr>
                                <tr >
                                    <td>L4</td>
                                    <td>
                                        <FloatingLabel controlId="floatingInput" label="S Port" className="mb-3">
                                            <Field
                                                type="text"
                                                name="src_l4port"
                                                id="src_l4port"
                                                size="sm"
                                                className="form-control"
                                                style={{ height: '50px' }}
                                                value={brokerRequestBody?.src_l4port}
                                                onChange={(e) => {
                                                    setBrokerRequestBody({
                                                        ...brokerRequestBody,
                                                        src_l4port: e.target.value,
                                                    });
                                                }}
                                            />
                                        </FloatingLabel>
                                    </td>
                                    <td>
                                        <FloatingLabel controlId="floatingInput" label="D Port" className="mb-3">
                                            <Field
                                                type="text"
                                                name="dst_l4port"
                                                id="dst_l4port"
                                                size="sm"
                                                className="form-control"
                                                style={{ height: '50px' }}
                                                value={brokerRequestBody?.dst_l4port}
                                                onChange={(e) => {
                                                    setBrokerRequestBody({
                                                        ...brokerRequestBody,
                                                        dst_l4port: e.target.value,
                                                    });
                                                }}
                                            />
                                        </FloatingLabel>
                                    </td>
                                    <td>
                                        <FloatingLabel controlId="floatingInput" label="Protocol" className="mb-3">
                                            <Field
                                                type="text"
                                                name="protocol"
                                                id="protocol"
                                                size="sm"
                                                className="form-control"
                                                style={{ height: '50px' }}
                                                value={brokerRequestBody?.protocol}
                                                onChange={(e) => {
                                                    setBrokerRequestBody({
                                                        ...brokerRequestBody,
                                                        protocol: e.target.value,
                                                    });
                                                }}
                                            />
                                        </FloatingLabel>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                        <br />
                        <Row>
                            <Col>
                                <div className="d-grid gap-2">
                                    <Button
                                        variant="secondary"

                                    >
                                        Reset
                                    </Button>
                                </div>
                            </Col>
                            <Col>
                                <div className="d-grid gap-2">
                                    <Button
                                        variant="primary"
                                        onClick={handleSubmit}
                                    >
                                        Add Rule
                                    </Button>
                                </div>
                            </Col>
                        </Row>
                    </Form>
                )}
            </Formik>




        </>
    );
}

export default FilterCriteriaForm;
