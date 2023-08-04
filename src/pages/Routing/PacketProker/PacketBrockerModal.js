import React, { useState } from 'react';
import { Modal, Tabs, Tab } from 'react-bootstrap';
import GeneralTab from './modelGentalTab';
import FilterCriteriaTab from './modelFilterCriteriaTab';
import HorizontalBarChart from './rulesStatisticsView';

const DynamicFilterModal = (props) => {

    

    const [key, setKey] = useState('general');

    return (
        <Modal
            show={props.showModal}
            onHide={props.closeModal}
            fullscreen="true"
            size="xl"
            className="packetproker-modal"
        >
            <Modal.Header closeButton>
                <Modal.Title>Dynamic Filter</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Tabs
                    id="controlled-tab-example"
                    activeKey={key}
                    onSelect={(k) => {
                        setKey(k);
                    }}
                    className="mb-3"
                >
                    <Tab eventKey="general" title="General">
                        <GeneralTab onCloseModal={props.closeModal} EditMapData={props.MapData} />
                    </Tab>
                    {/* Conditionally render the "Filter Criteria" tab based on showFilterCriteria */}
                    {props.showFilterCriteria && (
                        <Tab eventKey="filterCriteria" title="Filter Criteria">
                            <FilterCriteriaTab sectionName="filterCriteria" EditMapData={props.MapData} />
                        </Tab>

                    )}
                    <Tab eventKey="Statistics" title="Statistics">
                        <HorizontalBarChart MapId = {props?.MapData?.mapId}/>
                    </Tab>
                </Tabs>
            </Modal.Body>
        </Modal>
    );
};

export default DynamicFilterModal;
