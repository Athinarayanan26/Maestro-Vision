import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { UPDATE_NETFLOW_CONFIG_DATA } from "../../../../helpers/url_helper";
import { getNetflowConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { toast } from "react-toastify";
import axios from "axios";
import {
  Col,
  Row,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import NoDataFound from "../NoData";

const Netflowconfig = forwardRef(function Netflowconfig({ onConfigChange, isReloading }, ref) {
  document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | Netflow Information";

  const dispatch = useDispatch();
  const { id: deviceId } = useParams();
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({});
  const [modifiedFields, setModifiedFields] = useState({});

  const netflowConfig = useSelector(state => state.AdvancedPP_reducer.pro_getnetflowconfig);
  const isLoading = useSelector(state => state.AdvancedPP_reducer?.pro_getnetflowstatLoading);
  console.log('isLoading', isLoading);
  useEffect(() => {
    fetchData();
  }, [dispatch]);

  useEffect(() => {
    if (netflowConfig) {
      const initialData = {
        Version: netflowConfig.Version ?? "",
        "Netflow Enable": netflowConfig["Netflow Enable"] ?? "",
        "Netflow Packet Enable": netflowConfig["Netflow Packet Enable"] ?? "",
        "Ingress Interface": netflowConfig["Ingress Interface"] ?? "",
        Mode: netflowConfig.Mode ?? "",
        "Netflow Data Timeout": netflowConfig["Netflow Data Timeout"] ?? "",
        "Netflow Delay Timeout": netflowConfig["Netflow Delay Timeout"] ?? "",
        "Netflow Template Timeout": netflowConfig["Netflow Template Timeout"] ?? "",
        "Netflow Sample Mode": netflowConfig["Netflow Sample Mode"] ?? "",
        "Netflow Sample Rate Interval": netflowConfig["Netflow Sample Rate Interval"] ?? "",
        "Repot Data Cnt": netflowConfig["Repot Data Cnt"] ?? "",
        "Repot Data Minutes": netflowConfig["Repot Data Minutes"] ?? "",
        "Source Ip": Array.isArray(netflowConfig["Source Ip"]) ? netflowConfig["Source Ip"].join(",") : "",
        "Source Mac": Array.isArray(netflowConfig["Source Mac"]) ? netflowConfig["Source Mac"].join(",") : "",
        "Source Port": netflowConfig["Source Port"] ?? "",
        "Destination Ip List": Array.isArray(netflowConfig["Destination Ip List"]) ? netflowConfig["Destination Ip List"].join(",") : "",
        "Destination Mac List": Array.isArray(netflowConfig["Destination Mac List"]) ? netflowConfig["Destination Mac List"].join(",") : "",
        "Destination Port": netflowConfig["Destination Port"] ?? ""
      };
      setFormData(initialData);
    }
  }, [netflowConfig]);

  const fetchData = () => {
    dispatch(getNetflowConfigData(deviceId));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Process value based on field type
    let processedValue = value;

    // Handle array fields
    if (["Source Ip", "Source Mac", "Destination Ip List", "Destination Mac List"].includes(field)) {
      processedValue = value ? value.split(",").map(item => item.trim()) : [];
    }
    // Handle integer fields
    else if (["Version", "Netflow Enable", "Netflow Packet Enable", "Mode",
      "Netflow Data Timeout", "Netflow Delay Timeout", "Netflow Template Timeout",
      "Netflow Sample Rate Interval", "Repot Data Cnt", "Repot Data Minutes",
      "Source Port", "Destination Port"].includes(field)) {
      processedValue = value ? parseInt(value) : 0;
    }

    setModifiedFields(prev => ({
      ...prev,
      [field]: processedValue
    }));
  };

  useImperativeHandle(ref, () => ({
    handleSave: async () => {
      setIsSaving(true);
      try {
        const payload = {
          deviceId,
          isUpdate: true,
          ...modifiedFields
        };

        const response = await axios.post(UPDATE_NETFLOW_CONFIG_DATA, payload);

        if (response?.statusCode === 200) {
          toast.success("Configuration saved successfully", {
            toastId: "save-success",
            pauseOnFocusLoss: false
          });
          fetchData();
          setModifiedFields({});
        } else {
          toast.error(response?.message || "Failed to save configuration", {
            toastId: "save-error",
            pauseOnFocusLoss: false
          });
        }
      } catch (error) {
        toast.error("Failed to save configuration", {
          toastId: "save-error",
          pauseOnFocusLoss: false
        });
      } finally {
        setIsSaving(false);
      }
    },
    fetchData: () => {
      dispatch(getNetflowConfigData(deviceId));
    }
  }));

  useEffect(() => {
    onConfigChange(Object.keys(modifiedFields).length > 0);
  }, [modifiedFields, onConfigChange]);

  if (isLoading || isReloading) return <Loader />;

  if (netflowConfig && Object.keys(netflowConfig).length === 0) {
    return <NoDataFound />;
  }

  return (
    <div>
      <Row className="g-2">
        {Object.entries(formData)
          .filter(([key]) => !["Source Mac", "Destination Mac List", "Destination Ip List", "Source Ip"].includes(key))
          .map(([key, value]) => {
            const displayKey = key.replace("Netflow ", "");
            return (
              <Col
                xs={key === "Netflow Sample Rate Interval" ? undefined : ["Version", "Netflow Enable", "Netflow Packet Enable", "Mode", "Netflow Sample Mode", "Source Port"].includes(key) ? 1 : 2}
                sm={key === "Netflow Sample Rate Interval" ? undefined : ["Version", "Netflow Enable", "Netflow Packet Enable", "Mode", "Netflow Sample Mode", "Source Port"].includes(key) ? 1 : 2}
                md={key === "Netflow Sample Rate Interval" ? undefined : ["Version", "Netflow Enable", "Netflow Packet Enable", "Mode", "Netflow Sample Mode", "Source Port"].includes(key) ? 1 : 2}
                lg={key === "Netflow Sample Rate Interval" ? undefined : ["Version", "Netflow Enable", "Netflow Packet Enable", "Mode", "Netflow Sample Mode", "Source Port"].includes(key) ? 1 : 2}
                xl={key === "Netflow Sample Rate Interval" ? undefined : ["Version", "Netflow Enable", "Netflow Packet Enable", "Mode", "Netflow Sample Mode", "Source Port"].includes(key) ? 1 : 2}
                key={key}>
                <FormGroup>
                  <Label for={key}>
                    {displayKey}
                    {key === "Netflow Sample Rate Interval" && " (0-16000)"}
                  </Label>
                  {key === "Netflow Enable" || key === "Netflow Packet Enable" ? (
                    <div className="form-check form-switch">
                      <Input
                        id={key}
                        type="switch"
                        className="form-check-input"
                        checked={value === "1"}
                        onChange={(e) => handleInputChange(key, e.target.checked ? "1" : "0")}
                      />
                    </div>
                  ) : (
                    <Input
                      id={key}
                      type={["Version", "Mode", "Netflow Data Timeout", "Netflow Delay Timeout",
                        "Netflow Template Timeout", "Netflow Sample Rate Interval",
                        "Repot Data Cnt", "Repot Data Minutes",
                        "Source Port", "Destination Port"].includes(key) ? "number" : "text"}
                      value={value}
                      onChange={(e) => handleInputChange(key, e.target.value)}
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                    />
                  )}
                </FormGroup>
              </Col>
            );
          })}
      </Row>
      <Row className="g-2">
        {Object.entries(formData)
          .filter(([key]) => ["Source Mac", "Destination Mac List", "Destination Ip List", "Source Ip"].includes(key))
          .map(([key, value]) => {
            const displayKey = key.replace("Netflow ", "");
            return (
              <Col xs={5} sm={5} md={3} lg={3} xl={3} key={key}>
                <FormGroup>
                  <Label for={key}>{displayKey}</Label>
                  <Input
                    id={key}
                    type="textarea"
                    value={value}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                  />
                </FormGroup>
              </Col>
            );
          })}
      </Row>
    </div>
  );
});

export default Netflowconfig;