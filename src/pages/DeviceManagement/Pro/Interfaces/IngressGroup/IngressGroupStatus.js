import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Card,
  CardBody,
  Table,
  Spinner
} from "reactstrap";
import { GET_INGRESS_GROUP_STATUS } from "../../../../../helpers/url_helper";
import { useParams } from "react-router-dom";

const IngressGroupStatus = () => {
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
      toast.error("Failed to fetch status data", {
        toastId: "fetch-status-error",
        pauseOnFocusLoss: false
      });
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center">
        <Spinner color="primary" />
      </div>
    );
  }

  return (
        <div className="table-responsive">
          <Table className="table-striped table-bordered mb-0" hover>
            <thead>
              <tr>
                <th>Interface</th>
                <th>Admin Status</th>
                <th>Service Link Status</th>
                <th>Speed</th>
                <th>Link Status</th>
                <th>MTU</th>
                <th>Duplex</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(statusData).sort().map(([interfaceId, status], rowIndex) => (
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
};

export default IngressGroupStatus;
