/**
@Description      : This file contain Ocnos config form 
**/
import { speedOptions, FecMode } from "./interfaceCommonConfigData";
import React, { useState, useEffect } from "react";
import { Form, Row, Col } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import { Formik, Field } from 'formik';


function Ocnosinterfaceconfig(props) {

    const [requestBody, setRequestBody] = useState({
        deviceId: '',
        name: ' ',
        adminStatus: false,
        mtu: '',
        fec: '',
        interfaceType: '',
        speed: '',
        description: '',
        ipV6Adress: '',
        ipAdress: ''
    });

    const handleSubmit = (event) => {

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
                    <Modal.Title>Ocnos Device Configuration</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Modal.Body>
                        <Formik initialValues={requestBody} onSubmit={handleSubmit}>
                            {({ }) => (
                                <Form>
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
                                        </Col>
                                        <Col>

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
                                        </Col>
                                        <Col>

                                            <div className="mb-3">
                                                <label htmlFor="speed" className="form-label">Speed:</label>
                                                <Field
                                                    as="select"
                                                    className="form-select"
                                                    id="speed"
                                                    name="speed"
                                                    onChange={(e) => {
                                                        const selectedSpeed = e.target.value;
                                                        setRequestBody((prevState) => ({
                                                            ...prevState,
                                                            speed: selectedSpeed,
                                                        }));
                                                    }}
                                                >
                                                    {speedOptions.map((option) => (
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
                                                <label htmlFor="fecMode" className="form-label">FEC:</label>
                                                <Field
                                                    as="select"
                                                    className="form-select"
                                                    id="fec"
                                                    name="fec"
                                                    placeholder="FEC (in capital)"

                                                    onChange={(e) => {
                                                        setRequestBody({
                                                            ...requestBody,
                                                            fec: e.target.value
                                                        });
                                                    }}>
                                                    {FecMode.map((option) => (
                                                        <option key={option.value} value={option.value}>
                                                            {option.label}
                                                        </option>
                                                    ))}
                                                </Field>
                                            </div>

                                        </Col>
                                        <Col>
                                            <div className="">
                                                <label htmlFor="ipAdress" className="form-label">IP Address:</label>
                                                <Field
                                                    type="text"
                                                    className="form-control"
                                                    id="ipAdress"
                                                    name="ipAdress"
                                                    placeholder="IP Adress"
                                                    value={requestBody.ipAdress}
                                                    onChange={(e) => {
                                                        setRequestBody({
                                                            ...requestBody,
                                                            ipAdress: e.target.value
                                                        });
                                                    }}
                                                />
                                            </div>

                                        </Col>
                                        <Col>
                                            <div className="">
                                                <label htmlFor="ipV6Adress" className="form-label">IPV6 Address:</label>
                                                <Field
                                                    type="text"
                                                    className="form-control"
                                                    id="ipV6Adress"
                                                    name="ipV6Adress"
                                                    placeholder="IPV6 Adress"
                                                    value={requestBody.ipV6Adress}
                                                    onChange={(e) => {
                                                        setRequestBody({
                                                            ...requestBody,
                                                            ipV6Adress: e.target.value
                                                        });
                                                    }}
                                                />
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col>
                                            <div className="mb-3 mt-1" >
                                                <label htmlFor="ospf" className="form-label fw-bold">OSPF:</label>
                                                <div className="form-check form-switch">
                                                    <Field
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        id="ospf"
                                                        name="ospf"
                                                        checked={requestBody.ospf}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                ospf: e.target.checked
                                                            });
                                                        }}

                                                    />
                                                </div>
                                            </div>
                                        </Col>
                                        <Col>
                                            <div className="mb-3 mt-1">
                                                <label htmlFor="isis" className="form-label fw-bold">ISIS:</label>
                                                <div className="form-check form-switch">
                                                    <Field
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        id="isis"
                                                        name="isis"
                                                        checked={requestBody.isis}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                isis: e.target.checked
                                                            });
                                                        }}

                                                    />
                                                </div>
                                            </div>
                                        </Col>
                                        <Col>
                                            <div className="mb-3 mt-1">
                                                <label htmlFor="ldp" className="form-label fw-bold">LDP:</label>
                                                <div className="form-check form-switch">
                                                    <Field
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        id="ldp"
                                                        name="ldp"
                                                        checked={requestBody.ldp}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                ldp: e.target.checked
                                                            });
                                                        }}

                                                    />
                                                </div>
                                            </div>
                                        </Col>
                                        {/* <div className="col-6 mt-4">
                                            <div className="form-check">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    id="ospf"
                                                    name="ospf"
                                                    checked={requestBody.ospf}
                                                    onChange={(e) => {
                                                        setRequestBody({
                                                            ...requestBody,
                                                            ospf: e.target.checked
                                                        });
                                                    }}
                                                />
                                                <label className="form-check-label fw-bold" htmlFor="OSPF">
                                                    OSPF
                                                </label>

                                            </div>
                                            <div >
                                                <div className="form-check">
                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        id="isis"
                                                        name="isis"
                                                        checked={requestBody.ospf}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                isis: e.target.checked
                                                            });
                                                        }}
                                                    />
                                                    <label className="form-check-label fw-bold" htmlFor="ISIS">
                                                        ISIS
                                                    </label>
                                                </div>
                                            </div>
                                            <div >
                                                <div className="form-check">
                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        id="ldp"
                                                        name="ldp"
                                                        checked={requestBody.ospf}
                                                        onChange={(e) => {
                                                            setRequestBody({
                                                                ...requestBody,
                                                                ldp: e.target.checked
                                                            });
                                                        }}
                                                    />
                                                    <label className="form-check-label fw-bold" htmlFor="LDP">
                                                        LDP
                                                    </label>
                                                </div>
                                            </div>
                                        </div> */}
                                        <div className="col-6" >
                                            <label htmlFor="description" className="form-label">Description:</label>
                                            <Field
                                                as="textarea"
                                                className="form-control custom-textarea"
                                                id="description"
                                                name="description"
                                                placeholder="Description"
                                                value={requestBody.description}
                                                onChange={(e) => {
                                                    setRequestBody({
                                                        ...requestBody,
                                                        description: e.target.value
                                                    });
                                                }}
                                            />

                                        </div >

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
    );

}

export default Ocnosinterfaceconfig;