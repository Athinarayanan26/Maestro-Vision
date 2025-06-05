import React, { useState } from "react";
import {
  Card,
  CardBody,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
} from "reactstrap";
import { useAdvancedPacketBroker } from "../Context/Context";
import "../styles/reactflow.css";
import MapRuleStatics from "./MapStatics";
import MapInterfaceInNOut from "../ConfigPane/MapConfig/MapInterfaceInNOut";
import GroupStatics from "./GroupStatics";

const DashboardOverview = () => {
  const { EditMap, selectedDeviceOSVersion } = useAdvancedPacketBroker();
  const [activeTab, setActiveTab] = useState("1");

  const toggle = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  const getTabStyle = (isActive) => ({
    height: "28px",
    padding: "0 10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    borderRadius: "4px",
    background: isActive ? "#f0f7ff" : "transparent",
    border: `1px solid ${isActive ? "#0d6efd" : "#e0e0e0"}`,
    color: isActive ? "#0d6efd" : "#666",
    fontSize: "13px",
    fontWeight: isActive ? "500" : "400",
    cursor: "pointer",
  });

  const DashboardOverviewTabList = [
    {
      id: "1",
      icon: "ri-bar-chart-line",
      label: "Statistics",
      component:
        selectedDeviceOSVersion !== "OCTEONTX" ? (
          <MapRuleStatics />
        ) : (
          <GroupStatics />
        ),
    },
    {
      id: "2",
      icon: "ri-settings-3-line",
      label: "Map Packet In/Out",
      component: <MapInterfaceInNOut />,
    },
  ];

  return (
    <Card>
      <CardBody className="p-1">
        <div style={{ height: "100vh" }}>
          <Nav className="gap-2 align-items-center">
            {DashboardOverviewTabList.map(({ id, icon, label }) => (
              <NavItem key={id}>
                <NavLink
                  className={activeTab === id ? "active" : ""}
                  onClick={() => toggle(id)}
                  style={getTabStyle(activeTab === id)}
                >
                  <i className={icon} style={{ fontSize: "14px" }}></i>
                  <span>{label}</span>
                </NavLink>
              </NavItem>
            ))}
          </Nav>

          <TabContent activeTab={activeTab}>
            {DashboardOverviewTabList.map(({ id, component }) => (
              <TabPane key={id} tabId={id}>
                {activeTab === id && component}
              </TabPane>
            ))}
          </TabContent>
        </div>
      </CardBody>
    </Card>
  );
};

export default DashboardOverview;
