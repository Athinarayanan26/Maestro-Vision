import React, { useState, useEffect } from 'react';
import { Table } from 'reactstrap';
import { RiRefreshLine } from 'react-icons/ri';
import { UncontrolledTooltip } from 'reactstrap';
import NoDataFound from '../NoData';
import { syslogStyles } from '../CommonStyle';
import { GET_SYSTEM_LOGS } from '../../../../helpers/url_helper';
import { useDeviceManagement } from '../../../DeviceManagement/Context/DeviceManagementContext';
import axios from 'axios';
const SystemLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const { isAdmin } = useDeviceManagement();
  const fetchLogs = async () => {
    try {
      setLoading(true);
      const response = await axios.post(GET_SYSTEM_LOGS);
      setLogs(response?.data || []);
    } catch (error) {
      console.error('Error fetching logs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div style={syslogStyles.container}>
      <div style={syslogStyles.toolbar}>
        <button
          id="refreshBtn"
          style={syslogStyles.refreshButton}
          onClick={fetchLogs}
          disabled={loading}
        >
          {loading ? (
            <div style={syslogStyles.spinner} className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          ) : (
            <RiRefreshLine style={syslogStyles.icon} />
          )}
        </button>
        <UncontrolledTooltip placement="top" target="refreshBtn">
          Refresh
        </UncontrolledTooltip>
      </div>

      <div style={syslogStyles.content}>
        {logs.length > 0 ? (
          <Table bordered hover responsive>
            <thead>
              <tr>
                <th style={{ width: '200px' }}>Timestamp</th>
                <th style={{ width: '100px' }}>Level</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log, index) => (
                <tr key={index}>
                  <td>{log.timestamp}</td>
                  <td>{log.level}</td>
                  <td>{log.message}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <NoDataFound />
        )}
      </div>
    </div>
  );
};

export default SystemLogs;
