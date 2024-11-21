import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  Input,
  Table,
  Spinner,
  Button,
  UncontrolledTooltip
} from "reactstrap";
import { PRO_GET_SFLOW_STAT_URL, PRO_UPDATE_SFLOW_STAT_URL } from "../../../../helpers/url_helper";
import NoDataFound from "../NoData";
import { toast } from "react-toastify";
import { tableStyles, snmpInformsStyles } from "../CommonStyle";

const STATIC_FIELDS = [
  "Package Sequence",
  "Package Sequence Counter", 
  "Package Sequence Flow",
  "Sflow Append Queue Failed",
  "Sflow Buffer Create",
  "Sflow Buffer Delete",
  "Sflow Counters Sample Send",
  "Sflow Flow Sample Send"
];

const Sflowstats = forwardRef((props, ref) => {
  document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | SFLOW Information";
  const { id: deviceId } = useParams();
  const [selectedInterfaces, setSelectedInterfaces] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sflowStats, setSflowStats] = useState(null);
  const [isClearing, setIsClearing] = useState(false);

  const fetchStats = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(PRO_GET_SFLOW_STAT_URL, {
        deviceId
      });
      setSflowStats(response);
      return response;
    } catch (error) {
      console.error("Error fetching stats:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [deviceId]);

  const handleInterfaceSelect = (interfaceName) => {
    setSelectedInterfaces(prev => {
      if (prev.includes(interfaceName)) {
        return prev.filter(name => name !== interfaceName);
      }
      return [...prev, interfaceName];
    });
  };

  const handleClearSelectedStats = async () => {
    if (selectedInterfaces.length === 0) {
      toast.warning("Please select interfaces to clear", { 
        toastId: "select-warning", 
        pauseOnFocusLoss: false 
      });
      return false;
    }

    try {
      const payload = {
        deviceId,
        isUpdate: "true"
      };

      // Add all fields for selected interfaces to payload
      selectedInterfaces.forEach(interfaceName => {
        STATIC_FIELDS.forEach(field => {
          payload[`${interfaceName}/${field}`] = 0;
        });
      });

      const response = await axios.post(PRO_UPDATE_SFLOW_STAT_URL, payload);
      
      if (response?.statusCode === 200) {
        toast.success("Stats cleared successfully", { 
          toastId: "clear-success", 
          pauseOnFocusLoss: false 
        });
        setSelectedInterfaces([]);
        await fetchStats();
        return true;
      } else {
        toast.error(response?.message || "Failed to clear stats", { 
          toastId: "clear-error", 
          pauseOnFocusLoss: false 
        });
        return false;
      }
    } catch (error) {
      console.error("Error clearing stats:", error);
      toast.error("Failed to clear stats", { 
        toastId: "clear-error", 
        pauseOnFocusLoss: false 
      });
      return false;
    }
  };

  useImperativeHandle(ref, () => ({
    handleRefresh: fetchStats,
    handleClearSelectedStats,
    isLoading,
    isClearing
  }));

  return (
        <Table bordered hover responsive className={snmpInformsStyles.table.alignMiddle}>
          <thead>
            <tr>
              <th style={{...tableStyles.stickyLeftCellCheckbox}}></th>
              <th style={{...tableStyles.stickyLeftCell}}>Interface</th>
              {STATIC_FIELDS.map((field, index) => (
                <th key={index} style={{...tableStyles.headerCell}}>{field}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={STATIC_FIELDS.length + 2} className="text-center">
                  <Spinner color="primary" className="m-2" />
                </td>
              </tr>
            ) : !sflowStats?.['Interface Id'] || Object.keys(sflowStats['Interface Id']).length === 0 ? (
              <tr>
                <td colSpan={STATIC_FIELDS.length + 2}>
                  <NoDataFound />
                </td>
              </tr>
            ) : (
              Object.entries(sflowStats['Interface Id']).map(([interfaceName, data]) => (
                <tr key={interfaceName}>
                  <td style={{...tableStyles.stickyLeftCellCheckbox}}>
                    <Input
                      type="checkbox"
                      checked={selectedInterfaces.includes(interfaceName)}
                      onChange={() => handleInterfaceSelect(interfaceName)}
                    />
                  </td>
                  <td style={{...tableStyles.stickyLeftCell}}>{interfaceName}</td>
                  {STATIC_FIELDS.map((field, index) => (
                    <td key={index}>{data[field] || 0}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </Table>
  );
});

Sflowstats.displayName = 'Sflowstats';
export default Sflowstats;