import React, { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Table,
  Spinner,
  Input,
  UncontrolledPopover,
  PopoverBody
} from "reactstrap";
import { GET_INGRESS_GROUP_STATUS } from "../../../../../helpers/url_helper";
import { useParams } from "react-router-dom";
import NoDataFound from "../../NoData";

const IngressGroupStatus = forwardRef(function IngressGroupStats(props, ref) {
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(false);
  const [statusData, setStatusData] = useState({});
  const [filters, setFilters] = useState({
    interface: '',
    serviceLinkStatus: '',
    speed: '',
    linkStatus: '',
    mtu: '',
    duplex: ''
  });
  const [activeFilter, setActiveFilter] = useState(null);

  useEffect(() => {
    fetchStatus();
  }, [deviceId]);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_INGRESS_GROUP_STATUS, {
        deviceId: deviceId
      });
      setStatusData(response);
    } catch (error) {
      console.error("Error fetching status:", error);
      toast.error("Failed to fetch status data");
    } finally {
      setLoading(false);
    }
  };

  useImperativeHandle(ref, () => ({
    fetchStatus
  }));

  const filteredData = Object.entries(statusData)
    .sort((a, b) => {
      const numA = parseInt(a[0].match(/\d+/)?.[0] || 0);
      const numB = parseInt(b[0].match(/\d+/)?.[0] || 0);
      return numA - numB;
    })
    .filter(([interfaceId, status]) => {
      return (
        interfaceId.toLowerCase().includes(filters.interface.toLowerCase()) &&
        (status["Service Link Status"] || "N/A").toLowerCase().includes(filters.serviceLinkStatus.toLowerCase()) &&
        (status["Speed"] || "N/A").toString().toLowerCase().includes(filters.speed.toLowerCase()) &&
        (status["Link Status"] || "N/A").toLowerCase().includes(filters.linkStatus.toLowerCase()) &&
        (status["MTU"] || "N/A").toString().toLowerCase().includes(filters.mtu.toLowerCase()) &&
        (status["Duplex"] || "N/A").toLowerCase().includes(filters.duplex.toLowerCase())
      );
    });

    const renderFilterButton = (columnName, filterKey) => (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
        <span>{columnName}</span>
        <button
          id={`filter-${filterKey}-btn`} // Updated ID format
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
          target={`filter-${filterKey}-btn`} // Match the button ID exactly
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

  if (loading) {
    return (
      <div className="text-center">
        <Spinner color="primary" />
      </div>
    );
  }

  if (!statusData || Object.keys(statusData).length === 0) {
    return <NoDataFound />;
  }

  return (
    <div className="table-responsive" style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}>
      <Table className="table-striped table-bordered mb-0" hover>
        <thead style={{ position: "sticky", top: 0, backgroundColor: "#fff", zIndex: 1 }}>
          <tr>
            <th className="text-center">{renderFilterButton('Interface', 'interface')}</th>
            <th className="text-center">Admin Status</th>
            <th className="text-center">{renderFilterButton('Service Link Status', 'serviceLinkStatus')}</th>
            <th className="text-center">{renderFilterButton('Speed', 'speed')}</th>
            <th className="text-center">{renderFilterButton('Link Status', 'linkStatus')}</th>
            <th className="text-center">{renderFilterButton('MTU', 'mtu')}</th>
            <th className="text-center">{renderFilterButton('Duplex', 'duplex')}</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map(([interfaceId, status]) => (
            <tr key={interfaceId}>
              <td className="text-center">{interfaceId}</td>
              <td className="text-center">{status["Admin Status"] || "N/A"}</td>
              <td className="text-center">{status["Service Link Status"] || "N/A"}</td>
              <td className="text-center">{status["Speed"] || "N/A"}</td>
              <td className="text-center">{status["Link Status"] || "N/A"}</td>
              <td className="text-center">{status["MTU"] || "N/A"}</td>
              <td className="text-center">{status["Duplex"] || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
});

IngressGroupStatus.displayName = 'IngressGroupStatus';

export default IngressGroupStatus;