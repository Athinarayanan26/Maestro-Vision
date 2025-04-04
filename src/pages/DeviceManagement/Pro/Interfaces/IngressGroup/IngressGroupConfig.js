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
  Spinner,
  Input,
  FormGroup,
  Label,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Button,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from "reactstrap";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  GET_INGRESS_GROUP_CONFIG_DATA_ID,
  UPDATE_INGRESS_GROUP_CONFIG_DATA,
} from "../../../../../helpers/url_helper";
import classnames from "classnames";
import {
  INTERFACE_TYPES,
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
  const { id: deviceId } = useParams();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [InterfaceContentloading, setInterfaceContentloading] = useState(false);
  const [configData, setConfigData] = useState({});
  const [selectedInterfaces, setSelectedInterfaces] = useState([]);
  const [activeTab, setActiveTab] = useState("");
  const [editedData, setEditedData] = useState({});
  const [selected, setSelected] = useState([]);

  const { pro_getsflowconfig } = useSelector((state) => ({
    pro_getsflowconfig: state?.AdvancedPP_reducer?.pro_getsflowconfig,
  }));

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
    const hasExistingConfig =
      configData[ingressId] && Object.keys(configData[ingressId]).length > 0;
    if (!type) {
      if (
        (selectedInterfaces.includes(ingressId) && hasExistingConfig) ||
        InterfaceContentloading
      ) {
        return;
      }
      setInterfaceContentloading(true);
    }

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

        !type && setSelectedInterfaces((prev) => [...prev, ingressId]);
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

      setSelectedInterfaces((prev) => prev.filter((id) => id !== ingressId));
      setEditedData((prev) => {
        const newEditedData = { ...prev };
        delete newEditedData[ingressId];
        return newEditedData;
      });

      if (activeTab === ingressId) {
        setActiveTab(
          (prev) => selectedInterfaces.find((id) => id !== ingressId) || ""
        );
      }
    },
    [activeTab, selectedInterfaces]
  );

  const handleInputChange = useCallback((ingressId, section, field, value) => {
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
  }, []);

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

  useImperativeHandle(ref, () => ({
    handleSave: async () => {
      try {
        if (Object.keys(editedData).length === 0) {
          toast.info("No changes to save");
          return;
        }

        const transformedData = {};
        Object.entries(editedData).forEach(([ingressId, sections]) => {
          transformedData[ingressId] = {};
          Object.entries(sections).forEach(([sectionName, sectionData]) => {
            transformedData[ingressId][
              REVERSE_NAME_MAP[sectionName] || sectionName
            ] = sectionData;
          });
        });

//        Object.entries(editedData).forEach(([ingressId, sections]) => {
//          transformedData[ingressId] = {}; // Ensure ingressId exists in transformedData
//
//          Object.entries(sections).forEach(([sectionName, sectionData]) => {
//            const transformedSectionName =
//              REVERSE_NAME_MAP[sectionName] || sectionName;
//
//            // Ensure transformedData[ingressId] and section exists
//            transformedData[ingressId] = transformedData[ingressId] || {};
//            transformedData[ingressId][transformedSectionName] =
//              transformedData[ingressId][transformedSectionName] || {};
//
//            // Convert "Decode Vxlan Port" into an object with key-value pairs (value as number)
//            Object.entries(sectionData).forEach(([field, value]) => {
//              transformedData[ingressId][transformedSectionName][field] =
//                field === "Rule To Action" && typeof value === "string"
//                  ? Object.fromEntries(
//                      value.split(",").map((pair) => {
//                        const [key, val] = pair.split(":").map((v) => v.trim()); // Split & trim
//                        return [key, isNaN(val) ? 0 : Number(val)]; // Convert to number, default 0 if invalid
//                      })
//                    )
//                  : value;
//            });
//
//            // Handle "Decode Vxlan Port" separately as an array of numbers
//            if (
//              sectionName === "Ingress Configuration" &&
//              typeof sectionData["Decode Vxlan Port"] === "string"
//            ) {
//              transformedData[ingressId][transformedSectionName][
//                "Decode Vxlan Port"
//              ] = sectionData["Decode Vxlan Port"]
//                .split(",") // Split by ","
//                .map((v) => Number(v.trim())) // Convert to number
//                .filter((v) => !isNaN(v)); // Remove invalid numbers
//            }
//          });
//        });

        console.log("transformedData", transformedData);

        const payload = {
          deviceId,
          isUpdate: "true",
          ["Ingress Id"]: transformedData,
        };

        const response = await axios.post(
          UPDATE_INGRESS_GROUP_CONFIG_DATA,
          payload
        );

        if (response?.status === 200) {
          const editedInterfaces = Object.keys(editedData).join(", ");
          toast.success(
            `Update successful for interfaces: ${editedInterfaces}`,
            {
              toastId: "ingress-update-success",
              pauseOnFocusLoss: false,
            }
          );

          fetchIngressGroupConfig(activeTab, "Update");
          setEditedData({});
        } else {
          toast.success(response?.message || "Update failed", {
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
    },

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
      if (label == "Interface Type") {
        return (
          <Col md={2}>
            <FormGroup className="p-0">
              <Label for={label} className="text-wrap mb-2">
                {label}
              </Label>
              <Input
                type = "select"
                value={getValue() || "normal"} // Default to "normal"
                onChange={(event) =>
                handleInputChange(ingressId, section, fieldId, event.target.value)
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
                value={getValue()}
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
              {label}
            </Label>
            <Input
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
    [editedData, options]
  );
  const renderConfigSection = useCallback(
    (title, data, ingressId) => {
      if (!data || Object.keys(data).length === 0) return null;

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
            <h6 className="fw-bold">{displayTitle}</h6>
            <Row className="align-items-end">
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
          <div>
            <Row className="align-items-end">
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
          </div>
        );
      }

      return (
        <div>
          <h6 className="fw-bold">{displayTitle}</h6>
          <Row className="align-items-end">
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
    [renderConfigField, configData, editedData]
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
          {selectedInterfaces.map((ingressId) => (
            <NavItem
              key={ingressId}
              className="position-relative interface-dropdown"
              role="presentation"
            >
              <NavLink
                className={classnames({ active: activeTab === ingressId })}
                onClick={() => toggleTab(ingressId)}
                style={{
                  cursor: "pointer",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {editedData[ingressId] && (
                  <span
                    style={{
                      color: "orange",
                      fontSize: "14px",
                      padding: "0px",
                      marginRight: "4px",
                    }}
                    aria-hidden="true"
                  >
                    •
                  </span>
                )}
                {ingressId}
                <Button
                  close
                  size="sm"
                  onClick={(e) => handleCloseTab(ingressId, e)}
                  style={{ fontSize: "8px", marginLeft: "8px", zIndex: 2 }}
                  aria-label={`Close ${ingressId} tab`}
                />
              </NavLink>
            </NavItem>
          ))}
          <NavItem className="interface-dropdown">
            <UncontrolledDropdown>
              <DropdownToggle
                tag="span"
                className="nav-link"
                style={{ cursor: "pointer" }}
                aria-label="Add interface"
              >
                <i className="ri-add-line" style={{ fontSize: "16px" }}></i>
              </DropdownToggle>
              <DropdownMenu>
                {Object.keys(configData)
                  .filter((id) => !selectedInterfaces.includes(id))
                  .map((id) => (
                    <DropdownItem
                      key={id}
                      onClick={() => {
                        fetchIngressGroupConfig(id);
                      }}
                      aria-label={`Add ${id}`}
                    >
                      {id}
                    </DropdownItem>
                  ))}
              </DropdownMenu>
            </UncontrolledDropdown>
          </NavItem>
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
      {renderTabs}
      <TabContent activeTab={activeTab}>
        {selectedInterfaces.length > 0 ? (
          selectedInterfaces.map((ingressId) => (
            <TabPane
              key={ingressId}
              tabId={ingressId}
              aria-labelledby={`tab-${ingressId}`}
            >
              {renderInterfaceContent(ingressId, configData[ingressId] || {})}
            </TabPane>
          ))
        ) : InterfaceContentloading ? (
          <LoadingState />
        ) : (
          <TabPane tabId="">
            <EmptyState />
          </TabPane>
        )}
      </TabContent>
    </div>
  );
});

export default IngressGroupConfig;
