import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useCallback,
} from "react";
import {
  DEL_INTERFACE_PHY_CONFIG,
  UPDATE_INTF_PHY_CONFIG,
  UPDATE_INTF_CONFIG,
} from "../../../../helpers/url_helper";
import axios from "axios";
import { DeleteButton } from "../../../DeviceManagement/Pro/CommonStyle";
import { Card, CardBody, Spinner, Input, Button, Row, Col } from "reactstrap";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { STATIC_FIELDS } from "../../../../common/locale";
import { useDispatch, useSelector } from "react-redux";
import {
  getInterfacesInitConfigData,
  getInterfacesInitInfoData,
} from "../../../../store/AdvancedPacketBroker/action";
import {
  EmptyState,
  LoadingState,
} from "../Interfaces/IngressGroup/IngressCommon";
import CommonFormField from "../../../../common/CommonFormField";

const NON_EDITABLE_FIELDS = ["Fec", "Mode", "Speed"];

// Helper function to determine available speeds based on Interface ID pattern
const getSpeedOptions = (interfaceId) => {
  if (!interfaceId) return [];
  
  // If interface ID is exactly C1, C2, etc.
  if (/^C\d+$/.test(interfaceId)) {
    return [100000, 40000];
  }
  
  // If interface ID follows the pattern C1_1, C2_1, etc.
  if (/^C\d+_\d+$/.test(interfaceId)) {
    return [25000, 10000];
  }
  
  // Default fallback speeds
  return [10000, 1000];
};

const InterfaceAdvancedConfig = forwardRef(({ port }, ref) => {
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();

  const [selectedInterfaceId, setSelectedInterfaceId] = useState(port || null);
  const [interfaceData, setInterfaceData] = useState(null);
  const [editedData, setEditedData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [speedOptions, setSpeedOptions] = useState([]);
  
  const {
    pro_getinterfaceinitconfig,
    pro_getinterfaceinitinfo,
    pro_getinterfaceinitconfigLoading,
    pro_getinterfaceinitinfoLoading,
  } = useSelector((state) => {
    const reducer = state?.AdvancedPP_reducer || {};
    return {
      pro_getinterfaceinitconfigLoading:
        reducer.pro_getinterfaceinitconfigLoading,
      pro_getinterfaceinitinfoLoading: reducer.pro_getinterfaceinitinfoLoading,
      pro_getinterfaceinitconfig: reducer.pro_getinterfaceinitconfig,
      pro_getinterfaceinitinfo:
        reducer.pro_getinterfaceinitinfo?.["Interface Id"],
    };
  });

  const fetchInterfaceConfig = useCallback(() => {
    if (selectedInterfaceId) {
      dispatch(
        getInterfacesInitConfigData({
          deviceId,
          id: selectedInterfaceId,
        })
      );
    }
  }, [dispatch, deviceId, selectedInterfaceId]);

  useImperativeHandle(ref, () => ({
    fetchAdvancedConfig: fetchInterfaceConfig,
  }));

  useEffect(() => {
    if (port) {
      setSelectedInterfaceId(port);
    }
  }, [port]);

  // Update speed options when interface ID changes
  useEffect(() => {
    if (selectedInterfaceId) {
      const options = getSpeedOptions(selectedInterfaceId);
      setSpeedOptions(options);
    }
  }, [selectedInterfaceId]);

  useEffect(() => {
    if (selectedInterfaceId) {
      fetchInterfaceConfig();
    }
    dispatch(getInterfacesInitInfoData({ deviceId }));
  }, [deviceId, selectedInterfaceId, dispatch, fetchInterfaceConfig]);

  useEffect(() => {
    if (pro_getinterfaceinitconfig) {
      const raw = pro_getinterfaceinitconfig || {};
      const parsed = {
        ...raw,
        Speed: raw.Speed ? parseInt(raw.Speed) : "",
      };
      
      // Ensure speed is within allowed options for this interface type
      if (parsed.Speed && speedOptions.length > 0) {
        if (!speedOptions.includes(parsed.Speed)) {
          parsed.Speed = speedOptions[0]; // Set to first available option if current is invalid
        }
      }
      
      setInterfaceData(parsed);
      setEditedData(parsed);
    }
  }, [pro_getinterfaceinitconfig, speedOptions]);

  const handleFieldChange = (field, value) => {
    setEditedData((prev) => ({
      ...prev,
      [field]: field === "Speed" && value ? parseInt(value) : value,
    }));
  };

  const handleDelete = () => {
    if (!selectedInterfaceId) return;

    setDeleting(true);
    const payload = {
      deviceId: deviceId,
      id: selectedInterfaceId,
    };

    axios
      .delete(DEL_INTERFACE_PHY_CONFIG, { data: payload })
      .then((response) => {
        if (response?.status === 200 || response?.statusCode === 200) {
          toast.success(
            response?.data?.message || "Configuration Deleted successfully"
          );
          dispatch(
            getInterfacesInitConfigData({ deviceId, id: selectedInterfaceId })
          );
        } else {
          toast.error(
            response?.data?.message || "Failed to delete configuration"
          );
        }
      })
      .catch(() => {
        toast.error("An error occurred while deleting configuration");
      })
      .finally(() => setDeleting(false));
  };

  const handleSaveInterfaceConfig = async () => {
    if (JSON.stringify(editedData) === JSON.stringify(interfaceData)) {
      toast.info("No changes to save.");
      return;
    }

    setSaving(true);
    try {
      const updatedNonEditable = NON_EDITABLE_FIELDS.reduce((acc, field) => {
        if (editedData[field] !== undefined) {
          acc[field] = editedData[field];
        }
        return acc;
      }, {});

      const payload = {
        deviceId,
        id: selectedInterfaceId,
        isUpdate: true,
        ...updatedNonEditable,
      };

      const res = await axios.post(UPDATE_INTF_CONFIG, payload);
      if (res?.statusCode === 200) {
        toast.success("Interface Configuration updated");
      } else {
        toast.error(res?.message || "Interface config update failed");
      }

      fetchInterfaceConfig();
    } catch (err) {
      console.error("Save error:", err);
      toast.error("Failed to update configuration");
    } finally {
      setSaving(false);
    }
  };

  const handleSavePhysicalConfig = async () => {
    if (JSON.stringify(editedData) === JSON.stringify(interfaceData)) {
      toast.info("No changes to save.");
      return;
    }

    setSaving(true);
    try {
      const updatedEditable = Object.keys(editedData).filter(
        (key) => !NON_EDITABLE_FIELDS.includes(key)
      );

      if (updatedEditable.length > 0) {
        const editablePayload = {
          deviceId,
          isUpdate: true,
          "Interface Id": {
            [selectedInterfaceId]: updatedEditable.reduce((acc, field) => {
              acc[field] = editedData[field];
              return acc;
            }, {}),
          },
        };

        const res = await axios.post(UPDATE_INTF_PHY_CONFIG, editablePayload);
        if (res?.statusCode === 200) {
          toast.success("Physical Configuration updated");
        } else {
          toast.error(res?.message || "Physical config update failed");
        }
      }
      fetchInterfaceConfig();
    } catch (err) {
      console.error("Save error:", err);
      toast.error("Failed to update configuration");
    } finally {
      setSaving(false);
    }
  };

  // Custom CommonFormField wrapper for Speed to show dynamic speed options
  const SpeedFormField = () => {
    return (
      <div className="form-group">
        <label htmlFor="Speed">Speed</label>
        <Input
          type="select"
          id="Speed"
          name="Speed"
          value={editedData?.Speed || ""}
          onChange={(e) => handleFieldChange("Speed", e.target.value)}
        >
          <option value="" disabled>Select Speed</option>
          {speedOptions.map((speed) => (
            <option key={speed} value={speed}>
              {speed}
            </option>
          ))}
        </Input>
      </div>
    );
  };

  if (pro_getinterfaceinitinfoLoading) {
    return (
      <div className="text-center my-5">
        <Spinner />
      </div>
    );
  }

  if (!interfaceData) {
    return <div className="text-center mt-3">No Data Found</div>;
  }

  return (
    <div className="position-relative">
      <div className="d-flex align-items-center justify-content-between gap-2 p-2 bg-white rounded">
        <div>
          {!port && (
            <Input
              type="select"
              value={selectedInterfaceId || ""}
              onChange={(e) => setSelectedInterfaceId(e.target.value)}
            >
              <option value="" disabled hidden>
                Select an Interface
              </option>
              {pro_getinterfaceinitinfo &&
                Object.keys(pro_getinterfaceinitinfo).map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
            </Input>
          )}
        </div>
      </div>
      <div className="p-2">
        {pro_getinterfaceinitconfigLoading ? (
          <LoadingState />
        ) : selectedInterfaceId === null ? (
          <EmptyState />
        ) : (
          <>
            <Card>
              <CardBody>
                <Row className="mb-2">
                  <Col xs={8}>
                    <h5>
                      {editedData["Interface ID"] || "Interface Configuration"}
                    </h5>
                  </Col>
                  <Col xs={4} className="d-flex justify-content-end">
                    <Button
                      id="saveButton"
                      onClick={handleSaveInterfaceConfig}
                      disabled={saving}
                      style={{
                        width: "28px",
                        height: "28px",
                        padding: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "4px",
                        background: "#e6fff0",
                        border: "1px solid #10b981",
                        color: "#10b981",
                      }}
                    >
                      {saving ? (
                        <Spinner
                          size="sm"
                          style={{ width: "14px", height: "14px" }}
                        />
                      ) : (
                        <i
                          className="ri-save-line"
                          style={{ fontSize: "14px" }}
                        ></i>
                      )}
                    </Button>
                  </Col>
                </Row>
                <Row>
                  {Object.entries(editedData)
                    .filter(([field]) => NON_EDITABLE_FIELDS.includes(field) && field !== "Speed")
                    .map(([field, value]) => (
                      <Col sm={6} md={4} className="mb-3" key={field}>
                        <CommonFormField
                          field={field}
                          value={value}
                          onChange={handleFieldChange}
                          staticOptions={STATIC_FIELDS}
                        />
                      </Col>
                    ))}
                  <Col sm={6} md={4} className="mb-3">
                    <SpeedFormField />
                  </Col>
                </Row>
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <Row className="mb-2">
                  <Col xs={8}>
                    <h5>
                      {editedData["Interface ID"] || "Physical Configuration"}
                    </h5>
                  </Col>
                  <Col xs={4} className="d-flex justify-content-end">
                    <div className="d-flex align-items-center gap-1">
                      <Button
                        onClick={handleDelete}
                        disabled={deleting}
                        style={{
                          ...DeleteButton,
                          padding: 0,
                          fontSize: "14px",
                          width: "28px",
                          height: "28px",
                        }}
                      >
                        {deleting ? (
                          <Spinner
                            size="sm"
                            style={{ width: "14px", height: "14px" }}
                          />
                        ) : (
                          <i className="ri-delete-bin-line" />
                        )}
                      </Button>
                      <Button
                        id="saveButton"
                        onClick={handleSavePhysicalConfig}
                        disabled={saving}
                        style={{
                          width: "28px",
                          height: "28px",
                          padding: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: "4px",
                          background: "#e6fff0",
                          border: "1px solid #10b981",
                          color: "#10b981",
                        }}
                      >
                        {saving ? (
                          <Spinner
                            size="sm"
                            style={{ width: "14px", height: "14px" }}
                          />
                        ) : (
                          <i
                            className="ri-save-line"
                            style={{ fontSize: "14px" }}
                          ></i>
                        )}
                      </Button>
                    </div>
                  </Col>
                </Row>
                <Row>
                  {Object.entries(editedData)
                    .filter(([field]) => !NON_EDITABLE_FIELDS.includes(field))
                    .map(([field, value]) => (
                      <Col sm={6} md={4} className="mb-3" key={field}>
                        <CommonFormField
                          field={field}
                          value={value}
                          onChange={handleFieldChange}
                          staticOptions={STATIC_FIELDS}
                        />
                      </Col>
                    ))}
                </Row>
              </CardBody>
            </Card>
          </>
        )}
      </div>
    </div>
  );
});

InterfaceAdvancedConfig.displayName = "InterfaceAdvancedConfig";
export default InterfaceAdvancedConfig;