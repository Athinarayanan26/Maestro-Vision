import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardBody, Table, Input, Button, Spinner, UncontrolledTooltip } from "reactstrap";
import { toast } from "react-toastify";
import { GET_INTERFACE_INTFCONFIG, UPDATE_INTF_CONFIG } from "../../../../helpers/url_helper";
import { useParams } from "react-router-dom";

const InterfaceConfig = () => {
  const { id: deviceId } = useParams();
  const [interfaceData, setInterfaceData] = useState({});
  const [selectedInterfaces, setSelectedInterfaces] = useState([]);
  const [editedData, setEditedData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [savingInterfaces, setSavingInterfaces] = useState({});

  const staticFields = {
    Speed: ["1000", "10000"],
    Fec: ["enable", "disable"],
    Mode: ["tx-rx", "txforce", "loopback"]
  };

  const tableHeaders = [
    { key: "select", label: "" },
    { key: "interface", label: "Interface" },
    { key: "fec", label: "FEC" },
    { key: "mode", label: "Mode" }, 
    { key: "speed", label: "Speed" },
    { key: "actions", label: "" }
  ];

  const fetchInterfaceConfig = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(GET_INTERFACE_INTFCONFIG, {
        deviceId
      });
      setInterfaceData(response["Interface Id"] || {});
    } catch (error) {
      console.error("Error fetching interface config:", error);
      toast.error("Failed to fetch interface configuration", {
        toastId: "fetch-error",
        pauseOnFocusLoss: false
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInterfaceConfig();
  }, []);

  const handleSave = async (interfaceId) => {
    const originalData = interfaceData[interfaceId];
    const editedFields = editedData[interfaceId] || {};
    
    // Only include modified fields
    const payload = {
      deviceId,
      isUpdate: "true",
      id: interfaceId
    };

    Object.keys(editedFields).forEach(field => {
      if (editedFields[field] !== originalData[field]) {
        payload[field] = editedFields[field];
      }
    });

    setSavingInterfaces(prev => ({ ...prev, [interfaceId]: true }));

    try {
      const response = await axios.post(UPDATE_INTF_CONFIG, payload);
      
      if (response?.statusCode === 200) {
        toast.success("Interface configuration updated successfully", {
          toastId: `success-${interfaceId}`,
          pauseOnFocusLoss: false
        });
        await fetchInterfaceConfig();
      } else {
        toast.error(response?.message || "Failed to update interface configuration", {
          toastId: `error-${interfaceId}`,
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to update interface configuration", {
        toastId: `error-${interfaceId}`,
        pauseOnFocusLoss: false
      });
    } finally {
      setSavingInterfaces(prev => ({ ...prev, [interfaceId]: false }));
    }
  };

  // Continue in next snippet...
};

export default InterfaceConfig;
