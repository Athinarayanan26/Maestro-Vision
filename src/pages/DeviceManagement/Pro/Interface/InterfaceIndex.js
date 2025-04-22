import React, { useState, useRef } from "react";
import { Col, Button, UncontrolledTooltip, Spinner } from "reactstrap";
import InterfaceSetup from "./InterfaceConfig";
import InterfaceStatus from "./interfaceStatus";
import InterfaceStatistics from "./Interfacestatistics";
import InterfaceAdvancedConfig from "./InterfaceAdvancedConfig.jsx"; // Add new component
import {
  interfaceIndexStyles,
  getInterfaceTabStyle,
  iconStyles,
} from "../CommonStyle";

function InterfaceIndex() {
  const [activeTab, setActiveTab] = useState("stats");
  const [refreshing, setRefreshing] = useState(false);
  const setupRef = useRef();
  const statusRef = useRef();
  const statsRef = useRef();
  const advancedConfigRef = useRef(); // Add new ref

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      switch (activeTab) {
        case "status":
          if (statusRef.current?.fetchInterfaceInfo) {
            await statusRef.current.fetchInterfaceInfo();
          }
          break;
        case "config":
          if (advancedConfigRef.current?.fetchAdvancedConfig) {
            await advancedConfigRef.current.fetchAdvancedConfig();
          }
          break;
        case "stats":
          if (statsRef.current?.fetchInterfaceStats) {
            await statsRef.current.fetchInterfaceStats();
          }
          break;
        default:
          break;
      }
    } catch (error) {
      console.error("Error refreshing:", error);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <React.Fragment>
      <Col style={interfaceIndexStyles.container} xl={12}>
        <div style={interfaceIndexStyles.toolbar}>
          {/* Stats Button */}
          <Button
            id="statsTab"
            onClick={() => setActiveTab("stats")}
            style={getInterfaceTabStyle(activeTab === "stats")}
          >
            <i className="ri-bar-chart-line" style={{ fontSize: "14px" }}></i>
            <span>Stats</span>
          </Button>
          <UncontrolledTooltip placement="bottom" target="statsTab">
            Stats
          </UncontrolledTooltip>
          {/* Status Button */}
          <Button
            id="statusTab"
            onClick={() => setActiveTab("status")}
            style={getInterfaceTabStyle(activeTab === "status")}
          >
            <i className="ri-information-line" style={iconStyles.base}></i>
            <span>Status</span>
          </Button>
          <UncontrolledTooltip placement="bottom" target="statusTab">
            Status
          </UncontrolledTooltip>

          {/* Advanced Config Button */}
          <Button
            id="advancedConfigTab"
            onClick={() => setActiveTab("config")}
            style={getInterfaceTabStyle(activeTab === "config")}
          >
            <i className="ri-settings-3-line" style={iconStyles.base}></i>
            <span>Config</span>
          </Button>
          <UncontrolledTooltip placement="bottom" target="advancedConfigTab">
            Advanced Configuration
          </UncontrolledTooltip>

          {/* Divider */}
          <div style={interfaceIndexStyles.divider}></div>

          {/* Refresh Button */}
          <Button
            id="refreshButton"
            onClick={handleRefresh}
            disabled={refreshing}
            style={interfaceIndexStyles.refreshButton}
          >
            {refreshing ? (
              <Spinner size="sm" style={iconStyles.spinner} />
            ) : (
              <i className="ri-refresh-line" style={iconStyles.base}></i>
            )}
          </Button>
          <UncontrolledTooltip placement="bottom" target="refreshButton">
            Refresh
          </UncontrolledTooltip>

          {activeTab === "stats" && (
            <>
              <Button
                id="resetButton"
                onClick={() => {
                  statsRef.current?.handleClear();
                }}
                disabled={refreshing}
                style={interfaceIndexStyles.resetButton}
              >
                {refreshing ? (
                  <Spinner size="sm" style={iconStyles.spinner} />
                ) : (
                  <i className="ri-eraser-line" style={iconStyles.base} />
                )}
              </Button>
              <UncontrolledTooltip placement="bottom" target="resetButton">
                Reset
              </UncontrolledTooltip>
            </>
          )}
        </div>

        {/* Content Components with refs */}
        <div style={interfaceIndexStyles.contentContainer}>
          {activeTab === "status" && <InterfaceStatus ref={statusRef} />}
          {activeTab === "config" && (
            <InterfaceAdvancedConfig ref={advancedConfigRef} />
          )}
          {activeTab === "stats" && <InterfaceStatistics ref={statsRef} />}
        </div>
      </Col>
    </React.Fragment>
  );
}

export default InterfaceIndex;
