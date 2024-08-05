import React, { useState, useEffect } from 'react';
import { CardBody, Button, Row, Col } from 'reactstrap';
import SimpleBar from 'simplebar-react';
import MapConfig from './MapConfig/mapTab';
import MapInfo from './MapConfig/mapInfo';
import { useAdvancedPacketBroker } from '../Context/Context';
const ConfigPane = () => {
    const { EditMap , setEditMap , showMapConfig , setShowMapConfig} = useAdvancedPacketBroker();
    const handleEditClick = () => {
        setShowMapConfig(true);
    };

    const handleBackClick = () => {
        setShowMapConfig(false);
        setEditMap(null);
    };

    return (
        <div>
            <SimpleBar style={{ maxHeight: "100vh" }}>
                <CardBody className='p-0' style={{height:'100%'}}>
                    <Row>
                        <Col>
                            {showMapConfig || EditMap ? (
                                <MapConfig onCloseMapConfig={handleBackClick} />
                            ) : (
                                <MapInfo onEditClick={handleEditClick} />
                            )}
                        </Col>
                    </Row>
                </CardBody>
            </SimpleBar>
        </div>
    );
};

export default ConfigPane;