import React, { useState, useEffect, useMemo } from "react";
import {
  Input,
  Button,
  Spinner,
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  UncontrolledTooltip,
  FormFeedback,
} from "reactstrap";
import { toast } from "react-toastify";
import SimpleBar from "simplebar-react";
import "react-toastify/dist/ReactToastify.css";
import "simplebar-react/dist/simplebar.min.css";
import axios from "axios";
import { RiSaveLine } from "react-icons/ri";
import { RiBrush2Line } from "react-icons/ri";
import Select from "react-select";
import {
  buttonStyles,
  EditButton,
} from "../../../../../DeviceManagement/Pro/CommonStyle";
import {
  GET_ACL_GROUP_RULE,
  PRO_ADD_ACL_RULE_URL,
  PRO_UPDATE_ACL_RULE_URL,
} from "../../../../../../helpers/url_helper";
import { RULE_TYPE_FIELDS, RULE_TYPES } from "../../../../../../common/locale";

const RuleConfigForm = ({
  deviceId,
  groupid,
  selectedRule,
  newRule,
  updateRuleList,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [ruleType, setRuleType] = useState(selectedRule || "");
  const [ruleId, setRuleId] = useState(newRule);
  const [formData, setFormData] = useState({});
  const [initialFormData, setInitialFormData] = useState({});
  const [isEdit, setIsEdit] = useState(!!selectedRule);
  const [showForm, setShowForm] = useState(true);
  const [selectedRuleTypes, setSelectedRuleTypes] = useState([]);
  const [combinedRules, setCombinedRules] = useState([]);

  useEffect(() => {
    if (selectedRule && selectedRule.ruleType) {
      if (selectedRule.ruleType === "combined") {
        setRuleType("combined");
        setRuleId(selectedRule.index.toString());

        // Directly handle ruleCfg as an array if valid
        const existingRules = Array.isArray(selectedRule.ruleCfg)
          ? selectedRule.ruleCfg
          : Object.values(selectedRule.ruleCfg) || [];

        setCombinedRules(existingRules);

        const types = existingRules.map((rule) => ({
          value: rule["Rule Type"] || rule["rule_type"],
          label:
            RULE_TYPES.find(
              (t) => t.value === (rule["Rule Type"] || rule["rule_type"]) // Handle both keys
            )?.label || "",
        }));

        setSelectedRuleTypes(types);

        if (existingRules.length > 0) {
          setFormData(
            existingRules[existingRules.length - 1]["Rule Cfg"] ||
              existingRules[existingRules.length - 1]["rule_cfg"] ||
              {}
          );
          setInitialFormData(
            existingRules[existingRules.length - 1]["Rule Cfg"] ||
              existingRules[existingRules.length - 1]["rule_cfg"] ||
              {}
          );
        }
      } else {
        setRuleType(selectedRule.ruleType);
        setRuleId(selectedRule.index.toString());
        const ruleConfig = {};
        if (selectedRule.ruleCfg && typeof selectedRule.ruleCfg === "object") {
          Object.entries(selectedRule.ruleCfg).forEach(([key, value]) => {
            const field = RULE_TYPE_FIELDS[selectedRule.ruleType]?.find(
              (f) => f.name === key
            );
            if (field) {
              ruleConfig[key] =
                value === null || value === undefined || value === ""
                  ? ""
                  : field.type === "number"
                  ? Number(value)
                  : value;
            }
          });
        }

        setFormData(ruleConfig);
        setInitialFormData(ruleConfig);
      }

      setIsEdit(true);
      setShowForm(true);
    } else {
      setRuleType("");
      setRuleId(newRule);
      setFormData({});
      setInitialFormData({});
      setCombinedRules([]);
      setSelectedRuleTypes([]);
      setIsEdit(false);
      setShowForm(true);
    }
  }, [selectedRule, newRule]);

  useEffect(() => {
    if (!isEdit && isDone && newRule !== "new") {
      const payload = {
        deviceId: deviceId,
        group: groupid,
        id: newRule,
      };

      axios
        .post(GET_ACL_GROUP_RULE, payload)
        .then((response) => {
          let ruleData = response.AclGroups[groupid].Rules[newRule];
          let temp = ruleData?.["Rule Cfg"] || ruleData?.["rule_cfg"];
          const selectedRule = {
            index: parseInt(newRule),
            ruleType: ruleData?.["Rule Type"] || ruleData?.["rule_cfg"] || "",
            ruleCfg: {
              ...(temp || {}),
            },
          };
          setIsDone(false);
          updateRuleList(newRule, selectedRule);
        })
        .catch((error) => {
          const errorMessage =
            error?.response?.data?.message ||
            error?.message ||
            "Failed to load rules";
          toast.error(errorMessage);
        });
    }
  }, [deviceId, newRule, updateRuleList, groupid, isEdit]);

  const handleResetType = (typeValue) => {
    const fieldsToReset = RULE_TYPE_FIELDS[typeValue] || [];
    const fieldNames = fieldsToReset.map((field) => field.name);
    const newFormData = { ...formData };
    fieldNames.forEach((fieldName) => {
      delete newFormData[fieldName];
    });
    setFormData(newFormData);
  };

  const handleGlobalReset = () => {
    setFormData({});
    if (ruleType === "combined") {
      setCombinedRules([]);
      setSelectedRuleTypes([]);
    }
  };

  const RULE_TYPE_OPTIONS = useMemo(
    () =>
      RULE_TYPES.map((type) => ({
        value: type.value,
        label: type.label,
      })),
    []
  );

  const handleRuleTypeChange = (e) => {
    if (!isEdit) {
      const newType = e.target.value;
      setRuleType(newType);
      setFormData({});

      if (newType === "combined") {
        setSelectedRuleTypes([]);
        setCombinedRules([]);
      }
    }
  };

  const handleCombinedTypeChange = (selected) => {
    setSelectedRuleTypes(selected || []);
  };

  const handleInputChange = (field, value) => {
    const fieldDef = RULE_TYPE_FIELDS[ruleType]?.find((f) => f.name === field);
    let processedValue = value;

    if (fieldDef && fieldDef.type === "number") {
      processedValue =
        value === ""
          ? ""
          : Math.min(
              Math.max(Number(value), fieldDef.min || 0),
              fieldDef.max || Infinity
            );
    }

    setFormData((prev) => ({
      ...prev,
      [field]: processedValue,
    }));
  };

  const hasChanges = () => {
    if (!isEdit) return true;
    return JSON.stringify(formData) !== JSON.stringify(initialFormData);
  };

  const isFormValid = () => {
    if (!ruleId.trim()) return false;

    if (ruleType === "combined") {
      if (!selectedRuleTypes.length) return false;
      return hasFormData(formData);
    }
    return hasFormData(formData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!ruleId.trim()) {
      toast.error("Please enter a Rule ID");
      return;
    }

    if (ruleType === "combined" && !selectedRuleTypes.length) {
      toast.error("Please select at least one rule type");
      return;
    }

    setIsLoading(true);
    try {
      let payload;

      if (ruleType === "combined") {
        const currentTypeData =
          selectedRuleTypes.length > 0
            ? {
                "Rule Cfg": formData,
                "Rule Type":
                  selectedRuleTypes[selectedRuleTypes.length - 1].value,
              }
            : null;

        const finalRules = currentTypeData
          ? [...combinedRules, currentTypeData]
          : combinedRules;

        payload = {
          deviceId,
          isUpdate: isEdit ? "true" : "false",
          AclGroups: {
            [groupid]: {
              Rules: {
                [ruleId]: {
                  "Rule Cfg": finalRules,
                  "Rule Type": "combined",
                },
              },
            },
          },
        };
      } else {
        payload = {
          deviceId,
          isUpdate: isEdit ? "true" : "false",
          AclGroups: {
            [groupid]: {
              Rules: {
                [ruleId]: {
                  "Rule Cfg": formData,
                  "Rule Type": ruleType,
                },
              },
            },
          },
        };
      }

      const url = isEdit ? PRO_UPDATE_ACL_RULE_URL : PRO_ADD_ACL_RULE_URL;
      const response = await axios.post(url, payload);

      if (response?.statusCode === 200) {
        toast.success(
          response?.message ||
            `Rule ${isEdit ? "updated" : "added"} successfully`
        );
      } else {
        toast.error(
          response?.message || `Failed to ${isEdit ? "update" : "add"} rule`
        );
      }
    } catch (error) {
      toast.error(`Failed to ${isEdit ? "update" : "add"} rule`);
    } finally {
      setIsLoading(false);
    }
  };

  const hasFormData = (data) => {
    return (
      Object.keys(data).length > 0 &&
      Object.values(data).some((value) => value !== "")
    );
  };

  const hasTypeFormData = (typeValue) => {
    const fieldsToCheck = RULE_TYPE_FIELDS[typeValue] || [];
    const fieldNames = fieldsToCheck.map((field) => field.name);

    return fieldNames.some((fieldName) => {
      const value = formData[fieldName];
      return value !== undefined && value !== "";
    });
  };

  const renderFormFields = () => {
    if (ruleType === "combined") {
      return (
        <>
          {selectedRuleTypes.map((type, index) => (
            <div key={index} className="position-relative border p-3 mb-3 mt-3">
              <div
                style={{
                  position: "absolute",
                  top: "-12px",
                  left: "10px",
                  background: "white",
                  padding: "0 5px",
                }}
              >
                <span
                  style={{
                    color: "#0d6efd",
                    fontWeight: "500",
                  }}
                >
                  <strong>{type.label}</strong>
                </span>
              </div>
              <div
                style={{
                  position: "absolute",
                  top: "-12px",
                  right: "10px",
                  background: "white",
                  padding: "0 5px",
                }}
              >
                <Button
                  id={`resetBtn${index}`}
                  onClick={() => handleResetType(type.value)}
                  disabled={!hasTypeFormData(type.value)}
                  style={{
                    ...buttonStyles.base,
                    background: "#fff3cd",
                    border: "1px solid #ffc107",
                    color: "#ffc107",
                    opacity: !hasTypeFormData(type.value) ? 0.6 : 1,
                  }}
                >
                  <RiBrush2Line style={{ fontSize: "14px" }} />
                </Button>
                <UncontrolledTooltip
                  placement="bottom"
                  target={`resetBtn${index}`}
                >
                  Reset {type.label} Fields
                </UncontrolledTooltip>
              </div>

              {renderTypeSpecificFields(type.value)}
            </div>
          ))}

          {combinedRules.length > 0 && (
            <div className="mt-4">
              {combinedRules.map((rule, index) => (
                <div key={index} className="position-relative border p-3 mb-2">
                  <div
                    style={{
                      position: "absolute",
                      top: "-12px",
                      left: "10px",
                      background: "white",
                      padding: "0 5px",
                    }}
                  >
                    <span
                      style={{
                        color: "#0d6efd",
                        fontWeight: "500",
                      }}
                    >
                      {
                        RULE_TYPES.find(
                          (t) =>
                            t.value === rule["Rule Type"] || rule["rule_type"]
                        )?.label
                      }
                    </span>
                  </div>
                  <pre>{JSON.stringify(rule["Rule Cfg"], null, 2)}</pre>
                </div>
              ))}
            </div>
          )}
        </>
      );
    }

    return <div>{renderTypeSpecificFields(ruleType)}</div>;
  };

  const renderTypeSpecificFields = (type) => {
    const fields = RULE_TYPE_FIELDS[type];
    if (!fields) return null;

    return (
      <Row>
        {fields.map((field) => (
          <Col md={3} key={field.name} className="mb-1">
            <FormGroup>
              <Label>{field.name}</Label>
              {field.type === "select" ? (
                <Input
                  type="select"
                  disabled={isEdit}
                  value={formData[field.name] || ""}
                  onChange={(e) =>
                    handleInputChange(field.name, e.target.value)
                  }
                >
                  <option value="">Select {field.name}</option>
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Input>
              ) : (
                <Input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formData[field.name] ?? ""}
                  disabled={isEdit}
                  onChange={(e) =>
                    handleInputChange(field.name, e.target.value)
                  }
                  min={field.min}
                  max={field.max}
                  onFocus={(e) =>
                    e.target.addEventListener(
                      "wheel",
                      function (e) {
                        e.preventDefault();
                      },
                      { passive: false }
                    )
                  }
                  invalid={
                    field.type === "number" &&
                    formData[field.name] !== "" &&
                    (formData[field.name] < field.min ||
                      formData[field.name] > field.max)
                  }
                />
              )}
              {field.type === "number" && (
                <FormFeedback>
                  Value must be between {field.min} and {field.max}
                </FormFeedback>
              )}
            </FormGroup>
          </Col>
        ))}
      </Row>
    );
  };

  return (
    <>
      {" "}
      <div className="p-1 d-flex flex-row   justify-content-between">
        <div>
          {" "}
          <strong>Rule Configuration:</strong>
        </div>
        <div className="p-1 d-flex flex-row justify-content-between">
          <Button
            style={{ ...EditButton }}
            onClick={() => {
              setIsEdit(false);
            }}
          >
            <i className="ri-edit-line" />
          </Button>
        </div>
      </div>
      <div>
        {showForm && (
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={3}>
                <FormGroup>
                  <Label>Rule ID</Label>
                  <Input
                    type="text"
                    value={ruleId}
                    onChange={(e) => setRuleId(e.target.value)}
                    required
                    placeholder="Enter Rule ID"
                    disabled={isEdit}
                  />
                </FormGroup>
              </Col>
              <Col md={3}>
                <FormGroup>
                  <Label>Rule Type</Label>
                  <Input
                    type="select"
                    value={ruleType}
                    onChange={handleRuleTypeChange}
                    required
                    disabled={isEdit}
                  >
                    {RULE_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </Input>
                </FormGroup>
              </Col>

              {ruleType === "combined" && (
                <Col md={4}>
                  <FormGroup>
                    <Label>Select Rule Types</Label>
                    <Select
                      disabled={isEdit}
                      isMulti
                      value={selectedRuleTypes}
                      options={RULE_TYPE_OPTIONS.filter(
                        (opt) => opt.value !== "combined"
                      )}
                      onChange={handleCombinedTypeChange}
                      className="basic-multi-select"
                      classNamePrefix="select"
                    />
                  </FormGroup>
                </Col>
              )}
              <Col md={2} className="hstack gap-2">
                <Button
                  id={isEdit ? "updateRuleBtn" : "saveRuleBtn"}
                  onClick={handleSubmit}
                  disabled={
                    isLoading || (isEdit && !hasChanges()) || !isFormValid()
                  }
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
                    opacity:
                      isLoading || (isEdit && !hasChanges()) || !isFormValid()
                        ? 0.6
                        : 1,
                  }}
                >
                  {isLoading ? (
                    <Spinner
                      size="sm"
                      style={{ width: "14px", height: "14px" }}
                    />
                  ) : (
                    <RiSaveLine style={{ fontSize: "14px" }} />
                  )}
                </Button>
                <UncontrolledTooltip
                  placement="bottom"
                  target={isEdit ? "updateRuleBtn" : "saveRuleBtn"}
                >
                  {isEdit ? "Update Rule" : "Save Rule"}
                </UncontrolledTooltip>
                <Button
                  id="globalResetBtn"
                  onClick={handleGlobalReset}
                  disabled={
                    !hasFormData(formData) &&
                    (!ruleType === "combined" || combinedRules.length === 0)
                  }
                  style={{
                    width: "28px",
                    height: "28px",
                    padding: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "4px",
                    background: "#fff3cd",
                    border: "1px solid #ffc107",
                    color: "#ffc107",
                    opacity:
                      !hasFormData(formData) &&
                      (!ruleType === "combined" || combinedRules.length === 0)
                        ? 0.6
                        : 1,
                  }}
                >
                  <RiBrush2Line style={{ fontSize: "14px" }} />
                </Button>
                <UncontrolledTooltip placement="bottom" target="globalResetBtn">
                  Reset All Fields
                </UncontrolledTooltip>
              </Col>
            </Row>
            {renderFormFields()}
          </Form>
        )}
      </div>
    </>
  );
};

export default RuleConfigForm;
