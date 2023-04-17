import React, { useRef, useEffect, useCallback, useState } from 'react';
import "../DeviceManagement/App.css";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Tabs, Tab } from 'react-bootstrap';
import FilterPopup from '../DeviceManagement/Filter-Popup';
import MapRulesconfig from './MapRulesconfig';

export function Modals({ showModal, setShowModal, configuringMap, configuringRule }) {
    console.log(showModal);
    const modalRef = useRef();

    const closeModal = e => {
        // if (modalRef.current === e.target) {
        setShowModal(false);
        // }
    };

    const keyPress = useCallback(
        e => {
            if (e.key === 'Escape' && showModal) {
                setShowModal(false);
                console.log('I pressed');
            }
        },
        [setShowModal, showModal]
    );

    useEffect(
        () => {
            document.addEventListener('keydown', keyPress);
            return () => document.removeEventListener('keydown', keyPress);
        },
        [keyPress]
    );
    const [key, setKey] = useState('general');

    return (
        <>
            {showModal ? (
                <Modal show={showModal} onHide={closeModal}>
                    <Modal.Header closeButton>
                        <Modal.Title>Dynamic Filter</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <MapRulesconfig/>
                        <Tabs
                            id="controlled-tab-example"
                            activeKey={key}
                            onSelect={(k) => {
                                setKey(k);
                            }
                            }
                            className="mb-3"
                        >
                            <Tab eventKey="general" title="General">
                                <FilterPopup sectionName={'general'} configuringMap={(e) => configuringMap(e)} />
                            </Tab>
                            <Tab eventKey="filterCriteria" title="Filter Criteria">
                                <FilterPopup sectionName={'filterCriteria'}configuringRule={(e) => configuringRule(e)} />
                            </Tab>
                            <Tab eventKey="vlan" title="VLAN" disabled>
                                {/* <Sonnet /> */}
                            </Tab>
                        </Tabs>
                    </Modal.Body>
                    {/* <Modal.Footer>
                        <Button variant="secondary" onClick={closeModal}>
                            Close
                        </Button>
                        <Button variant="primary" onClick={closeModal}>
                            Save Changes
                        </Button>
                    </Modal.Footer> */}
                </Modal>
            ) : null}
        </>
    );
}
