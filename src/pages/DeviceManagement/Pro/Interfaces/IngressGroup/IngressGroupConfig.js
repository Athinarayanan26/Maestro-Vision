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
  reverseNameMap,
  sectionNameMap,
} from "../../../../../locales/locale";

const IngressGroupConfig = forwardRef(function IngressGroupConfig(props, ref) {
  const { id: deviceId } = useParams();
  const [loading, setLoading] = useState(false);
  const [InterfaceContentloading, setInterfaceContentloading] = useState(false);
  const [configData, setConfigData] = useState({});
  const [selectedInterfaces, setSelectedInterfaces] = useState([]);
  const [activeTab, setActiveTab] = useState("");
  const [editedData, setEditedData] = useState({});

  // Initialize config data and fetch from API
  useEffect(() => {
    // First, set the default configuration structure
    const defaultConfigData = Array.from({ length: 64 }, (_, i) => ({
      [`IG${i + 1}`]: {},
    })).reduce((acc, curr) => ({ ...acc, ...curr }), {});

    setConfigData(defaultConfigData);
  }, []);

  const fetchIngressGroupConfig = async (ingressId) => {
    // Avoid duplicate API call if ingressId is already selected
    if (selectedInterfaces.includes(ingressId)) {
      return;
    }
    setInterfaceContentloading(true);
    let payload = {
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
          [ingressId]: newConfig, // Merge the new data
        }));

        setSelectedInterfaces((prev) => [...prev, ingressId]); // Add to selected
        setActiveTab(ingressId);
      }

      setEditedData({}); // Reset edited values on refresh
    } catch (error) {
      console.error(error);
      setInterfaceContentloading(false);
    } finally {
      setInterfaceContentloading(false);
    }
  };

  const handleInterfaceSelect = (ingressId) => {
    fetchIngressGroupConfig(ingressId);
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
      } else {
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
      }
    });
  }, []);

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
              reverseNameMap[sectionName] || sectionName
            ] = sectionData;
          });
        });

        const payload = {
          deviceId,
          isUpdate: "true",
          ["Ingress Id"]: transformedData,
        };

        const response = await axios.post(
          UPDATE_INGRESS_GROUP_CONFIG_DATA,
          payload
        );

        if (response?.statusCode === 200) {
          const editedInterfaces = Object.keys(editedData).join(", ");
          toast.success(
            `Update successful for interfaces: ${editedInterfaces}`,
            {
              toastId: "ingress-update-success",
              pauseOnFocusLoss: false,
            }
          );
          setEditedData({});
        } else {
          toast.error(response?.message || "Update failed", {
            toastId: "ingress-update-error",
            pauseOnFocusLoss: false,
          });
        }
      } catch (error) {
        toast.error("Update failed", {
          toastId: "ingress-update-error",
          pauseOnFocusLoss: false,
        });
        console.error("Save error:", error);
      }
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

      if (
        [
          "Admin Status",
          "Deduplication Enable",
          "Vid Traf Identification Enable",
        ].includes(label)
      ) {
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
              <Label for={fieldId} className="text-wrap mb-2">
                {label}
              </Label>
              <Input
                id={fieldId}
                type="select"
                value={getValue()}
                onChange={(e) =>
                  handleInputChange(ingressId, section, fieldId, e.target.value)
                }
              >
                {INTERFACE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type.replace(/_/g, " ")}
                  </option>
                ))}
              </Input>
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
              {...config}
            />
          </FormGroup>
        </Col>
      );
    },
    [editedData, handleInputChange]
  );

  const renderConfigSection = useCallback(
    (title, data, ingressId) => {
      if (!data) return null;
      const displayTitle = sectionNameMap[title] || title;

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
            {Object.entries(data).map(([key, value]) =>
              renderConfigField(
                ingressId,
                displayTitle,
                key,
                key,
                value === null
                  ? ""
                  : Array.isArray(value)
                  ? value.join(", ")
                  : String(value)
              )
            )}
          </Row>
        </div>
      );
    },
    [renderConfigField]
  );

  const renderInterfaceContent = useCallback(
    (ingressId, config) => {
      const topLevelFields = {};
      const nestedSections = {};

      Object.entries(config).forEach(([key, value]) => {
        if (typeof value === "object" && value !== null) {
          nestedSections[key] = value;
        } else {
          topLevelFields[key] = value;
        }
      });
      if (InterfaceContentloading) {
        return (
          <div className="text-center">
            <Spinner color="primary" />
          </div>
        );
      }

      return (
        <Card>
          <CardBody>
            <Row>
              <Col md={12}>
                {renderConfigSection("topLevel", topLevelFields, ingressId)}
                <hr className="p-1 m-0" />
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
    [renderConfigSection]
  );

  const renderTabs = useMemo(() => {
    const styles = `
      .tabs-container {
        position: sticky;
        top: 0;
        background: white;
        z-index: 1000;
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
        >
          {selectedInterfaces.map((ingressId) => (
            <NavItem
              key={ingressId}
              className="position-relative interface-dropdown"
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
              >
                <i className="ri-add-line" style={{ fontSize: "16px" }}></i>
              </DropdownToggle>
              <DropdownMenu>
                {Object.keys(configData)
                  .filter((id) => !selectedInterfaces.includes(id))
                  .map((id) => (
                    <DropdownItem
                      key={id}
                      onClick={() => handleInterfaceSelect(id)}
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
    handleInterfaceSelect,
  ]);

  if (loading) {
    return (
      <div className="text-center">
        <Spinner color="primary" />
      </div>
    );
  }

  return (
    <div>
      {renderTabs}
      <TabContent activeTab={activeTab}>
        {selectedInterfaces.length > 0 ? (
          selectedInterfaces.map((ingressId) => (
            <TabPane key={ingressId} tabId={ingressId}>
              {renderInterfaceContent(ingressId, configData[ingressId] || {})}
            </TabPane>
          ))
        ) : (
          <TabPane tabId="">
            <div className="text-center mt-5 p-5">
              <h4 className="text-muted">
                Select an interface to view configuration
              </h4>
            </div>
          </TabPane>
        )}
      </TabContent>
    </div>
  );
});

export default IngressGroupConfig;
