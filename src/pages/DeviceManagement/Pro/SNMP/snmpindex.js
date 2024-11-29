import React, { useState, useCallback } from "react";
import { useSNMPContext } from "./snmpcontext";
import { SNMPContextProvider } from "./snmpcontext";
import SNMPConfiguration from "./snmpconfig";
import SNMPCommunity from "./snmpcommunity";
import SNMPTrap from "./snmptrap";
import SNMPUsers from "./snmpuser";
import SNMPInforms from "./snmpinforms";
import { TabContent, TabPane, Col, Button, UncontrolledTooltip, Spinner } from "reactstrap";
import { buttonStyles, layoutStyles, iconStyles, getActiveTabStyle } from "../CommonStyle";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';
const SNMPIndex = () => {
    const [activeTab, setActiveTab] = useState("1");
    const [loading, setLoading] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const { isAdmin } = useDeviceManagement();
    // References to child component methods
    const configRef = React.useRef();
    const informsRef = React.useRef();
    const communityRef = React.useRef();
    const usersRef = React.useRef();
    const trapRef = React.useRef();

    const toggle = (tab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
            setShowAddForm(false);
        }
    };

    const handleAdd = useCallback(() => {
        if (showAddForm) {
            // Handle cancel
            switch(activeTab) {
                case "2":
                    informsRef.current?.handleAddCancel();
                    break;
                case "3":
                    communityRef.current?.handleAddCancel();
                    break;
                case "4":
                    usersRef.current?.handleAddCancel();
                    break;
                case "5":
                    trapRef.current?.handleAddCancel();
                    break;
            }
        } else {
            // Handle add
            switch(activeTab) {
                case "2":
                    informsRef.current?.handleAddClick();
                    break;
                case "3":
                    communityRef.current?.handleAddClick();
                    break;
                case "4":
                    usersRef.current?.handleAddClick();
                    break;
                case "5":
                    trapRef.current?.handleAddClick();
                    break;
            }
        }
        setShowAddForm(!showAddForm);
    }, [activeTab, showAddForm]);

    const handleSave = useCallback(() => {
        switch(activeTab) {
            case "1":
                configRef.current?.handleSave();
                break;
            case "2":
                informsRef.current?.handleAddSave();
                break;
            case "3":
                communityRef.current?.handleAddCommunity();
                break;
            case "4":
                usersRef.current?.handleAddUser();
                break;
            case "5":
                trapRef.current?.handleAddTrap();
                break;
        }
    }, [activeTab]);

    const handleDelete = useCallback(() => {
        switch(activeTab) {
            case "2":
                informsRef.current?.handleDeleteAll();
                break;
            case "3":
                communityRef.current?.handleDeleteAll();
                break;
            case "4":
                usersRef.current?.handleDeleteAll();
                break;
            case "5":
                trapRef.current?.handleDeleteAll();
                break;
        }
    }, [activeTab]);

    const handleReload = useCallback(() => {
        setLoading(true);
        switch(activeTab) {
            case "1":
                configRef.current?.fetchData().finally(() => setLoading(false));
                break;
            case "2":
                informsRef.current?.fetchInforms().finally(() => setLoading(false));
                break;
            case "3":
                communityRef.current?.fetchCommunities().finally(() => setLoading(false));
                break;
            case "4":
                usersRef.current?.fetchUsers().finally(() => setLoading(false));
                break;
            case "5":
                trapRef.current?.fetchTraps().finally(() => setLoading(false));
                break;
        }
    }, [activeTab]);

    return (
        <SNMPContextProvider>
            <Col style={{marginTop:"10px"}} xl={12}>
                <div style={layoutStyles.toolbar}>
                    {/* Configuration Button */}
                    <Button
                        id="configTab"
                        onClick={() => toggle("1")}
                        style={getActiveTabStyle(activeTab === "1")}
                    >
                        <i className="ri-settings-3-line" style={iconStyles.base}></i>
                        <span>Configuration</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="configTab">
                        Configuration
                    </UncontrolledTooltip>

                    {/* Informs Button */}
                    <Button
                        id="informsTab"
                        onClick={() => toggle("2")}
                        style={getActiveTabStyle(activeTab === "2")}
                    >
                        <i className="ri-information-line" style={iconStyles.base}></i>
                        <span>Informs</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="informsTab">
                        Informs
                    </UncontrolledTooltip>

                    {/* Community Button */}
                    <Button
                        id="communityTab"
                        onClick={() => toggle("3")}
                        style={getActiveTabStyle(activeTab === "3")}
                    >
                        <i className="ri-group-line" style={iconStyles.base}></i>
                        <span>Community</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="communityTab">
                        Community
                    </UncontrolledTooltip>

                    {/* Users Button */}
                    <Button
                        id="usersTab"
                        onClick={() => toggle("4")}
                        style={getActiveTabStyle(activeTab === "4")}
                    >
                        <i className="ri-user-line" style={iconStyles.base}></i>
                        <span>Users</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="usersTab">
                        Users
                    </UncontrolledTooltip>

                    {/* Trap Button */}
                    <Button
                        id="trapTab"
                        onClick={() => toggle("5")}
                        style={getActiveTabStyle(activeTab === "5")}
                    >
                        <i className="ri-error-warning-line" style={iconStyles.base}></i>
                        <span>Trap</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="trapTab">
                        Trap
                    </UncontrolledTooltip>

                    {/* Divider */}
                    <div style={layoutStyles.divider}></div>

                    {/* Action Buttons */}
                    {activeTab !== "1" && isAdmin && (
                        <>
                            <Button
                                id="addNewBtn"
                                onClick={handleAdd}
                                disabled={loading}
                                style={{
                                    ...buttonStyles.iconButton,
                                    ...(showAddForm ? buttonStyles.resetButton : buttonStyles.saveButton)
                                }}
                            >
                                <i 
                                    className={!showAddForm ? "ri-add-circle-line" : "ri-close-circle-line"} 
                                    style={iconStyles.base}
                                ></i>
                            </Button>
                            <UncontrolledTooltip placement="bottom" target="addNewBtn">
                                {showAddForm ? 'Cancel' : 'Add New'}
                            </UncontrolledTooltip>
                        </>
                    )}

                    <Button
                        id="reloadBtn"
                        onClick={handleReload}
                        disabled={loading}
                        style={{
                            ...buttonStyles.iconButton,
                            ...buttonStyles.refreshButton
                        }}
                    >
                        {loading ? (
                            <Spinner size="sm" style={iconStyles.spinner} />
                        ) : (
                            <i className="ri-refresh-line" style={iconStyles.base}></i>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="reloadBtn">
                        Reload Data
                    </UncontrolledTooltip>
                </div>

                <div style={{ marginTop: '12px' }}>
                    <TabContent activeTab={activeTab}>
                        <TabPane tabId="1">
                            <SNMPConfiguration ref={configRef} />
                        </TabPane>
                        <TabPane tabId="2">
                            <SNMPInforms ref={informsRef} showAddForm={showAddForm} />
                        </TabPane>
                        <TabPane tabId="3">
                            <SNMPCommunity ref={communityRef} showAddForm={showAddForm} />
                        </TabPane>
                        <TabPane tabId="4">
                            <SNMPUsers
                                ref={usersRef}
                                showAddForm={showAddForm}
                                setShowAddForm={setShowAddForm}
                            />
                        </TabPane>
                        <TabPane tabId="5">
                            <SNMPTrap ref={trapRef} showAddForm={showAddForm} />
                        </TabPane>
                    </TabContent>
                </div>
            </Col>
        </SNMPContextProvider>
    );
};

export default SNMPIndex;