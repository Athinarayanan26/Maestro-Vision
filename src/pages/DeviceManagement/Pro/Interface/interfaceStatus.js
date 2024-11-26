import React, { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { Table } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { Spinner, Input , UncontrolledPopover, PopoverBody } from "reactstrap";
import { useParams } from "react-router-dom";
import { GET_INTERFACE_STATUS, GET_INTERFACE_PHY } from "../../../../helpers/url_helper";
import NoData from "../NoData";

const InterfaceStatus = forwardRef((props, ref) => {
  const [interfaceStatus, setInterfaceStatus] = useState({});
  const [interfacePhyData, setInterfacePhyData] = useState({});
  const [loading, setLoading] = useState(false);
  const deviceId = useParams().id;
  const [filters, setFilters] = useState({
    interfaceName: '',
    adminStatus: '',
    duplex: '',
    linkStatus: '',
    mtu: '',
    serviceLinkStatus: '',
    speed: '',
    portType: ''
  });
  const [activeFilter, setActiveFilter] = useState(null);

  const fetchInterfaceStatus = async () => {
    setLoading(true);
    try {
      const [statusResponse, phyResponse] = await Promise.all([
        axios.post(GET_INTERFACE_STATUS, {
          deviceId: deviceId
        }),
        axios.post(GET_INTERFACE_PHY, {
          deviceId: deviceId
        })
      ]);
      setInterfaceStatus(statusResponse["Interface Id"] || {});
      setInterfacePhyData(phyResponse["Interface Id"] || {});
    } catch (error) {
      console.error("Error fetching interface data:", error);
    } finally {
      setLoading(false);
    }
  };

  

  useEffect(() => {
    fetchInterfaceStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Expose the fetch method to parent
  useImperativeHandle(ref, () => ({
    fetchInterfaceStatus
  }));

  // Custom sorting function for interface names
  const sortInterfaces = (a, b) => {
    // Extract numbers from interface names
    const aMatch = a.match(/\d+/g);
    const bMatch = b.match(/\d+/g);

    if (!aMatch || !bMatch) return a.localeCompare(b);

    // Compare each number group
    const aNumbers = aMatch.map(Number);
    const bNumbers = bMatch.map(Number);

    for (let i = 0; i < Math.min(aNumbers.length, bNumbers.length); i++) {
      if (aNumbers[i] !== bNumbers[i]) {
        return aNumbers[i] - bNumbers[i];
      }
    }

    return a.localeCompare(b);
  };

  const filteredInterfaces = Object.entries(interfaceStatus)
  .sort(([a], [b]) => sortInterfaces(a, b))
  .filter(([interfaceName, status]) => {
    return (
      interfaceName.toLowerCase().includes(filters.interfaceName.toLowerCase()) &&
      status["Admin Status"]?.toLowerCase().includes(filters.adminStatus.toLowerCase()) &&
      status["Duplex"]?.toLowerCase().includes(filters.duplex.toLowerCase()) &&
      status["Link Status"]?.toLowerCase().includes(filters.linkStatus.toLowerCase()) &&
      status["MTU"]?.toString().includes(filters.mtu) &&
      status["Service Link Status"]?.toLowerCase().includes(filters.serviceLinkStatus.toLowerCase()) &&
      status["Speed"]?.toString().includes(filters.speed) &&
      (interfacePhyData[interfaceName]?.["Port Type"] || "-").toLowerCase().includes(filters.portType.toLowerCase())
    );
  });

// Add filter renderer
const renderFilterButton = (columnName, filterKey) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
    <span>{columnName}</span>
    <button
      id={`filter-${filterKey}`}
      style={{
        background: 'none',
        border: 'none',
        padding: '2px',
        cursor: 'pointer',
        color: filters[filterKey] ? '#0d6efd' : '#666'
      }}
      onClick={() => setActiveFilter(prev => prev === filterKey ? null : filterKey)}
    >
      <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
    </button>
    <UncontrolledPopover
      placement="right"
      target={`filter-${filterKey}`}
      isOpen={activeFilter === filterKey}
      toggle={() => setActiveFilter(null)}
      trigger="legacy"
    >
      <PopoverBody>
        <Input
          type="text"
          placeholder={`Filter ${columnName}...`}
          value={filters[filterKey]}
          onChange={(e) => setFilters(prev => ({
            ...prev,
            [filterKey]: e.target.value
          }))}
          autoFocus
        />
      </PopoverBody>
    </UncontrolledPopover>
  </div>
);

  return (
    <div className="interface-status-container">
      <Table
        striped
        bordered
        hover
        responsive
        style={{
          height: "calc(100vh - 200px)",
          display: "block",
          overflowY: "auto",
        }}
      >
        <thead style={{
          position: "sticky",
          top: 0,
          backgroundColor: "#fff",
          zIndex: 1,
          width: "100%",
          display: "table",
          tableLayout: "fixed"
        }}>
          <tr>
            <th>{renderFilterButton('Interface Name', 'interfaceName')}</th>
            <th>{renderFilterButton('Admin Status', 'adminStatus')}</th>
            <th>{renderFilterButton('Duplex', 'duplex')}</th>
            <th>{renderFilterButton('Link Status', 'linkStatus')}</th>
            <th>{renderFilterButton('MTU', 'mtu')}</th>
            <th>{renderFilterButton('Service Link Status', 'serviceLinkStatus')}</th>
            <th>{renderFilterButton('Speed', 'speed')}</th>
            <th>{renderFilterButton('Port Type', 'portType')}</th>
          </tr>
        </thead>
        <tbody style={{
          display: "table",
          width: "100%",
          tableLayout: "fixed"
        }}>
          {loading ? (
            <tr>
              <td colSpan="8" className="text-center">
                <Spinner size="sm" />
              </td>
            </tr>
          ) : Object.keys(interfaceStatus).length === 0 ? (
            <tr>
              <td colSpan="8" className="text-center">
                <NoData />
              </td>
            </tr>
          ) : (
            filteredInterfaces.map(([interfaceName, status]) => (
              <tr key={interfaceName}>
                <td>{interfaceName}</td>
                <td>{status["Admin Status"]}</td>
                <td>{status["Duplex"]}</td>
                <td>{status["Link Status"]}</td>
                <td>{status["MTU"]}</td>
                <td>{status["Service Link Status"]}</td>
                <td>{status["Speed"]}</td>
                <td>{interfacePhyData[interfaceName]?.["Port Type"] || "-"}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
});

InterfaceStatus.displayName = 'InterfaceStatus';

export default InterfaceStatus;
