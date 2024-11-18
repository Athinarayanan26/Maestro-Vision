import React, { useState, useRef } from "react";
import { Col, Button, UncontrolledTooltip, Spinner } from "reactstrap";
import InterfaceSetup from "./InterfaceConfig";
import InterfaceStatus from "./interfaceStatus";
import InterfaceStatistics from "./Interfacestatistics";
import { interfaceIndexStyles, getInterfaceTabStyle, iconStyles } from "../CommonStyle";

function InterfaceIndex() {
  const [activeTab, setActiveTab] = useState('stats');
  const [refreshing, setRefreshing] = useState(false);
  const setupRef = useRef();
  const statusRef = useRef();
  const statsRef = useRef();

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      switch (activeTab) {
        case 'Config':
          if (setupRef.current?.fetchInterfaceConfig) {
            await setupRef.current.fetchInterfaceConfig();
          }
          break;
        case 'status':
          if (statusRef.current?.fetchInterfaceStatus) {
            await statusRef.current.fetchInterfaceStatus();
          }
          break;
        case 'stats':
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

          {/* Statistics Button */}
          <Button
            id="statsTab"
            onClick={() => setActiveTab('stats')}
            style={getInterfaceTabStyle(activeTab === 'stats')}
          >
            <i className="ri-bar-chart-line" style={iconStyles.base}></i>
            <span>Statistics</span>
          </Button>
          <UncontrolledTooltip placement="bottom" target="statsTab">
            Statistics
          </UncontrolledTooltip>
          {/* Setup Button */}
          <Button
            id="setupTab"
            onClick={() => setActiveTab('Config')}
            style={getInterfaceTabStyle(activeTab === 'Config')}
          >
            <i className="ri-settings-3-line" style={iconStyles.base}></i>
            <span>Config</span>
          </Button>
          <UncontrolledTooltip placement="bottom" target="setupTab">
            Config
          </UncontrolledTooltip>

          {/* Status Button */}
          <Button
            id="statusTab"
            onClick={() => setActiveTab('status')}
            style={getInterfaceTabStyle(activeTab === 'status')}
          >
            <i className="ri-information-line" style={iconStyles.base}></i>
            <span>Status</span>
          </Button>
          <UncontrolledTooltip placement="bottom" target="statusTab">
            Status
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
        </div>

        {/* Content Components with refs */}
        <div style={interfaceIndexStyles.contentContainer}>
          {activeTab === 'Config' && <InterfaceSetup ref={setupRef} />}
          {activeTab === 'status' && <InterfaceStatus ref={statusRef} />}
          {activeTab === 'stats' && <InterfaceStatistics ref={statsRef} />}
        </div>
      </Col>
    </React.Fragment>
  );
}

export default InterfaceIndex;
