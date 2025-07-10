import React, { useState, useRef, useCallback, useEffect } from "react";
import { Col, Button, UncontrolledTooltip, Input, Spinner } from "reactstrap";
import ACLConfiguration from "./ACLConfiguration";
import ACLStats from "./ACLStats";
import { buttonStyles, iconStyles, interfaceIndexStyles } from "../CommonStyle";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { clearAclStatsData } from "../../../../store/actions";

const PacketBroker = () => {
  const { id: deviceId } = useParams();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("config");
  const [selectedGroup, setSelectedGroup] = useState("");

  const { pro_groupLoading, pro_aclClearStatsLoading } = useSelector(
    (state) => state?.AdvancedPP_reducer
  );

  const configRef = useRef();
  const statsRef = useRef();

  const DEFAULT_CONFIG_DATA = Array.from(
    { length: 64 },
    (_, i) => `Group ${i + 1}`
  );

  useEffect(() => {
    if (selectedGroup) {
      handleReload();
    }
  }, [selectedGroup, handleReload]);

  const handleSelectACL = (label) => {
    setSelectedGroup(() => label);
  };

  const handleReload = () => {
    if (activeTab === "config" && configRef.current?.reloadConfig) {
      configRef.current.reloadConfig(selectedGroup);
    } else if (activeTab === "stats" && statsRef.current?.reloadStats) {
      statsRef.current.reloadStats();
    }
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
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Input
              type="select"
              value={selectedGroup}
              disabled={pro_groupLoading}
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

          {/* Tab Buttons and Actions */}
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
            <Button
              id="configTab"
              disabled={activeTab === "config"}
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

            <Button
              id="statsTab"
              disabled={activeTab === "stats"}
              onClick={() => setActiveTab("stats")}
              style={getTabButtonStyles("stats")}
            >
              <i className="ri-bar-chart-line" style={{ fontSize: "14px" }}></i>
              <span>Stats</span>
            </Button>
            <UncontrolledTooltip placement="bottom" target="statsTab">
              ACL Statistics
            </UncontrolledTooltip>

            {/* Divider */}
            <div
              style={{
                width: "1px",
                height: "20px",
                background: "#e0e0e0",
                margin: "0 4px",
              }}
            ></div>

            <Button
              id="reloadBtn"
              style={{
                ...buttonStyles.iconButton,
                ...buttonStyles.refreshButton,
              }}
              disabled={pro_groupLoading}
              onClick={handleReload}
            >
              {pro_groupLoading ? (
                <Spinner size="sm" />
              ) : (
                <i className="ri-refresh-line" style={{ fontSize: "14px" }}></i>
              )}
            </Button>
            <UncontrolledTooltip placement="bottom" target="reloadBtn">
              Reload current ACL tab
            </UncontrolledTooltip>

            {activeTab === "stats" && (
              <>
                <Button
                  id="resetButton"
                  onClick={() => {
                    const payload = { deviceId, "/": 0 };
                    dispatch(clearAclStatsData(payload));
                  }}
                  disabled={pro_aclClearStatsLoading}
                  style={interfaceIndexStyles.resetButton}
                >
                  {pro_aclClearStatsLoading ? (
                    <Spinner
                      size="sm"
                      style={{ width: "14px", height: "14px" }}
                    />
                  ) : (
                    <i className="ri-eraser-line" style={iconStyles.base} />
                  )}
                </Button>
                <UncontrolledTooltip placement="bottom" target="resetButton">
                  Clear Stats
                </UncontrolledTooltip>
              </>
            )}
          </div>
        </div>

        {/* Tab Content */}
        {selectedGroup ? (
          <div style={{ marginTop: "12px" }}>
            {activeTab === "config" && (
              <ACLConfiguration
                ref={configRef}
                groupId={selectedGroup}
                isReloading={pro_groupLoading}
              />
            )}
            {activeTab === "stats" && (
              <ACLStats
                ref={statsRef}
                groupId={selectedGroup}
                isReloading={pro_groupLoading}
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
