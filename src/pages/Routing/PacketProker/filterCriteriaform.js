/**
@Description      : This file contain Goldstone config form 
**/


import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Form, Row, Col, FloatingLabel, Table, Button } from "react-bootstrap";
import { Formik, Field } from "formik";
import { getRuleData, setRuleData } from "../../../store/PacketProker/action";
import { useParams } from "react-router-dom";


function FilterCriteriaForm(props) {

    const deviceIpAddress = useParams().id;
    const dispatch = useDispatch();
    const [isRuleUpdated, setIsRuleUpdated] = useState(false);
    const [brokerRequestBody, setBrokerRequestBody] = useState({
        deviceId: deviceIpAddress,
        mapId: props?.mapId,
        ruleId: props?.getOneRule?.ruleId,
        isUpdate: false,
        action: "",
        stats: "",
    });

    useEffect(() => {
        dispatch(
            getRuleData({
                mapId: props?.mapId,
                deviceId: deviceIpAddress,
            })
        )
        if (props?.getOneRule) {
            setBrokerRequestBody((prevState) => ({
                ...prevState,

                ruleId: props?.getOneRule?.ruleId,
                action: props?.getOneRule?.action,
                stats: props?.getOneRule?.stats,
                srcmac: props?.getOneRule?.srcmac,
                destmac: props?.getOneRule?.destmac,
                ethertype: props?.getOneRule?.ethertype,
                ipdst: props?.getOneRule?.ipdst,
                ipsrc: props?.getOneRule?.ipsrc,
                srcipv6: props?.getOneRule?.srcipv6,
                smask: props?.getOneRule?.smask,
                dstipv6: props?.getOneRule?.dstipv6,
                dmask: props?.getOneRule?.dmask,
                ttl: props?.getOneRule?.ttl,
                src_l4port: props?.getOneRule?.src_l4port,
                dst_l4port: props?.getOneRule?.src_l4port,
                dst_l4port: props?.getOneRule?.src_l4port,
                protocol: props?.getOneRule?.protocol,
                isUpdate: props?.getOneRule?.ruleId ? true : false
            }));
        }
        setIsRuleUpdated(Boolean(props.getOneRule?.ruleId));
    }, [props?.getOneRule]);

    const getRule_red = useSelector((state) => state?.PacketProker_reducer?.getRule_red.map((Rule) => (Rule.ruleId)));
    const RuleIdValidation = brokerRequestBody?.ruleId;
    const isMapIdValid = getRule_red.includes(RuleIdValidation);
    console.log("isValidateRuleId", isMapIdValid)

    const handleSubmit = async (event) => {
        if (isMapIdValid || !brokerRequestBody.ruleId || !brokerRequestBody.action || !brokerRequestBody.stats) {
            alert('Map ID already exists. Please use a different ID.');
            return;
        }
        const cleanedRequestBody = removeEmptyFields(brokerRequestBody);

        await dispatch(setRuleData(cleanedRequestBody));

        setBrokerRequestBody({
            action: "",
            stats: "",
            srcmac: "",
            destmac: "",
            ethertype: "",
            ipdst: "",
            ipsrc: "",
            srcipv6: "",
            smask: '',
            dstipv6: '',
            dmask: "",
            ttl: "",
            src_l4port: "",
            dst_l4port: "",
            protocol: "",
            deviceId: deviceIpAddress,
            mapId: props?.mapId,
            ruleId: "",
            isUpdate: false
        });

        props.handleRuleSubmit(event);

        setIsRuleUpdated(false);

    };

    // Utility function to remove empty or falsy fields from an object
    const removeEmptyFields = (obj) => {
        const cleanedObj = { isUpdate: false };
        for (const key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key) && obj[key]) {
                cleanedObj[key] = obj[key];
            }
        }
        return cleanedObj;
    };



    const handleInputChange = (fieldName, value) => {
        setBrokerRequestBody({
            ...brokerRequestBody,
            [fieldName]: value,
        });
    };

    const handleReset = () => {
        // Reset the value to an initial state (e.g., empty string)
        setBrokerRequestBody({
            action: "deny",
            stats: "disabled",
            srcmac: "",
            destmac: "",
            ethertype: "",
            ipdst: "",
            ipsrc: "",
            srcipv6: "",
            smask: '',
            dstipv6: '',
            dmask: "",
            ttl: "",
            src_l4port: "",
            dst_l4port: "",
            dst_l4port: "",
            protocol: "",
            ruleId: "",
            deviceId: deviceIpAddress,
            mapId: props?.mapId,
            isUpdate: props.getOneRule ? false : true
        })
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
                                    value={brokerRequestBody?.mapId}
                                    onChange={(e) => handleInputChange("mapId", e.target.value)}
                                    readOnly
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
                                    value={brokerRequestBody?.ruleId}
                                    onChange={(e) => {
                                        setBrokerRequestBody({
                                            ...brokerRequestBody,
                                            ruleId: e.target.value,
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

                                    <div className="row">
                                        <label className="d-flex">
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                id="permit"
                                                name="permit"
                                                checked={brokerRequestBody.action === "permit"}
                                                onChange={() => {
                                                    setBrokerRequestBody({
                                                        ...brokerRequestBody,
                                                        action: "permit",
                                                    });
                                                }}
                                            />
                                            Permit
                                        </label>
                                        <label>
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                id="deny"
                                                name="deny"
                                                checked={brokerRequestBody.action === "deny"}
                                                onChange={() => {
                                                    setBrokerRequestBody({
                                                        ...brokerRequestBody,
                                                        action: "deny",
                                                    });
                                                }}
                                            />
                                            Deny
                                        </label>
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
                                    <div className="row">
                                        <label>
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                id="enabled"
                                                name="stats"
                                                checked={brokerRequestBody.stats === "enabled"}
                                                onChange={() => {
                                                    setBrokerRequestBody({
                                                        ...brokerRequestBody,
                                                        stats: "enabled",
                                                    });
                                                }}
                                            />
                                            Enabled
                                        </label>
                                        <label>
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                id="disabled"
                                                name="stats"
                                                checked={brokerRequestBody.stats === "disabled"}
                                                onChange={() => {
                                                    setBrokerRequestBody({
                                                        ...brokerRequestBody,
                                                        stats: "disabled",
                                                    });
                                                }}
                                            />
                                            Disabled
                                        </label>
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
                                        onClick={handleReset}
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
                                        {isRuleUpdated ? 'Update Rule' : 'Add Rule'}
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
