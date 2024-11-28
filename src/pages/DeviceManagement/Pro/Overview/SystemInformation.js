import React, { useState, useEffect } from "react";
import { Table, Spinner, Row, Col, Button, UncontrolledTooltip } from "reactstrap";
import NoDataFound from "../NoData";
import { useParams } from "react-router-dom";
import axios from "axios";
import { PRO_GET_SYSTEM_INFO_URL } from "../../../../helpers/url_helper";
import { systemInfoStyles } from "../CommonStyle";

const SystemInformation = () => {
  document.title = "MV-NMS | System Information";
  const [systemData, setSystemData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const deviceIpAddress = useParams().id;

  const fetchSystemInfo = async () => {
    setLoading(true);
    try {
      const response = await axios.post(PRO_GET_SYSTEM_INFO_URL, {
        deviceId: deviceIpAddress
      });
      setSystemData(response);
    } catch (error) {
      console.error("Error fetching system info:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSystemInfo();
  }, [deviceIpAddress]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await fetchSystemInfo();
    } catch (error) {
      console.error('Error refreshing system info:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const formatValue = (value) => {
    if (value === null || value === undefined) return '';
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    return value.toString();
  };

  // Split data into two tables
  const splitData = (data) => {
    if (!data) return [[], []];
    const entries = Object.entries(data).sort((a, b) => a[0].localeCompare(b[0]));
    const midpoint = Math.ceil(entries.length / 2);
    return [
      entries.slice(0, midpoint).map(([key, value]) => ({ label: key, value: formatValue(value) })),
      entries.slice(midpoint).map(([key, value]) => ({ label: key, value: formatValue(value) }))
    ];
  };

  const [leftTableData, rightTableData] = splitData(systemData);

  const renderTable = (data) => (
    <Table className={systemInfoStyles.table} hover responsive bordered>
      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            <td>
              <strong>{row.label}</strong>
            </td>
            <td>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

  return (
    <div style={systemInfoStyles.container}>
      <div style={systemInfoStyles.toolbar}>
        <Button
          id="refreshBtn"
          onClick={handleRefresh}
          disabled={isRefreshing}
          style={systemInfoStyles.refreshButton}
        >
          {isRefreshing ? (
            <Spinner size="sm" style={systemInfoStyles.spinner} />
          ) : (
            <i className="ri-refresh-line" style={systemInfoStyles.icon}></i>
          )}
        </Button>
        <UncontrolledTooltip placement="bottom" target="refreshBtn">
          Refresh System Information
        </UncontrolledTooltip>
      </div>

      {loading ? (
        <div className="text-center">
          <Spinner color="primary" />
        </div>
      ) : (
        <Row className="g-3 mb-4">
          {!systemData ? (
            <Col xs={12} className="text-center">
              <NoDataFound />
            </Col>
          ) : (
            <>
              <Col md={6} style={systemInfoStyles.column}>
                <div style={systemInfoStyles.tableContainer}>
                  {renderTable(leftTableData)}
                </div>
              </Col>
              <Col md={6} style={systemInfoStyles.column}>
                <div style={systemInfoStyles.rightTableContainer}>
                  {renderTable(rightTableData)}
                </div>
              </Col>
            </>
          )}
        </Row>
      )}
    </div>
  );
};

export default SystemInformation;