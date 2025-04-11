import React, { useState, useRef, useMemo } from "react";
import { Col, Button, UncontrolledTooltip, Input } from "reactstrap";
import ACLConfiguration from "./ACLConfiguration";
import ACLStats from "./ACLStats";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";

const PacketBroker = () => {
  const { id: deviceId } = useParams();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("config");
  const [isReloading, setIsReloading] = useState(false);
  const [hasConfigChanges, setHasConfigChanges] = useState(false);
  const [hasStatsSelected, setHasStatsSelected] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState('Group 1');

  const configRef = useRef();
  const statsRef = useRef();

  const DEFAULT_CONFIG_DATA = useMemo(
    () => Array.from({ length: 64 }, (_, i) => `Group ${i + 1}`),
    []
  );

  const handleSelectACL = (label) => {
    const groupId = label.toLowerCase().replace(" ", "_"); // e.g., Group 1 → group_1
    setSelectedGroup(label);
  };

  const getTabButtonStyles = (tabName) => ({
    height: "28px",
    padding: "0 10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    borderRadius: "4px",
    background: activeTab === tabName ? "#f0f7ff" : "transparent",
    border: `1px solid ${activeTab === tabName ? "#0d6efd" : "#e0e0e0"}`,
    color: activeTab === tabName ? "#0d6efd" : "#666",
    fontSize: "13px",
    fontWeight: activeTab === tabName ? "500" : "400",
  });

  return (
    <React.Fragment>
      <Col style={{ marginTop: "10px" }} xl={12}>
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "4px",
            padding: "4px 8px",
            background: "#fff",
            borderRadius: "6px",
            height: "40px",
          }}
        >
          {/* ACL Group Selector */}
          <div>
            <Input
              type="select"
              value={selectedGroup || ""}
              disabled={isReloading}
              onChange={(e) => handleSelectACL(e.target.value)}
            >
              <option value="" disabled hidden>
                Select an ACL
              </option>
              {DEFAULT_CONFIG_DATA.map((label) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </Input>
          </div>
          {/* Tab Buttons */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: "4px",
              padding: "4px 8px",
              background: "#fff",
              borderRadius: "6px",
              height: "40px",
            }}
          >
            {/* Config Button */}
            <Button
              id="configTab"
              onClick={() => setActiveTab("config")}
              style={getTabButtonStyles("config")}
            >
              <i
                className="ri-settings-3-line"
                style={{ fontSize: "14px" }}
              ></i>
              <span>Config</span>
            </Button>
            <UncontrolledTooltip placement="bottom" target="configTab">
              ACL Configuration
            </UncontrolledTooltip>

            {/* Stats Button */}
            <Button
              id="statsTab"
              onClick={() => setActiveTab("stats")}
              style={getTabButtonStyles("stats")}
            >
              <i className="ri-bar-chart-line" style={{ fontSize: "14px" }}></i>
              <span>Stats</span>
            </Button>
            <UncontrolledTooltip placement="bottom" target="statsTab">
              ACL Statistics
            </UncontrolledTooltip>
          </div>
        </div>

        {/* Tab Content */}
        {selectedGroup !== null ? (
          <div style={{ marginTop: "12px" }}>
            {activeTab === "config" && (
              <ACLConfiguration
                ref={configRef}
                groupId={selectedGroup}
                isReloading={isReloading}
                onConfigChange={(hasChanges) => setHasConfigChanges(hasChanges)}
              />
            )}
            {activeTab === "stats" && (
              <ACLStats
                ref={statsRef}
                groupId={selectedGroup}
                isReloading={isReloading}
                onSelectionChange={(hasSelected) =>
                  setHasStatsSelected(hasSelected)
                }
              />
            )}
          </div>
        ) : (
          <div className="text-center mt-5 p-5">
            <h4 className="text-muted">Select an ACL to view configuration</h4>
          </div>
        )}
      </Col>
    </React.Fragment>
  );
};

export default PacketBroker;
