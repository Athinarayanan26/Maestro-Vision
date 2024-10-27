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
    Spinner
} from "reactstrap";

import classnames from "classnames";
import IngressGroupConfig from "./IngressGroupConfig";
import IngressGroupStats from "./IngressGroupStats";
import IngressGroupStatus from "./IngressGroupStatus";

const IngressGroupIndex = () => {
    const [activeTab, setActiveTab] = useState("config");
    const [searchTerm, setSearchTerm] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [isClearing, setIsClearing] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [selectedInterfaces, setSelectedInterfaces] = useState([]);
    const statsRef = useRef();
    const configRef = useRef();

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

    return (
        <React.Fragment>
            <div className="d-flex justify-content-between align-items-start">
                <div className="d-flex align-items-center">
                    <Nav tabs className="me-2">
                        <NavItem>
                            <Button
                                color={activeTab === "config" ? "primary" : "secondary"}
                                className="me-2"
                                onClick={() => toggleTab("config")}
                            >
                                Configuration
                            </Button>
                        </NavItem>
                        <NavItem>
                            <Button
                                color={activeTab === "stats" ? "primary" : "secondary"}
                                className="me-2"
                                onClick={() => toggleTab("stats")}
                            >
                                Statistics
                            </Button>
                        </NavItem>
                        <NavItem>
                            <Button
                                color={activeTab === "status" ? "primary" : "secondary"}
                                className="me-2"
                                onClick={() => toggleTab("status")}
                            >
                                Status
                            </Button>
                        </NavItem>
                    </Nav>

                    {activeTab === "stats" ? (
                        <>
                            <Button
                                color="primary"
                                className="me-2"
                                disabled={isRefreshing || isClearing}
                                onClick={() => statsRef.current && statsRef.current.fetchStats()}
                            >
                                {isRefreshing ? <Spinner size="sm" /> : "Refresh"}
                            </Button>
                            <Button
                                color="danger"
                                disabled={isRefreshing || isClearing || selectedInterfaces.length === 0}
                                onClick={handleClearStats}
                            >
                                {isClearing ? <Spinner size="sm" /> : "Clear"}
                            </Button>
                        </>
                    ) : activeTab === "config" ? (
                        <Button
                            color="primary"
                            disabled={isSaving}
                            onClick={handleSave}
                        >
                            {isSaving ? <Spinner size="sm" /> : "Save"}
                        </Button>
                    ) : null}
                </div>
            </div>

            <TabContent activeTab={activeTab}>
                <TabPane tabId="config">
                    <IngressGroupConfig ref={configRef} />
                </TabPane>
                <TabPane tabId="stats">
                    <IngressGroupStats 
                        ref={statsRef} 
                        onSelectionChange={setSelectedInterfaces}
                    />
                </TabPane>
                <TabPane tabId="status">
                    <IngressGroupStatus />
                </TabPane>
            </TabContent>
        </React.Fragment>
    );
};

export default IngressGroupIndex;
