import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { useParams } from "react-router-dom";





const DynamicGraph = () => {
    const deviceIdforform = useParams().id;
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [deviceId, setDeviceId] = useState('');
    const [customGraphList, setCustomGraphList] = useState([]);
    const [deletedFieldList, setDeletedFieldList] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            deviceId,
            customGraphList,
            deletedFieldList,
        };

        fetch('http://localhost:8081/device/custom/graph', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        })
            .then((response) => response.json())
            .then((data) => {
                // Handle the API response data
                console.log(data);
            })
            .catch((error) => {
                // Handle any errors
                console.error(error);
            });
    };

    return (
        <div>
            <Button variant="primary" onClick={() => setModalIsOpen(true)}>
                Configure field
            </Button>

            <Modal show={modalIsOpen} onHide={() => setModalIsOpen(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Configure field:</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <form onSubmit={handleSubmit}>
                        <div className='row'>
                            <div className='col-5'>
                                <div className='row'>
                                    <div className='col-12 mt-3'>
                                        <label className='form-label fw-bold'>
                                            Device ID:
                                        </label>
                                    </div>
                                    <div className='col-12 mt-3'>
                                        <label className='form-label fw-bold'>
                                            Name:
                                        </label>
                                    </div>
                                    <div className='col-12 mt-3'>
                                        <label className='form-label fw-bold'>
                                            OID:
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className='col-7'>
                                <div className='row'>
                                    <div className='col-12 '>
                                        <input
                                            className="form-control"
                                            readOnly
                                            type="text"
                                            value={deviceIdforform}
                                            onChange={(e) => setDeviceId(e.target.value)}
                                        />
                                    </div>
                                    <div className='col-12 mt-3 '>
                                        <input
                                            className="form-control"
                                            type="text"
                                            value={customGraphList}
                                            onChange={(e) => setCustomGraphList(e.target.value.split(','))}
                                        />
                                    </div>
                                    <div className='col-12 mt-3'>


                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='row mt-3'>
                            <Button variant="primary" type="submit">
                                Submit
                            </Button>
                        </div>

                    </form>
                </Modal.Body>
            </Modal>
        </div>
    );
};



export default DynamicGraph;

