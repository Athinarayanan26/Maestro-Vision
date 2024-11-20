import React, { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Card,
  CardBody,
  Table,
  Spinner,
  Row,
  Col
} from "reactstrap";
import { GET_INGRESS_GROUP_STATUS } from "../../../../../helpers/url_helper";
import { useParams } from "react-router-dom";
import NoDataFound from "../../NoData";

const IngressGroupStatus = forwardRef(function IngressGroupStats(props,ref) {
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(false);
  const [statusData, setStatusData] = useState({});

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
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  useImperativeHandle(ref, () => ({
    fetchStatus
  }));


  if (loading) {
    return (
      <div className="text-center">
        <Spinner color="primary" />
      </div>
    );
  }

  // Check if no data
  if (!statusData || Object.keys(statusData).length === 0) {
    return <NoDataFound />;
  }

  // Sort data alphabetically by interface ID
  const sortedEntries = Object.entries(statusData).sort((a, b) => {
    // Extract numeric part from interface ID for natural sorting
    const numA = parseInt(a[0].match(/\d+/)?.[0] || 0);
    const numB = parseInt(b[0].match(/\d+/)?.[0] || 0);
    return numA - numB;
  });
  
  const midpoint = Math.ceil(sortedEntries.length / 2);
  const firstHalf = sortedEntries.slice(0, midpoint);
  const secondHalf = sortedEntries.slice(midpoint);


  const renderTable = (data, index) => (
    <div className="table-responsive">
      <Table className="table-striped table-bordered mb-0" hover>
        <thead>
          <tr>
            <th style={{ width: "15%" }}>Interface</th>
            <th style={{ width: "15%" }}>Admin Status</th>
            <th style={{ width: "15%" }}>Service Link Status</th>
            <th style={{ width: "15%" }}>Speed</th>
            <th style={{ width: "15%" }}>Link Status</th>
            <th style={{ width: "10%" }}>MTU</th>
            <th style={{ width: "15%" }}>Duplex</th>
          </tr>
        </thead>
        <tbody>
          {data.map(([interfaceId, status], rowIndex) => (
            <tr key={interfaceId}>
              <td>{interfaceId}</td>
              <td>{status["Admin Status"] || "N/A"}</td>
              <td>{status["Service Link Status"] || "N/A"}</td>
              <td>{status["Speed"] || "N/A"}</td>
              <td>{status["Link Status"] || "N/A"}</td>
              <td>{status["MTU"] || "N/A"}</td>
              <td>{status["Duplex"] || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );

  if (!loading && (!statusData || Object.keys(statusData).length === 0)) {
    return (
      <div className="text-center">
        <NoDataFound/>
      </div>
    );
  }

  return (
    <Row>
      <Col md={6}>
        {renderTable(firstHalf, 0)}
      </Col>
      <Col md={6}>
        {renderTable(secondHalf, 1)} 
      </Col>
    </Row>
  );
});

export default IngressGroupStatus;
