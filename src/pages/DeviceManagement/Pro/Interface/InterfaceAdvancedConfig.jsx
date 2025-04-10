import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useCallback,
} from "react";
import axios from "axios";
import { Card, CardBody, Spinner, Input, Button, Row, Col } from "reactstrap";
import { toast } from "react-toastify";
import { UPDATE_INTF_CONFIG } from "../../../../helpers/url_helper";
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

const NON_EDITABLE_FIELDS = ["Interface ID"];

const InterfaceAdvancedConfig = forwardRef((props, ref) => {
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();

  const [selectedInterfaceId, setSelectedInterfaceId] = useState(null);
  const [interfaceData, setInterfaceData] = useState(null);
  const [editedData, setEditedData] = useState(null);
  const [saving, setSaving] = useState(false);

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
    if (pro_getinterfaceinitconfig) {
      const raw = pro_getinterfaceinitconfig || {};
      const parsed = {
        ...raw,
        Speed: raw.Speed ? parseInt(raw.Speed) : "",
      };
      setInterfaceData(parsed);
      setEditedData(parsed);
    }
  }, [pro_getinterfaceinitconfig]);

  useEffect(() => {
    if (selectedInterfaceId) {
      fetchInterfaceConfig();
    }
    dispatch(getInterfacesInitInfoData({ deviceId }));
  }, [deviceId, selectedInterfaceId, dispatch, fetchInterfaceConfig]);

  const handleFieldChange = (field, value) => {
    setEditedData((prev) => ({
      ...prev,
      [field]: field === "Speed" && value ? parseInt(value) : value,
    }));
  };

  const handleSave = async () => {
    if (JSON.stringify(editedData) === JSON.stringify(interfaceData)) {
      toast.info("No changes to save.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        deviceId,
        id: selectedInterfaceId,
        isUpdate: true,
        ...editedData,
      };

      const res = await axios.post(UPDATE_INTF_CONFIG, payload);

      if (res?.status === 200) {
        toast.success("Configuration updated");
        fetchInterfaceConfig();
      } else {
        toast.error(res?.message || "Update failed");
      }
    } catch (err) {
      toast.error("Failed to update configuration");
    } finally {
      setSaving(false);
    }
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
      <div className="d-flex align-items-center  justify-content-between gap-2 p-2 bg-white rounded">
        <div>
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
        </div>
        {selectedInterfaceId !== null && (
          <div className="d-flex align-items-center">
            <Button
              id="saveButton"
              onClick={handleSave}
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
                <Spinner size="sm" style={{ width: "14px", height: "14px" }} />
              ) : (
                <i className="ri-save-line" style={{ fontSize: "14px" }}></i>
              )}
            </Button>
          </div>
        )}
      </div>

      <div className="p-2">
        {pro_getinterfaceinitconfigLoading ? (
          <LoadingState />
        ) : selectedInterfaceId === null ? (
          <EmptyState />
        ) : (
          <Card>
            <CardBody>
              <Row className="mb-2">
                <Col xs={12}>
                  <h5>
                    {editedData["Interface ID"] || "Interface Configuration"}
                  </h5>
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
        )}
      </div>
    </div>
  );
});

InterfaceAdvancedConfig.displayName = "InterfaceAdvancedConfig";
export default InterfaceAdvancedConfig;
