import React, { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { Table } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { Spinner } from "reactstrap";
import { useParams } from "react-router-dom";
import { GET_INTERFACE_STATUS } from "../../../../helpers/url_helper";

const InterfaceStatus = forwardRef((props, ref) => {
  const [interfaceStatus, setInterfaceStatus] = useState({});
  const [loading, setLoading] = useState(false);
  const deviceId = useParams().id;

  const fetchInterfaceStatus = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_INTERFACE_STATUS, {
        deviceId: deviceId
      });
      setInterfaceStatus(response["Interface Id"] || {});
    } catch (error) {
      console.error("Error fetching interface status:", error);
      toast.error("Failed to fetch interface status");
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

  return (
    <div className="interface-status-container">
      {loading && (
        <div className="text-center">
          <Spinner size="sm" />
        </div>
      )}
      <div style={{height: "calc(100vh - 200px)", overflowY: "auto"}}>
        <Table striped bordered hover responsive>
          <thead style={{position: "sticky", top: 0, backgroundColor: "#fff", zIndex: 1}}>
            <tr>
              <th style={{minWidth: "150px", position: "sticky", left: 0, backgroundColor: "#fff", zIndex: 2}}>
                Interface Name
              </th>
              <th>Admin Status</th>
              <th>Duplex</th>
              <th>Link Status</th>
              <th>MTU</th>
              <th>Service Link Status</th>
              <th>Speed</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(interfaceStatus)
              .sort(([a], [b]) => sortInterfaces(a, b))
              .map(([interfaceName, status]) => (
                <tr key={interfaceName}>
                  <td style={{position: "sticky", left: 0, backgroundColor: "#fff", zIndex: 1}}>
                    {interfaceName}
                  </td>
                  <td>{status["Admin Status"]}</td>
                  <td>{status["Duplex"]}</td>
                  <td>{status["Link Status"]}</td>
                  <td>{status["MTU"]}</td>
                  <td>{status["Service Link Status"]}</td>
                  <td>{status["Speed"]}</td>
                </tr>
              ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
});

InterfaceStatus.displayName = 'InterfaceStatus';

export default InterfaceStatus;
