import React, { useState } from 'react';
import { Button, Card, CardBody, Col, Container, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap";
import classnames from "classnames";
import PacketBrokerIndex from './graph';
const FlowTabs = () => {
    const [activeTab, setActiveTab] = useState("1");
    const [tabs, setTabs] = useState([{ id: "1", name: "Home" }]);

    const toggle = (tabId) => {
        if (activeTab !== tabId) {
            setActiveTab(tabId);
        }
    };

    const addTab = () => {
        const newId = (tabs.length + 1).toString();
        const newTab = { id: newId, name: `Tab ${newId}` };
        setTabs([...tabs, newTab]);
        setActiveTab(newId);
    };

    const removeTab = (tabId) => {
        const newTabs = tabs.filter(tab => tab.id !== tabId);
        setTabs(newTabs);

        if (activeTab === tabId && newTabs.length > 0) {
            setActiveTab(newTabs[0].id);
        } else if (newTabs.length === 0) {
            setActiveTab(null);
        }
    };

    return (

        <div >
                <Nav tabs className="nav-tabs mb-3">
                    <NavItem>
                        <NavLink style={{ cursor: "pointer" }} onClick={addTab}>
                            +
                        </NavLink>
                    </NavItem>
                    {tabs.map((tab) => (
                        <NavItem key={tab.id} className="d-flex align-items-center">
                            <NavLink
                                style={{ cursor: "pointer" }}
                                className={classnames({ active: activeTab === tab.id })}
                                onClick={() => { toggle(tab.id); }}
                            >
                                {tab.name}
                                <Button
                                    close
                                    aria-label="Cancel"
                                    onClick={() => removeTab(tab.id)}
                                />
                            </NavLink>

                        </NavItem>
                    ))}
                </Nav>

                <TabContent activeTab={activeTab} className="text-muted">
                    {tabs.map((tab) => (
                        <TabPane tabId={tab.id} key={tab.id}>
                          <PacketBrokerIndex/>
                        </TabPane>
                    ))}
                </TabContent>
        </div>
    );
};

export default FlowTabs;
