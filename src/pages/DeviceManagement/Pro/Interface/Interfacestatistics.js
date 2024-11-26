
import React, { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { Table } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { Spinner , Input , UncontrolledPopover , PopoverBody } from "reactstrap";
import { useParams } from "react-router-dom";
import { GET_INTERFACE_STATS, CLEAR_ONE_INTERFACE_STATS, CLEAR_ALL_INTERFACE_STATS } from "../../../../helpers/url_helper";
import UncontrolledTooltip from "reactstrap/lib/UncontrolledTooltip";
import NoData from "../NoData";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const InterfaceStatistics = forwardRef((props, ref) => {
  const { isAdmin, networkSubTab, arrowNavTab } = useDeviceManagement();
  const [interfaceStats, setInterfaceStats] = useState({});
  const [loading, setLoading] = useState(false);
  const [clearingAll, setClearingAll] = useState(false);
  const [clearingInterface, setClearingInterface] = useState({});
  const deviceId = useParams().id;
  const [interfaceFilter, setInterfaceFilter] = useState('');
  const [isFilterActive, setIsFilterActive] = useState(false);


  useEffect(() => {
    fetchInterfaceStats(true);

    let intervalId;
    if (arrowNavTab === "network" && networkSubTab === "interfaceconfig") {
      intervalId = setInterval(() => {
        fetchInterfaceStats(false);
      }, 10000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [networkSubTab, arrowNavTab]);

  const fetchInterfaceStats = async (showLoader = false) => {
    if (showLoader) {
      setLoading(true);
    }
    try {
      const response = await axios.post(GET_INTERFACE_STATS, {
        deviceId: deviceId
      });

      // Sort interfaces numerically
      const sortedStats = Object.fromEntries(
        Object.entries(response["Interface Id"] || {}).sort((a, b) => {
          const aNum = parseInt(a[0].match(/\d+/)?.[0] || 0);
          const bNum = parseInt(b[0].match(/\d+/)?.[0] || 0);
          return aNum - bNum;
        })
      );

      setInterfaceStats(sortedStats);
    } catch (error) {
      console.error("Error fetching interface stats:", error);

    } finally {
      if (showLoader) {
        setLoading(false);
      }
    }
  };

  const handleClearAll = async () => {
    setClearingAll(true);
    try {
      await axios.post(CLEAR_ALL_INTERFACE_STATS, {
        deviceId: deviceId
      });
      toast.success("All interface statistics cleared successfully");
      fetchInterfaceStats(true);
    } catch (error) {
      toast.error("Failed to clear all interface statistics");
    } finally {
      setClearingAll(false);
    }
  };

  const handleClearInterface = async (interfaceName) => {
    setClearingInterface(prev => ({ ...prev, [interfaceName]: true }));
    try {
      const payload = {
        deviceId: deviceId,
        intfId: interfaceName
      };

      await axios.post(CLEAR_ONE_INTERFACE_STATS, payload);
      toast.success(`Interface ${interfaceName} statistics cleared successfully`);
      fetchInterfaceStats(true);
    } catch (error) {
      toast.error(`Failed to clear interface ${interfaceName} statistics`);
    } finally {
      setClearingInterface(prev => ({ ...prev, [interfaceName]: false }));
    }
  };

  // Expose the fetch method to parent
  useImperativeHandle(ref, () => ({
    fetchInterfaceStats: () => fetchInterfaceStats(true)
  }));

  const filteredInterfaces = Object.entries(interfaceStats).filter(([interfaceName]) => 
    interfaceName.toLowerCase().includes(interfaceFilter.toLowerCase())
  );

  return (
    <div className="interface-stats-container">
      <div style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}>
        <Table striped bordered hover responsive>
          <thead style={{ position: "sticky", top: 0, backgroundColor: "#fff", zIndex: 1 }}>
            <tr>
            <th style={{ minWidth: "100px", position: "sticky", left: 0, backgroundColor: "#fff", zIndex: 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span>Interface</span>
                  <button
                    id="interface-filter"
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: '2px',
                      cursor: 'pointer',
                      color: interfaceFilter ? '#0d6efd' : '#666'
                    }}
                    onClick={() => setIsFilterActive(!isFilterActive)}
                  >
                    <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
                  </button>
                  <UncontrolledPopover
                    placement="right"
                    target="interface-filter"
                    isOpen={isFilterActive}
                    toggle={() => setIsFilterActive(!isFilterActive)}
                    trigger="legacy"

                  >
                    <PopoverBody>
                      <Input
                        type="text"
                        placeholder="Filter interface..."
                        value={interfaceFilter}
                        onChange={(e) => setInterfaceFilter(e.target.value)}
                        autoFocus
                      />
                    </PopoverBody>
                  </UncontrolledPopover>
                </div>
              </th>
              <th>Drop Packets</th>
              <th>In Octets</th>
              <th>Out PPS</th>
              <th>Out Packets</th>
              <th>In BPS</th>
              <th>In Packets</th>
              <th>Rx Miss Packets</th>
              <th>Rule Not Hit Packets</th>
              <th>TX Error Packets</th>
              <th>In PPS</th>
              <th>Out BPS</th>
              <th>Out Octets</th>
              <th>Rx Broken Packets</th>
              <th style={{ minWidth: "50px" }}>
                {isAdmin && (
                  <div>
                    <button
                      id="clearAll"
                      style={{
                        width: '24px',
                        height: '24px',
                        padding: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '4px',
                        background: '#fff7e6',
                        border: '1px solid #f59e0b',
                        color: '#f59e0b',
                        opacity: clearingAll ? 0.6 : 1
                      }}
                      onClick={handleClearAll}
                      disabled={clearingAll}
                    >
                      {clearingAll ? (
                        <Spinner size="sm" style={{ width: '12px', height: '12px' }} />
                      ) : (
                        <i className="ri-eraser-line" style={{ fontSize: '12px' }} />
                      )}
                    </button>
                    <UncontrolledTooltip placement="top" target="clearAll">
                      Clear All Statistics
                    </UncontrolledTooltip>
                  </div>
                )}
              </th>
            </tr>
          </thead>
          {loading ? (
            <tbody>
              <tr>
                <td colSpan="15" className="text-center">
                  <Spinner  />
                </td>
              </tr>
            </tbody>
          ) : Object.keys(interfaceStats).length === 0 ? (
            <tbody>
            <tr>
              <td colSpan="15" className="text-center">
              <NoData />
              </td>
            </tr>
          </tbody>
          
          ) : (
            <tbody>
            {filteredInterfaces.map(([interfaceName, stats]) => (
              <tr key={interfaceName}>
                <td style={{ position: "sticky", left: 0, backgroundColor: "#fff", zIndex: 1 }}>
                  {interfaceName}
                </td>
                <td>{stats["Drop Packets"]}</td>
                <td>{stats["In Octets"]}</td>
                <td>{stats["Out PPS"]}</td>
                <td>{stats["Out Packets"]}</td>
                <td>{stats["In BPS"]}</td>
                <td>{stats["In Packets"]}</td>
                <td>{stats["Rx Miss Packets"]}</td>
                <td>{stats["Rule Not Hit Packets"]}</td>
                <td>{stats["TX Error Packets"]}</td>
                <td>{stats["In PPS"]}</td>
                <td>{stats["Out BPS"]}</td>
                <td>{stats["Out Octets"]}</td>
                <td>{stats["Rx Broken Packets"]}</td>
                <td>
                  {isAdmin && (
                    <div>
                      <button
                        id={`clear-${interfaceName}`}
                        style={{
                          width: '24px',
                          height: '24px',
                          padding: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '4px',
                          background: '#fff7e6',
                          border: '1px solid #f59e0b',
                          color: '#f59e0b',
                          opacity: clearingInterface[interfaceName] ? 0.6 : 1
                        }}
                        onClick={() => handleClearInterface(interfaceName)}
                        disabled={clearingInterface[interfaceName]}
                      >
                        {clearingInterface[interfaceName] ? (
                          <Spinner size="sm" style={{ width: '12px', height: '12px' }} />
                        ) : (
                          <i className="ri-eraser-line" style={{ fontSize: '12px' }} />
                        )}
                      </button>
                      <UncontrolledTooltip placement="top" target={`clear-${interfaceName}`}>
                        Clear {interfaceName} Statistics
                      </UncontrolledTooltip>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          )}
        </Table>
      </div>

    </div>
  );
});

// Add display name to the component
InterfaceStatistics.displayName = 'InterfaceStatistics';

export default InterfaceStatistics;
