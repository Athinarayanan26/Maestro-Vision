import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Row, Col, Spinner, Table, Button, UncontrolledTooltip } from 'reactstrap';
import { useParams } from 'react-router-dom';
import NoDataFound from "../NoData";
import { PRO_GET_SYSTEM_INFO_URL } from "../../../../helpers/url_helper";
import { RiRefreshLine } from "react-icons/ri";
import { systemInfoStyles } from "../CommonStyle";

const SystemInformation = () => {
  const [systemData, setSystemData] = useState(null);
  const [loading, setLoading] = useState(true);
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
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSystemInfo();
  }, [deviceIpAddress]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchSystemInfo();
    setIsRefreshing(false);
  };

  if (loading) {
    return (
      <div className="text-center">
        <Spinner color="primary" />
      </div>
    );
  }

  if (!systemData || Object.keys(systemData).length === 0) {
    return <NoDataFound />;
  }

  const entries = Object.entries(systemData).sort((a, b) => a[0].localeCompare(b[0]));
  const rows = [];
  for (let i = 0; i < entries.length; i += 2) {
    rows.push(entries.slice(i, i + 2));
  }

  return (
    <>
      <div style={systemInfoStyles.toolbar}>
        <Button
          id="refreshBtn"
          style={systemInfoStyles.refreshButton}
          onClick={handleRefresh}
          disabled={isRefreshing}
        >
          {isRefreshing ? (
            <Spinner style={systemInfoStyles.spinner} />
          ) : (
            <RiRefreshLine style={systemInfoStyles.icon} />
          )}
        </Button>
        <UncontrolledTooltip placement="bottom" target="refreshBtn">
          Refresh System Information
        </UncontrolledTooltip>
      </div>

      <Row style={{ marginTop: '-10px'}} >
        <Col>
          <div className="table-responsive">
            <Table hover className="mb-0" style={{ backgroundColor: '#fff', }}>
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    <td style={{fontWeight: 'bold'}}>{row[0][0]}</td>
                    <td style={{color: '#666', wordBreak: 'break-all'}}>
                      {typeof row[0][1] === 'object' ? JSON.stringify(row[0][1]) : row[0][1]?.toString()}
                    </td>
                    {row[1] && (
                      <>
                        <td style={{fontWeight: 'bold'}}>{row[1][0]}</td>
                        <td style={{color: '#666', wordBreak: 'break-all'}}>
                          {typeof row[1][1] === 'object' ? JSON.stringify(row[1][1]) : row[1][1]?.toString()}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Col>
      </Row>
    </>
  );
};

export default SystemInformation;