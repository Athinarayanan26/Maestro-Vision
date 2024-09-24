import React from 'react';
import { Card, CardBody, Row } from 'reactstrap';
import { useAdvancedPacketBroker } from '../Context/Context';
import '../styles/reactflow.css';
import MapRuleStatics from './MapStatics';
const DashboardOverview = () => {
    const { EditMap } = useAdvancedPacketBroker();

    return (
        <React.Fragment>
            <Card >
                <CardBody className='p-1'>
                    <div style={{ height: '100vh' }}>

                        <Row>
                            <MapRuleStatics />
                        </Row>
                    </div>
                </CardBody>
            </Card>
        </React.Fragment>
    );
};

export default DashboardOverview;