import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
  useMemo,
  useCallback,
} from "react";
import {
  Card,
  CardBody,
  Row,
  Col,
  Input,
  FormGroup,
  Label,
  Nav,
} from "reactstrap";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  GET_INGRESS_GROUP_CONFIG_DATA_ID,
  UPDATE_INGRESS_GROUP_CONFIG_DATA,
} from "../../../../../helpers/url_helper";
import {
  SWITCH_FIELDS,
  REVERSE_NAME_MAP,
  SECTION_NAME_MAP,
} from "../../../../../common/locale";
import { MultiSelect } from "react-multi-select-component";
import { useDispatch, useSelector } from "react-redux";
import { getSflowConfigData } from "../../../../../store/AdvancedPacketBroker/action";
import {
  EmptyState,
  Loading,
  LoadingState,
  RuleToActionEditor,
} from "./IngressCommon";

const IngressGroupConfig = forwardRef(function IngressGroupConfig(props, ref) {
  const { id: deviceIpAddress } = useParams();
  const deviceId = props.deviceId || deviceIpAddress;

  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [InterfaceContentloading, setInterfaceContentloading] = useState(false);
  const [configData, setConfigData] = useState({});
  const [selectedInterfaces, setSelectedInterfaces] = useState();
  const [activeTab, setActiveTab] = useState(props.activeTab || "");
  const [editedData, setEditedData] = useState({});
  const [selected, setSelected] = useState([]);

  const pro_getsflowconfig = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_getsflowconfig
  );

  const transformInputToOutput = (inputData) => {
    return Object.keys(inputData !== undefined ? inputData : {}).map((key) => ({
      value: key,
      label: key,
    }));
  };
  const options = transformInputToOutput(pro_getsflowconfig["Interface Id"]);
  const DEFAULT_CONFIG_DATA = useMemo(
    () =>
      Array.from({ length: 64 }, (_, i) => ({
        [`IG${i + 1}`]: {},
      })).reduce((acc, curr) => ({ ...acc, ...curr }), {}),
    []
  );

  useEffect(() => {
    // Initialize with default config only if current config is empty
    setConfigData((prev) =>
      Object.keys(prev).length === 0 ? DEFAULT_CONFIG_DATA : prev
    );
    dispatch(getSflowConfigData(deviceId));
  }, [deviceId, dispatch, DEFAULT_CONFIG_DATA]);

  const fetchIngressGroupConfig = async (ingressId, type) => {
    setInterfaceContentloading(true);

    const payload = {
      deviceId: deviceId,
      id: ingressId,
    };

    try {
      const response = await axios.post(
        GET_INGRESS_GROUP_CONFIG_DATA_ID,
        payload
      );
      const newConfig = response?.["Ingress Id"]?.[ingressId] || {};

      if (Object.keys(newConfig).length > 0) {
        setConfigData((prev) => ({
          ...prev,
          [ingressId]: newConfig,
        }));
        let temp = [];
        if (Array.isArray(newConfig["Port List"])) {
          temp = newConfig["Port List"].map((item) => ({
            value: String(item), // Ensure value is string
            label: String(item), // Ensure label is string
          }));
        }
        setSelected((prev) => ({
          ...prev,
          [ingressId]: temp,
        }));

        !type && setSelectedInterfaces((prev) => ingressId);
        !type && setActiveTab(ingressId);
      }

      setEditedData({});
    } catch (error) {
      toast.error(`Failed to load configuration for ${ingressId}`);
      console.error("API Error:", error);
    } finally {
      setLoading(false);
      setInterfaceContentloading(false);
    }
  };

  const toggleTab = useCallback(
    (tab) => {
      if (activeTab !== tab) {
        setActiveTab(tab);
      }
    },
    [activeTab]
  );

  const handleCloseTab = useCallback(
    (ingressId, e) => {
      e.stopPropagation();

      setSelectedInterfaces((prev) => ingressId);
      setEditedData((prev) => {
        const newEditedData = { ...prev };
        delete newEditedData[ingressId];
        return newEditedData;
      });

      if (activeTab === ingressId) {
        setActiveTab(ingressId);
      }
    },
    [activeTab]
  );

  const handleInputChange = (ingressId, section, field, value) => {
    setEditedData((prev) => {
      if (section === "General Configuration") {
        return {
          ...prev,
          [ingressId]: {
            ...prev[ingressId],
            [field]: value,
          },
        };
      }
      return {
        ...prev,
        [ingressId]: {
          ...prev[ingressId],
          [section]: {
            ...prev[ingressId]?.[section],
            [field]: value,
          },
        },
      };
    });
  };

  const handleMultiSelectChange = (ingressId, fieldId, selectedOptions) => {
    setSelected((prev) => ({
      ...prev,
      [ingressId]: selectedOptions,
    }));
    setEditedData((prev) => ({
      ...prev,
      [ingressId]: {
        ...prev[ingressId],
        [fieldId]: selectedOptions.map((option) => option.value),
      },
    }));
  };

  const removeEmptyValues = (obj) => {
    if (Array.isArray(obj)) {
      return obj
        .map(removeEmptyValues)
        .filter((val) => val !== undefined && val !== null && val !== "");
    }

    if (typeof obj === "object" && obj !== null) {
      const cleanedObj = {};
      Object.entries(obj).forEach(([key, value]) => {
        const cleanedValue = removeEmptyValues(value);
        if (
          cleanedValue !== undefined &&
          cleanedValue !== null &&
          cleanedValue !== "" &&
          (typeof cleanedValue !== "object" ||
            (Array.isArray(cleanedValue) && cleanedValue.length > 0) ||
            (!Array.isArray(cleanedValue) &&
              Object.keys(cleanedValue).length > 0))
        ) {
          cleanedObj[key] = cleanedValue;
        }
      });
      return Object.keys(cleanedObj).length > 0 ? cleanedObj : undefined;
    }

    return obj;
  };

  const handleSave = async () => {
    try {
      if (Object.keys(editedData).length === 0) {
        toast.info("No changes to save");
        return;
      }

      if (activeTab) {
        const currentConfig = configData[activeTab] || {};
        const currentEdits = editedData[activeTab] || {};

        // Check Alias (required field)
        const alias = currentEdits["Alias"] ?? currentConfig["Alias"] ?? "";
        if (!alias.trim()) {
          toast.error(`Alias is required for ${activeTab}`, {
            toastId: "required-field-error",
          });
          return;
        }
      }

      const cleanedData = removeEmptyValues(editedData);
      if (!cleanedData || Object.keys(cleanedData).length === 0) {
        toast.info("No valid changes to save");
        return;
      }

      const transformedData = {};

      Object.entries(cleanedData).forEach(([ingressId, sections]) => {
        if (!transformedData[ingressId]) {
          transformedData[ingressId] = {};
        }

        Object.entries(sections).forEach(([sectionName, sectionData]) => {
          const transformedSectionName =
            REVERSE_NAME_MAP[sectionName] || sectionName;

          if (sectionName === "Port List") {
            transformedData[ingressId][transformedSectionName] = Object.values(
              sectionData || {}
            );
            return;
          }

          if (typeof sectionData !== "object" || sectionData === null) {
            transformedData[ingressId][transformedSectionName] = sectionData;
            return;
          }

          transformedData[ingressId][transformedSectionName] =
            transformedData[ingressId][transformedSectionName] || {};

          Object.entries(sectionData).forEach(([field, value]) => {
            if (field === "Rule To Action" && typeof value === "string") {
              transformedData[ingressId][transformedSectionName][field] =
                Object.fromEntries(
                  value.split(",").map((pair) => {
                    const [key, val] = pair.split(":").map((v) => v.trim());
                    return [key, isNaN(val) ? 0 : Number(val)];
                  })
                );
            } else {
              transformedData[ingressId][transformedSectionName][field] = value;
            }
          });

          if (
            sectionName === "Ingress Configuration" &&
            typeof sectionData["Decode Vxlan Port"] === "string"
          ) {
            transformedData[ingressId][transformedSectionName][
              "Decode Vxlan Port"
            ] = sectionData["Decode Vxlan Port"]
              .split(",")
              .map((v) => Number(v.trim()))
              .filter((v) => !isNaN(v));
          }
        });
      });

      console.log("transformedData", transformedData);

      const payload = {
        deviceId,
        isUpdate: "true",
        "Ingress Id": transformedData,
      };

      const response = await axios.post(
        UPDATE_INGRESS_GROUP_CONFIG_DATA,
        payload
      );

      if (response?.status === 200 || response?.statusCode === 200) {
        const editedInterfaces = Object.keys(editedData).join(", ");
        toast.success(`Update successful for interfaces: ${editedInterfaces}`, {
          toastId: "ingress-update-success",
          pauseOnFocusLoss: false,
        });

        fetchIngressGroupConfig(activeTab, "Update");
        setEditedData({});
      } else {
        toast.error(response?.message || "Update failed", {
          toastId: "ingress-update-error",
          pauseOnFocusLoss: false,
        });
      }
    } catch (error) {
      toast.error("Update failed. Please try again.", {
        toastId: "ingress-update-error",
        pauseOnFocusLoss: false,
      });
      console.error("Save error:", error);
    }
  };

  const handleDelete = (index) => {
    const data = {
      deviceId: deviceId,
      id: activeTab,
    };
    const res = axios.delete(GET_INGRESS_GROUP_CONFIG_DATA_ID, {
      data,
    });
    res.then((response) => {
      toast
        .success(response?.message || "Update failed", {
          toastId: "ingress-update-error",
          pauseOnFocusLoss: false,
        })
        .catch((error) => {
          toast.error(error?.message || "Update failed. Please try again.", {
            toastId: "ingress-update-error",
            pauseOnFocusLoss: false,
          });
          console.error(error);
        });
      fetchIngressGroupConfig(activeTab);
    });
  };

  useImperativeHandle(ref, () => ({
    handleSave: handleSave,
    handleReferesh: async () => {
      const defaultConfigData = Array.from({ length: 64 }, (_, i) => ({
        [`IG${i + 1}`]: {},
      })).reduce((acc, curr) => ({ ...acc, ...curr }), {});

      setConfigData(defaultConfigData);
      if (activeTab) {
        await fetchIngressGroupConfig(activeTab);
      }
    },

    handleFirstAPi: async () => {
      fetchIngressGroupConfig("IG1");
    },
    handleDelete: handleDelete,
  }));

  const renderConfigField = useCallback(
    (ingressId, section, fieldId, label, value, type = "text", config = {}) => {
      const getValue = () => {
        if (section === "General Configuration") {
          return editedData[ingressId]?.[fieldId] ?? value;
        }
        return editedData[ingressId]?.[section]?.[fieldId] ?? value;
      };

      if (SWITCH_FIELDS.includes(label)) {
        return (
          <Col md={2}>
            <FormGroup className="p-0">
              <Label for={fieldId} className="text-wrap mb-2">
                {label}
              </Label>
              <div
                className="form-check form-switch"
                style={{ height: "35px", padding: "7px 0" }}
              >
                <Input
                  id={fieldId}
                  type="switch"
                  className="form-check-input"
                  style={{ margin: 0 }}
                  checked={parseInt(getValue()) === 1}
                  onChange={(e) =>
                    handleInputChange(
                      ingressId,
                      section,
                      fieldId,
                      e.target.checked ? "1" : "0"
                    )
                  }
                  aria-label={label}
                />
              </div>
            </FormGroup>
          </Col>
        );
      }
      if (label === "Interface Type") {
        return (
          <Col md={2}>
            <FormGroup className="p-0">
              <Label for={label} className="text-wrap mb-2">
                {label}
              </Label>
              <Input
                type="select"
                value={getValue() || "normal"} // Default to "normal"
                onChange={(event) =>
                  handleInputChange(
                    ingressId,
                    section,
                    fieldId,
                    event.target.value
                  )
                }
              >
                <option value="normal">normal</option>
                <option value="loopback">loopback</option>
                <option value="force_tx">force_tx</option>
                <option value="normal_and_check">normal_and_check</option>
                <option value="tunnel">tunnel</option>
              </Input>
            </FormGroup>
          </Col>
        );
      }

      if (label === "Rule To Action") {
        return (
          <Col md={4}>
            <FormGroup className="p-0">
              <Label for={fieldId} className="text-wrap mb-2">
                {label}
              </Label>
              <RuleToActionEditor
                value={
                  configData[selectedInterfaces]?.[REVERSE_NAME_MAP[section]]?.[
                  "Rule To Action"
                  ]
                }
                onChange={(newValue) =>
                  handleInputChange(ingressId, section, fieldId, newValue)
                }
              />
            </FormGroup>
          </Col>
        );
      }
      return (
        <Col md={2}>
          <FormGroup className="p-0">
            <Label for={fieldId} className="text-wrap mb-2">
              {label === 'Alias' ? (
                <label>
                  {label}
                  <span style={{ color: 'red' }}>&nbsp;*</span>
                </label>
              ) : (
                <label>{label}</label>
              )}
            </Label>
            <Input
              required
              id={fieldId}
              type={type}
              value={getValue()}
              onChange={(e) =>
                handleInputChange(
                  ingressId,
                  section,
                  fieldId,
                  type === "text" ? e.target.value : e.target.value.split(", ")
                )
              }
              onFocus={(e) =>
                type === "number" &&
                e.target.addEventListener("wheel", (e) => e.preventDefault(), {
                  passive: false,
                })
              }
              aria-label={label}
              {...config}

            />
          </FormGroup>
        </Col>
      );
    },
    [editedData]
  );

  const renderConfigSection = useCallback(
    (title, data, ingressId) => {
      const displayTitle = SECTION_NAME_MAP[title] || title;

      const isDeduplicationConfig =
        displayTitle === "Deduplication Configuration";
      const deduplicationEnabled =
        editedData[ingressId]?.["Deduplication Enable"] ??
        configData[ingressId]?.["Deduplication Enable"];
      if (isDeduplicationConfig && parseInt(deduplicationEnabled) !== 1) {
        return null;
      }

      if (displayTitle === "Port List") {
        return (
          <div>
            <Row className="align-items-baseline">
              <Col md={2}>
                <FormGroup className="p-0">
                  <Label for={displayTitle} className="text-wrap mb-2">
                    {displayTitle}
                  </Label>

                  <MultiSelect
                    options={options.sort((a, b) =>
                      a.value.localeCompare(b.value, undefined, {
                        numeric: true,
                      })
                    )}
                    value={selected[ingressId]}
                    onChange={(selected) =>
                      handleMultiSelectChange(ingressId, displayTitle, selected)
                    }
                    labelledBy="Select"
                  />
                </FormGroup>
              </Col>
            </Row>
          </div>
        );
      }
      if (title === "topLevel") {
        return (
          <Row className="align-items-baseline">
            {Object.entries(data).map(([key, value]) =>
              renderConfigField(
                ingressId,
                "General Configuration",
                key,
                key,
                Array.isArray(value) ? value.join(", ") : String(value)
              )
            )}
          </Row>
        );
      }

      return (
        <div>
          <h6 className="fw-bold">{displayTitle}</h6>
          <Row className="align-items-baseline">
            {Object.entries(data).map(([key, value]) => {
              return renderConfigField(
                ingressId,
                displayTitle,
                key,
                key,
                value === null
                  ? ""
                  : Array.isArray(value)
                    ? value.join(", ")
                    : String(value)
              );
            })}
          </Row>
        </div>
      );
    },
    [renderConfigField, configData, options, selected, editedData]
  );

  const renderInterfaceContent = useCallback(
    (ingressId, config) => {
      if (InterfaceContentloading) {
        return <LoadingState />;
      }

      if (!config || Object.keys(config).length === 0) {
        return <EmptyState message={"No configuration available"} />;
      }

      const topLevelFields = {};
      const nestedSections = {};

      Object.entries(config).forEach(([key, value]) => {
        if (typeof value === "object" && value !== null) {
          nestedSections[key] = value;
        } else {
          topLevelFields[key] = value;
        }
      });

      return (
        <Card>
          <CardBody>
            <Row>
              <Col md={12}>
                {renderConfigSection("topLevel", topLevelFields, ingressId)}
                {Object.entries(nestedSections).map(
                  ([sectionKey, sectionData]) => (
                    <React.Fragment key={sectionKey}>
                      {renderConfigSection(sectionKey, sectionData, ingressId)}
                      <hr className="p-1 m-0" />
                    </React.Fragment>
                  )
                )}
              </Col>
            </Row>
          </CardBody>
        </Card>
      );
    },
    [renderConfigSection, InterfaceContentloading]
  );

  const handleSelectAction = (key) => {
    setActiveTab(key);
    fetchIngressGroupConfig(key);
  };

  const renderTabs = useMemo(() => {
    const styles = `
      .tabs-container {
        position: sticky;
        top: 0;
        background: white;
        z-index: 1000;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }
      .interface-dropdown {
        position: relative;
      }
      .interface-dropdown .dropdown-menu {
        position: absolute !important;
        margin-top: 10px;
        margin-left:-15px;
        left: 0;
        max-height: 300px;
        overflow-y: auto;
        z-index: 1050 !important;
      }
      .tab-content {
        margin-top: 10px;
        position: relative;
        z-index: 1;
      }
    `;

    return (
      <div className="tabs-container">
        <style>{styles}</style>
        <Nav
          tabs
          style={{ flexWrap: "nowrap", display: "flex", alignItems: "center" }}
          role="tablist"
        >
          <Input
            type="select"
            onChange={(e) => handleSelectAction(e.target.value)}
            value={activeTab || ""}
          >
            <option value="" disabled hidden>
              Select an Ingress Group
            </option>
            {Object.keys(configData).map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </Input>
        </Nav>
      </div>
    );
  }, [
    selectedInterfaces,
    activeTab,
    editedData,
    configData,
    toggleTab,
    handleCloseTab,
  ]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      {!props?.activeTab && renderTabs}
      {InterfaceContentloading ? (
        <LoadingState />
      ) : selectedInterfaces ? (
        renderInterfaceContent(
          selectedInterfaces,
          configData[selectedInterfaces] || {}
        )
      ) : (
        <EmptyState />
      )}
    </div>
  );
});

export default IngressGroupConfig;
