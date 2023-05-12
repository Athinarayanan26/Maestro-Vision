/**
@CreatedBy        : Vasanth V
@CreatedTime      : May 8 2023
@ModifiedBy       : Vasanth V
@ModifiedTime     : May 11 2023
@Description      : This file contain Goldstone config form 
**/


import { updateInterfaceConfigData } from "../../../store/Interfaces/action";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Form, Row, Col } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import { Formik, Field } from 'formik';
import {
    speedOptions,
    interfaceTypeOptions,
    portSpeedOptions,
    FecMode,
    NeftyLoopBackType,
    ModulationFormat,
    PrbsType,
    FecType,
    HostSignalRate
} from "./interfaceCommonConfigData";



function GoldstoneinterfaceCofig(props) {

    const dispatch = useDispatch();


    const interfaceConfigDataSet = useSelector((state) => {
        return state.Interface_reducer.interfaceConfigData;
    });


    const [requestBody, setRequestBody] = useState({
        deviceId: '',
        name: ' ',
        adminStatus: false,
        mtu: '',
        fec: '',
        interfaceType: '',
        autoNegotiate: false,
        speed: '',
        numchannel: '',
        channelspeed: '',
        berPeriod: '',
        chlFrequency: '',
        netifyLoopbackType: '',
        modulationFormat: '',
        outputPower: '',
        prbsType: '',
        pulseShaping: false,
        txDisable: false,
        txLaserFrequency: '',
        signalRate: '',
        fecType: '',
        'loopback-type': ''
    });



    useEffect(() => {
        if (interfaceConfigDataSet) {

            setRequestBody(prevState => ({

                ...prevState,
                deviceId: props?.goldstonemodalProps?.deviceId,
                name: props?.goldstonemodalProps?.name,
                adminStatus: interfaceConfigDataSet.adminStatus,
                mtu: interfaceConfigDataSet.mtu,
                fec: interfaceConfigDataSet.fec,
                interfaceType: interfaceConfigDataSet.interfaceType,
                autoNegotiate: interfaceConfigDataSet.autoNegotiate,
                speed: interfaceConfigDataSet.speed,
                berPeriod: interfaceConfigDataSet.berPeriod,
                chlFrequency: interfaceConfigDataSet.chlFrequency,
                pulseShaping: interfaceConfigDataSet.pulseShaping,

            }));
        }
    }, [interfaceConfigDataSet]);

    const handleSubmit = (event) => {
        dispatch(updateInterfaceConfigData(requestBody));
        closeModal();
    };

    const closeModal = () => props.setShowModal(false);


    return (
        <>
            <Modal
                show={props.showModal}
                onHide={closeModal}
                dialogClassName="modal-90w"
                size="xl"
                fullscreen="true"
            >
                <Modal.Header closeButton>
                    <Modal.Title>GoldStone Device Configuration</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Modal.Body>
                        <Formik initialValues={requestBody} onSubmit={handleSubmit}>
                            {({ }) => (

                                <Form>

                                    <label className="form-label fw-bold"><h4>Interface</h4></label>
                                    <Row className="d-flex justify-content-between">

                                        <Col>
                                            <div className="mb-3">
                                                <label htmlFor="adminStatus" className="form-label fw-bold">Admin Status:</label>
                                                <div className="form-check form-switch">
                                                    <Field
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        id="adminStatus"
                                                        name="adminStatus"
                                                        checked={requestBody.adminStatus}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                adminStatus: e.target.checked
                                                            });
                                                        }}

                                                    />
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <label htmlFor="mtu" className="form-label">MTU:</label>
                                                <Field
                                                    type="text"
                                                    className="form-control"
                                                    id="mtu"
                                                    name="mtu"
                                                    placeholder="MTU"
                                                    value={requestBody.mtu}
                                                    onChange={(e) => {
                                                        setRequestBody({
                                                            ...requestBody,
                                                            mtu: e.target.value
                                                        });
                                                    }}
                                                />
                                            </div>
                                            <div className="mb-3">
                                                <label htmlFor="fecMode" className="form-label">FEC Mode:</label>
                                                <Field
                                                    as="select"
                                                    className="form-select"
                                                    id="fecMode"
                                                    name="fec"
                                                    value={requestBody.fec}
                                                    onChange={(e) => {
                                                        setRequestBody({
                                                            ...requestBody,
                                                            fec: e.target.value
                                                        });
                                                    }}
                                                >
                                                    {FecMode.map((option) => (
                                                        <option key={option.value} value={option.value}>
                                                            {option.label}
                                                        </option>
                                                    ))}
                                                </Field>
                                            </div>
                                            <div className="mb-3">
                                                <label htmlFor="interfaceType" className="form-label">Interface Type:</label>
                                                <Field
                                                    as="select"
                                                    className="form-select"
                                                    id="interfaceType-type"
                                                    name="interfaceType"
                                                    value={requestBody.interfaceType}
                                                    onChange={(e) => {
                                                        setRequestBody({
                                                            ...requestBody,
                                                            interfaceType: e.target.value
                                                        });
                                                    }}
                                                >
                                                    {interfaceTypeOptions.map((option) => (
                                                        <option key={option.value} value={option.value}>
                                                            {option.label}
                                                        </option>
                                                    ))}
                                                </Field>
                                            </div>
                                        </Col>
                                        <Col>

                                            <div className="mb-3">
                                                <label htmlFor="interfaceType" className="form-label fw-bold">Auto Negotiate :</label>
                                                <div class="form-check form-switch">
                                                    <Field type="checkbox"
                                                        className="form-check-input"
                                                        id="autonegotiate"
                                                        name="autoNegotiate"
                                                        checked={requestBody.autoNegotiate}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                autoNegotiate: e.target.checked
                                                            });
                                                        }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="mb-3">

                                                <label htmlFor="autonegotiatespeed" className="form-label">Speed:</label>
                                                <Field
                                                    as="select"
                                                    className="form-select"
                                                    id="speed"
                                                    name="autoNegotiateSpeed"
                                                    value={requestBody.autoNegotiateSpeed}
                                                    onChange={(e) => {
                                                        setRequestBody({
                                                            ...requestBody,
                                                            autoNegotiateSpeed: e.target.value
                                                        });
                                                        'loopback-type'
                                                    }}
                                                >
                                                    {speedOptions.map((option) => (
                                                        <option key={option.value} value={option.value}>
                                                            {option.label}
                                                        </option>
                                                    ))}
                                                </Field>
                                            </div>
                                            <div className="mb-3" >
                                                <label htmlFor="channalnumber" className="form-label">Port breakout:</label>
                                                <Field
                                                    as="select"
                                                    className="form-select"
                                                    id="portSpeed"
                                                    name="portbreakout"
                                                    value={`${requestBody.numchannel}X${requestBody.channelspeed}`}
                                                    onChange={(e) => {
                                                        const selectedValue = e.target.value;
                                                        const [numChannels, channelspeed] = selectedValue.split("X");
                                                        setRequestBody({
                                                            ...requestBody,
                                                            numchannel: numChannels,
                                                            channelspeed: channelspeed
                                                        });
                                                    }}
                                                >
                                                    {portSpeedOptions.map((option) => (
                                                        <option key={option.value} value={option.value}>
                                                            {option.label}
                                                        </option>
                                                    ))}
                                                </Field>

                                            </div>
                                        </Col>
                                    </Row>
                                    <hr />
                                    <label className="form-label fw-bold"><h4>Netif Parameters</h4></label>
                                    <Row className="d-flex justify-content-between">
                                        <Row className="d-flex align-items-center justify-content-between">
                                            <Col>
                                                <div className="mb-3">
                                                    <label htmlFor="berperiod" className="form-label">Ber period:</label>

                                                    <Field
                                                        type="number"
                                                        className="form-control"
                                                        placeholder="Ber period"
                                                        name="berPeriod"
                                                        value={requestBody.berPeriod}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                berPeriod: e.target.value
                                                            });
                                                        }}
                                                    />
                                                </div>
                                            </Col>
                                            <Col>
                                                <div className="mb-3" >
                                                    <label htmlFor="chlfrequency" className="form-label">Chl Frequency:</label>
                                                    <Field
                                                        type="number"
                                                        className="form-control"
                                                        placeholder="Chl Frequency"
                                                        name="chlFrequency"
                                                        value={requestBody?.chlFrequency}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                chlFrequency: e.target.value
                                                            });
                                                        }}
                                                    />
                                                </div>
                                            </Col>
                                            <Col>
                                                <div className="mb-3">
                                                    <label htmlFor="netifyloopbacktype" className="form-label">Netify Loopback Type:</label>
                                                    <Field
                                                        name="netifyLoopbackType"
                                                        as="select"
                                                        className="form-select"
                                                        id="netifyloopbacktype"
                                                        value={requestBody.netifyLoopbackType}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                netifyLoopbackType: e.target.value
                                                            });
                                                        }}>
                                                        {NeftyLoopBackType.map((option) => (
                                                            <option key={option.value} value={option.value}>
                                                                {option.label}
                                                            </option>
                                                        ))}

                                                    </Field>
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row className="d-flex align-items-center justify-content-between">
                                            <Col>
                                                <div className="mb-3">
                                                    <label htmlFor="modulationformat" className="form-label">Moudulation Format:</label>
                                                    <Field
                                                        as="select"
                                                        className="form-select"
                                                        id="modulationformat"
                                                        name="modulationFormat"
                                                        value={requestBody.modulationFormat}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                modulationFormat: e.target.value
                                                            });
                                                        }}
                                                    >
                                                        {ModulationFormat.map((option) => (
                                                            <option key={option.value} value={option.value}>
                                                                {option.label}
                                                            </option>
                                                        ))}

                                                    </Field>
                                                </div>
                                            </Col>
                                            <Col>
                                                <div className="mb-3">
                                                    <label htmlFor="outputpower" className="form-label">Output Power:</label>
                                                    <Field
                                                        type="number"
                                                        placeholder="Output Power"
                                                        className="form-control"
                                                        name="outputPower"
                                                        value={requestBody.outputPower}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                outputPower: e.target.value
                                                            });
                                                        }}
                                                    />
                                                </div>
                                            </Col>
                                            <Col>
                                                <div className="mb-3">
                                                    <label htmlFor="prbstype" className="form-label">PRBS Type:</label>
                                                    <Field
                                                        as="select"
                                                        className="form-select"
                                                        id="prbsType"
                                                        name="prbsType"
                                                        value={requestBody.prbsType}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                prbsType: e.target.value
                                                            });
                                                        }}
                                                    >
                                                        {PrbsType.map((option) => (
                                                            <option key={option.value} value={option.value}>
                                                                {option.label}
                                                            </option>
                                                        ))}

                                                    </Field>
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col>
                                                <div className="mb-3">
                                                    <label htmlFor="pulseshaping" className="form-label">Pulse Shaping:</label>
                                                    <div className="form-check form-switch">
                                                        <Field
                                                            type="checkbox"
                                                            className="form-check-input"
                                                            id="pulseShaping"
                                                            // value={requestBody.pulseShaping}
                                                            onChange={(e) => {
                                                                setRequestBody({
                                                                    ...requestBody,
                                                                    pulseShaping: e.target.checked
                                                                });
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col>
                                                <div className="mb-3">
                                                    <label htmlFor="txdisable" className="form-label">TX Disable:</label>
                                                    <div className="form-check form-switch">
                                                        <Field
                                                            type="checkbox"
                                                            className="form-check-input"
                                                            name="txDisable"
                                                            value={requestBody.txDisable}
                                                            onChange={(e) => {
                                                                setRequestBody({
                                                                    ...requestBody,
                                                                    txDisable: e.target.value
                                                                });
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col>
                                                <div className="mb-3">
                                                    <label htmlFor="txlaserfrequency" className="form-label">Tx Laser Frequency:</label>
                                                    <Field
                                                        type="number"
                                                        className="form-control"
                                                        placeholder="Tx Laser Frequency"
                                                        name="txLaserFrequency"
                                                        value={requestBody.txLaserFrequency}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                txLaserFrequency: e.target.value
                                                            });
                                                        }}
                                                    />
                                                </div>
                                            </Col>
                                        </Row>
                                    </Row>
                                    <hr />
                                    <label className="form-label fw-bold"><h4>Hostif Parameters</h4></label>
                                    <Row className="d-flex justify-content-between">
                                        <Row className="d-flex align-items-center justify-content-between">
                                            <Col>
                                                <div className="mb-3" >
                                                    <label htmlFor="signalratio" className="form-label">Signal Rate:</label>
                                                    <Field
                                                        as="select"
                                                        className="form-select"
                                                        id="signalRate"
                                                        name="signalRate"
                                                        value={requestBody.signalRate}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                signalRate: e.target.value
                                                            });
                                                        }}>
                                                        {HostSignalRate.map((option) => (
                                                            <option key={option.value} value={option.value}>
                                                                {option.label}
                                                            </option>
                                                        ))}

                                                    </Field>
                                                </div>
                                            </Col>
                                            <Col>
                                                <div className="mb-3" >
                                                    <label htmlFor="fectype" className="form-label">FEC Type:</label>
                                                    <Field
                                                        as="select"
                                                        className="form-select"
                                                        name="fecType"
                                                        value={requestBody.fecType}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                fecType: e.target.value
                                                            });
                                                        }}>
                                                        {FecType.map((option) => (
                                                            <option key={option.value} value={option.value}>
                                                                {option.label}
                                                            </option>
                                                        ))}

                                                    </Field>
                                                </div>
                                            </Col>
                                            <Col>
                                                <div className="mb-3" >
                                                    <label htmlFor="loopback" className="form-label">Loopback:</label>
                                                    <Field
                                                        as="select"
                                                        className="form-select"
                                                        name="loopback"
                                                        value={requestBody.loopback}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                'loopback-type': e.target.value
                                                            });
                                                        }}>
                                                        {NeftyLoopBackType.map((option) => (
                                                            <option key={option.value} value={option.value}>
                                                                {option.label}
                                                            </option>
                                                        ))}
                                                    </Field>
                                                </div>
                                            </Col>
                                        </Row>
                                    </Row>

                                </Form>
                            )}

                        </Formik>


                    </Modal.Body>
                </Modal.Body>
                <Modal.Footer>
                    <button type="button" class="btn btn-light" onClick={closeModal}>Cancel</button>
                    <button type="button" class="btn btn-success" onClick={handleSubmit}>Save</button>
                </Modal.Footer>
            </Modal>
        </>
    )

}

export default GoldstoneinterfaceCofig;
