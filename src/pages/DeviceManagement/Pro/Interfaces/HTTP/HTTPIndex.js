import React, { useRef, useState } from 'react';
import { Container, Nav, Tab, Button } from 'react-bootstrap';
import { Spinner, UncontrolledTooltip } from 'reactstrap';
import HTTPConfig from './HTTPConfig';
import HTTPStats from './HTTPStats';
import Loader from '../../../../../Components/Common/Loader';

function HTTPIndex({ isActive }) {
    const [activeTab, setActiveTab] = useState('config'); 
    const configRef = useRef(null);
    const statsRef = useRef(null);
    const [isSaving, setIsSaving] = useState(false);
    const [isClearingStats, setIsClearingStats] = useState(false);

    const handleRefresh = () => {
        if (activeTab === 'config' && configRef.current) {
            configRef.current.fetchHttpConfig();
        } else if (activeTab === 'stats' && statsRef.current) {
            statsRef.current.fetchHttpStats(true);
        }
    };

    const handleSave = async () => {
        if (configRef.current) {
            setIsSaving(true);
            await configRef.current.handleSave();
            setIsSaving(false);
        }
    };

    const handleClearStats = async () => {
        if (statsRef.current) {
            setIsClearingStats(true);
            await statsRef.current.clearSelectedStats();
            setIsClearingStats(false);
        }
    };

    return (
        <Container fluid>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <Nav variant="tabs">
                    <Nav.Item>
                        <Nav.Link 
                            active={activeTab === 'config'} 
                            onClick={() => setActiveTab('config')}
                        >
                            Configuration
                        </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link 
                            active={activeTab === 'stats'} 
                            onClick={() => setActiveTab('stats')}
                        >
                            Statistics
                        </Nav.Link>
                    </Nav.Item>
                </Nav>
                <div>
                    <Button 
                        variant="primary" 
                        onClick={handleRefresh}
                        id="refreshBtn"
                        className="me-2"
                    >
                        <i className="ri-refresh-line" />
                    </Button>
                    <UncontrolledTooltip target="refreshBtn">
                        Refresh {activeTab === 'config' ? 'Configuration' : 'Statistics'}
                    </UncontrolledTooltip>

                    {activeTab === 'config'  && (
                        <>
                            <Button 
                                variant="primary"
                                onClick={handleSave}
                                disabled={isSaving}
                                id="saveBtn"
                                className="me-2"
                            >
                                {isSaving ? (
                                   <Spinner size="sm" />
                                ) : (
                                    <i className="ri-save-line" />
                                )}
                            </Button>
                            <UncontrolledTooltip target="saveBtn">
                                Save Changes
                            </UncontrolledTooltip>
                        </>
                    )}

                    {activeTab === 'stats' && (
                        <>
                            <Button 
                                variant="danger"
                                onClick={handleClearStats}
                                disabled={isClearingStats}
                                id="clearStatsBtn"
                                className="me-2"
                            >
                                {isClearingStats ? (
                                    <Spinner size="sm" />
                                ) : (
                                    <i className="ri-delete-bin-line" />
                                )}
                            </Button>
                            <UncontrolledTooltip target="clearStatsBtn">
                                Clear Selected Stats
                            </UncontrolledTooltip>

                            {/* <Button 
                                variant="secondary"
                                onClick={() => statsRef.current.handleClearSelection()}
                                id="clearSelectionBtn"
                            >
                                <i className="ri-close-line" />
                            </Button>
                            <UncontrolledTooltip target="clearSelectionBtn">
                                Clear Selection
                            </UncontrolledTooltip> */}
                        </>
                    )}
                </div>
            </div>

            <Tab.Content>
                <Tab.Pane active={activeTab === 'config'}>
                    <HTTPConfig ref={configRef} />
                </Tab.Pane>
                <Tab.Pane active={activeTab === 'stats'}>
                    <HTTPStats ref={statsRef} isActive={isActive} />
                </Tab.Pane>
            </Tab.Content>
        </Container>
    );
}

export default HTTPIndex;
