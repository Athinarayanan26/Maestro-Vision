import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    Row,
    Col,
    Input,
    Button,
    Nav,
    NavItem,
    NavLink,
    TabContent,
    TabPane,
    Spinner,
    UncontrolledTooltip
} from "reactstrap";

import classnames from "classnames";
import IngressGroupConfig from "./IngressGroupConfig";
import IngressGroupStats from "./IngressGroupStats";
import IngressGroupStatus from "./IngressGroupStatus";

const IngressGroupIndex = () => {
    document.title = "MV-NMS | Ingress Group";
    const [activeTab, setActiveTab] = useState("stats");
    const [searchTerm, setSearchTerm] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [isClearing, setIsClearing] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [selectedInterfaces, setSelectedInterfaces] = useState([]);
    const statsRef = useRef();
    const configRef = useRef();
    const statusRef = useRef();

    const toggleTab = (tab) => {
        setActiveTab(tab);
    };

    const handleClearStats = () => {
        if (statsRef.current && typeof statsRef.current.clearStats === 'function') {
            setIsClearing(true);
            statsRef.current.clearStats().finally(() => {
                setIsClearing(false);
            });
        }
    };

    const handleSave = async () => {
        if (configRef.current && typeof configRef.current.handleSave === 'function') {
            setIsSaving(true);
            await configRef.current.handleSave();
            setIsSaving(false);
        }
    };

    const handleRefresh = () => {
        setIsRefreshing(true);
        try {
            if (activeTab === 'status' && statusRef.current) {
                statusRef.current.fetchStatus();
            } else if (activeTab === 'stats' && statsRef.current) {
                statsRef.current.fetchStats(); // Assuming there's a fetchStats method
            } else if (activeTab === 'config' && configRef.current) {
                configRef.current.fetchIngressGroupConfig(); // Assuming there's a fetchConfig method
            }
        } finally {
            setIsRefreshing(false);
        }
    };

    return (
        <React.Fragment>
            <Col style={{ marginTop: "10px" }} xl={12}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '4px',
                    padding: '4px 8px',
                    background: '#fff',
                    borderRadius: '6px',
                    height: '40px'
                }}>
                 

                    {/* Stats Button */}
                    <Button
                        id="statsTab"
                        onClick={() => toggleTab('stats')}
                        style={{
                            height: '28px',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            borderRadius: '4px',
                            background: activeTab === 'stats' ? '#f0f7ff' : 'transparent',
                            border: `1px solid ${activeTab === 'stats' ? '#0d6efd' : '#e0e0e0'}`,
                            color: activeTab === 'stats' ? '#0d6efd' : '#666',
                            fontSize: '13px',
                            fontWeight: activeTab === 'stats' ? '500' : '400'
                        }}
                    >
                        <i className="ri-bar-chart-line" style={{ fontSize: '14px' }}></i>
                        <span>Stats</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="statsTab">
                        Stats
                    </UncontrolledTooltip>

                     {/* Status Button */}
            <Button
                id="statusTab"
                onClick={() => toggleTab('status')}
                style={{
                    height: '28px',
                    padding: '0 10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    borderRadius: '4px',
                    background: activeTab === 'status' ? '#f0f7ff' : 'transparent',
                    border: `1px solid ${activeTab === 'status' ? '#0d6efd' : '#e0e0e0'}`,
                    color: activeTab === 'status' ? '#0d6efd' : '#666',
                    fontSize: '13px',
                    fontWeight: activeTab === 'status' ? '500' : '400'
                }}
            >
                <i className="ri-information-line" style={{ fontSize: '14px' }}></i>
                <span>Status</span>
            </Button>
            <UncontrolledTooltip placement="bottom" target="statusTab">
                Status
            </UncontrolledTooltip>

               {/* Config Button */}
               <Button
                        id="configTab"
                        onClick={() => toggleTab('config')}
                        style={{
                            height: '28px',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            borderRadius: '4px',
                            background: activeTab === 'config' ? '#f0f7ff' : 'transparent',
                            border: `1px solid ${activeTab === 'config' ? '#0d6efd' : '#e0e0e0'}`,
                            color: activeTab === 'config' ? '#0d6efd' : '#666',
                            fontSize: '13px',
                            fontWeight: activeTab === 'config' ? '500' : '400'
                        }}
                    >
                        <i className="ri-settings-3-line" style={{ fontSize: '14px' }}></i>
                        <span>Config</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="configTab">
                        Config
                    </UncontrolledTooltip>


                    {/* Divider */}
                    <div style={{
                        width: '1px',
                        height: '20px',
                        background: '#e0e0e0',
                        margin: '0 4px'
                    }}></div>

                    {/* Refresh Button */}
                    <Button
                        id="refreshButton"
                        onClick={handleRefresh}
                        disabled={isRefreshing || isClearing}
                        style={{
                            width: '28px',
                            height: '28px',
                            padding: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '4px',
                            background: '#e6f3ff',
                            border: '1px solid #0d6efd',
                            color: '#0d6efd'
                        }}
                    >
                        {isRefreshing ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="refreshButton">
                        Refresh Stats
                    </UncontrolledTooltip>

                   {/* Conditional Buttons */}
            {activeTab === 'config' && (
                <Button
                    id="saveButton" 
                    onClick={handleSave}
                    disabled={isSaving}
                    style={{
                        width: '28px',
                        height: '28px',
                        padding: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '4px',
                        background: '#e6fff0',
                        border: '1px solid #10b981',
                        color: '#10b981'
                    }}
                >
                    {isSaving ? (
                        <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                    ) : (
                        <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                    )}
                </Button>
            )}
            {activeTab === 'stats' && (
                <Button
                    id="clearStatsBtn"
                    onClick={handleClearStats}
                    disabled={isClearing || selectedInterfaces.length === 0}
                    style={{
                        width: '28px',
                        height: '28px',
                        padding: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '4px',
                        background: '#fff7e6',
                        border: '1px solid #f59e0b',
                        color: '#f59e0b',
                        opacity: isClearing ? 0.6 : 1
                    }}
                >
                    {isClearing ? (
                        <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                    ) : (
                        <i className="ri-eraser-line" style={{ fontSize: '14px' }}></i>
                    )}
                </Button>
            )}
                </div>

                {/* Content Components */}
                <div style={{ marginTop: '12px' }}>
                    <TabContent activeTab={activeTab}>
                    <TabPane tabId="stats">
                            <IngressGroupStats
                                ref={statsRef}
                                onSelectionChange={setSelectedInterfaces}
                            />
                        </TabPane>
                        <TabPane tabId="status">
                            <IngressGroupStatus
                             ref={statusRef}
                            />
                        </TabPane>
                        <TabPane tabId="config">
                            <IngressGroupConfig ref={configRef} />
                        </TabPane>
               
                    </TabContent>
                </div>
            </Col>
        </React.Fragment>
    );
};

export default IngressGroupIndex;
