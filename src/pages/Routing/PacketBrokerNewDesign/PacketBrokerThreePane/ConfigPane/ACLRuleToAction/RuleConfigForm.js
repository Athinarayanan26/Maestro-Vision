import React, { useState, useEffect, useMemo, useRef } from "react";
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
import "react-toastify/dist/ReactToastify.css";
import "simplebar-react/dist/simplebar.min.css";
import axios from "axios";
import { RiSaveLine } from "react-icons/ri";
import { RiBrush2Line } from "react-icons/ri";
import Select from "react-select";
import {
  buttonStyles,
  EditButton,
  DeleteButton,
} from "../../../../../DeviceManagement/Pro/CommonStyle";
import {
  GET_ACL_GROUP_RULE,
  PRO_ADD_ACL_RULE_URL,
  PRO_DELETE_ACL_RULE_URL,
  PRO_UPDATE_ACL_RULE_URL,
} from "../../../../../../helpers/url_helper";
import { RULE_TYPE_FIELDS, RULE_TYPES } from "../../../../../../common/locale";
import { LoadingState } from "../../../../../DeviceManagement/Pro/Interfaces/IngressGroup/IngressCommon";
import { MultiSelect } from "react-multi-select-component";
import ToggleSwitch from "../../../../../DeviceManagement/Pro/LoadBalance/ToggleSwitch";

const RuleConfigForm = ({
  deviceId,
  groupid,
  selectedRule,
  newRule,
  isNew,
  updateRuleList,
  onSubmit,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isRuleLoading, setRuleIsLoading] = useState(false);
  const [ruleType, setRuleType] = useState(selectedRule || "");
  const [ruleId, setRuleId] = useState(newRule);
  const [formData, setFormData] = useState({});
  const [initialFormData, setInitialFormData] = useState({});
  const [isEdit, setIsEdit] = useState(false);
  const [showForm, setShowForm] = useState(true);
  const [selectedRuleTypes, setSelectedRuleTypes] = useState([]);
  const [combinedRules, setCombinedRules] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);

  const hasFetched = useRef(false);
  const prevValues = useRef({ deviceId: null, newRule: null, groupid: null });
  

  useEffect(() => {
    if (loading) return;
    if (selectedRule && selectedRule.ruleType) {
      if (selectedRule.ruleType === "combined") {
        setRuleType("combined");
        setRuleId(selectedRule.index.toString());

        const existingRules = Array.isArray(selectedRule.ruleCfg)
          ? selectedRule.ruleCfg
          : Object.values(selectedRule.ruleCfg) || [];

        setCombinedRules(existingRules);

        const types = existingRules.map((rule) => ({
          value: rule["Rule Type"] || rule["rule_type"],
          label:
            RULE_TYPES.find(
              (t) => t.value === (rule["Rule Type"] || rule["rule_type"])
            )?.label || "",
        }));

        setSelectedRuleTypes(types);
        const transformed = {};
        if (existingRules.length > 0) {
          existingRules.map((item) => {
            const type = item["Rule Type"] || item["rule_type"];
            const cfg = item["Rule Cfg"] || item["rule_cfg"];

            transformed[type] = cfg;
          });

          setFormData(transformed);
          setInitialFormData(transformed);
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

        const formatted = {
          [selectedRule.ruleType]: ruleConfig,
        };

        if (selectedRule.ruleType === "tcpflag") {
          const temp = selectedRule.ruleCfg.Flags.map((i) => ({
            label: i,
            value: i,
          }));
          setSelected(temp);
        }

        setFormData(formatted);
        setInitialFormData(formatted);
      }
      console.log("1");

      // setIsEdit(true);
      setShowForm(true);
    } else {
      setRuleType("");
      setRuleId(newRule !== "new" ? newRule : "");
      setFormData({});
      setInitialFormData({});
      setCombinedRules([]);
      setSelectedRuleTypes([]);
      // setIsEdit(false);
      console.log("2");

      setShowForm(true);
    }
  }, [selectedRule, newRule]);

  useEffect(() => {
    if (loading) return;
    if (!isEdit && !isNew && newRule !== "new") {
      // setIsEdit(true);
      setIsEdit(false);
    } else {
      setIsEdit(false);
      setFormData({});
      setInitialFormData({});
      setCombinedRules([]);
      setSelectedRuleTypes([]);
    }
  }, []);


  useEffect(() => {
    const valuesChanged =
      prevValues.current.deviceId !== deviceId ||
      prevValues.current.newRule !== newRule ||
      prevValues.current.groupid !== groupid;
  
    if (loading ||
      isRuleLoading ||
      isNew ||
      !newRule ||
      newRule === "new" ||
      !valuesChanged ||
      hasFetched.current
    ) {
      return;
    }
  
    prevValues.current = { deviceId, newRule, groupid };
    hasFetched.current = true;
  
    handleReload();
  }, [deviceId, newRule, groupid]);

  useEffect(() => {
    hasFetched.current = false;
  }, [newRule]);
  
  const handleResetType = (typeValue) => {
    const fieldsToReset = RULE_TYPE_FIELDS[typeValue] || [];
    const newFormData = { ...formData };
    newFormData[typeValue] = fieldsToReset;
    setFormData(newFormData);
  };

  const handleGlobalReset = () => {
    setFormData({});
    if (ruleType === "combined") {
      setCombinedRules([]);
      setSelectedRuleTypes([]);
    } else if (ruleType === "tcpflag") {
      setSelected([]);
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
      const newFormData = {};
      newFormData[newType] = {};
      setFormData(newFormData);

      if (newType === "combined") {
        setSelectedRuleTypes([]);
        setCombinedRules([]);
      }
    }
  };

  const handleCombinedTypeChange = (selected) => {
    if (!selected) return;

    let newFormData = { ...formData };

    if (selected.length < selectedRuleTypes.length) {
      // A type was removed
      const removedTypes = selectedRuleTypes
        .filter((prev) => !selected.find((sel) => sel.value === prev.value))
        .map((type) => type.value);

      removedTypes.forEach((type) => {
        delete newFormData[type];
      });
    } else {
      // A type was added
      const lastSelected = selected[selected.length - 1];
      const type = lastSelected.value;

      newFormData[type] = {};
    }

    setFormData(newFormData);
    setSelectedRuleTypes(selected);
  };

  const handleInputChange = (field, ruleType, value) => {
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
    } else if (fieldDef && fieldDef.type === "multi") {
      processedValue = Array.isArray(value) ? value.map((v) => v.value) : [];
    }

    setFormData((prev) => ({
      ...prev,
      [ruleType]: {
        ...prev[ruleType],
        [field]: processedValue,
      },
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

    if (ruleType === "tcpflag" && !selectedRuleTypes.length) {
      formData[ruleType]["Any Length Enable"] =
        formData[ruleType]["Any Length Enable"] ?? 0;
      console.log("value", formData[ruleType]["Any Length Enable"]);
    }

    if (ruleType === "combined" && !selectedRuleTypes.length) {
      toast.error("Please select at least one rule type");
      return;
    }

    setIsLoading(true);
    try {
      let payload;

      if (ruleType === "combined") {
        const lastFormEntry = Object.keys(formData).filter(
          (i) => i !== "combined"
        );

        let currentTypeData = [];
        if (lastFormEntry.length > 1) {
          lastFormEntry.map((item) => {
            if (item === "tcpflag") {
              formData[item]["Any Length Enable"] =
                formData[item]["Any Length Enable"] ?? 0;
              console.log("combined", formData[item]["Any Length Enable"]);
            }
            currentTypeData.push({
              "Rule Cfg": formData[item],
              "Rule Type": item,
            });
          });
        } else {
          currentTypeData = {
            "Rule Cfg": formData[lastFormEntry[0]],
            "Rule Type": lastFormEntry[0],
          };
        }
        const finalRules = currentTypeData ? [currentTypeData] : combinedRules;

        payload = {
          deviceId,
          isUpdate: !isNew ? "true" : "false",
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
          isUpdate: !isNew ? "true" : "false",
          AclGroups: {
            [groupid]: {
              Rules: {
                [ruleId]: {
                  "Rule Cfg": formData[ruleType],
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
        onSubmit && onSubmit(groupid);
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
      console.error(error);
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

  const handleReload = () => {
    const payload = {
      deviceId: deviceId,
      group: groupid,
      id: newRule,
    };
    setRuleIsLoading(true);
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
        updateRuleList(newRule, selectedRule);
      })
      .catch((error) => {
        updateRuleList(newRule, {
          index: parseInt(newRule),
          ruleType: "",
          ruleCfg: {},
        });

        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          "Failed to load rules";
        toast.error(errorMessage);
      })
      .finally(() => {
        setRuleIsLoading(false);
      });
  };

  const handleDelete = async (index) => {
    const data = {
      deviceId: deviceId,
      group: groupid,
      index,
    };
    try {
      setIsLoading(true);
      const response = await axios.delete(PRO_DELETE_ACL_RULE_URL, {
        data,
      });
      if (response?.statusCode === 200) {
        toast.success(response?.message || "Rule deleted successfully");
        onSubmit && onSubmit(groupid);
      } else {
        toast.error(response?.message || "Failed to delete rule");
      }
    } catch (error) {
      toast.error("Failed to delete rule");
    } finally {
      setIsLoading(false);
    }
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
                <span style={{ color: "#0d6efd", fontWeight: "500" }}>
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
                  disabled={isEdit}
                  style={{
                    ...buttonStyles.base,
                    background: "#fff3cd",
                    border: "1px solid #ffc107",
                    color: "#ffc107",
                    opacity: isEdit ? 0.6 : 1,
                  }}
                  data-toggle="tooltip"
                  data-placement="left"
                  title={`Reset Fields`}
                >
                  <RiBrush2Line style={{ fontSize: "14px" }} />
                </Button>
              </div>
              {renderTypeSpecificFields(type.value)}
            </div>
          ))}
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
              {field.type === "multi" ? (
                <MultiSelect
                  options={field.options}
                  value={selected}
                  onChange={(newSelected) => {
                    handleInputChange(field.name, type, newSelected);
                    setSelected(newSelected);
                  }}
                  isCreatable={true}
                />
              ) : field.type === "select" ? (
                <Input
                  type="select"
                  disabled={isEdit}
                  value={formData?.[type]?.[field.name] || ""}
                  onChange={(e) =>
                    handleInputChange(field.name, type, e.target.value)
                  }
                >
                  <option value="">Select {field.name}</option>
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Input>
              ) : field.type === "switch" ? (
                <ToggleSwitch
                  name={field.name}
                  isEnabled={formData?.[type]?.[field.name]}
                  onToggle={(value) => {
                    handleInputChange(field.name, type, value);
                  }}
                  isDisabled={isEdit}
                />
              ) : (
                <Input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formData?.[type]?.[field.name] ?? ""}
                  disabled={isEdit}
                  onChange={(e) =>
                    handleInputChange(field.name, type, e.target.value)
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
                    formData?.[type]?.[field.name] !== undefined &&
                    formData[type][field.name] !== "" &&
                    (formData[type][field.name] < field.min ||
                      formData[type][field.name] > field.max)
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

  if (isRuleLoading) {
    return <LoadingState />;
  }

  return (
    <>
      <div className="p-1 d-flex flex-row justify-content-between">
        <div>
          <strong>Rule Configuration:</strong>
        </div>
        <div className="p-1 d-flex flex-row gap-1 justify-content-between">
          <Button
            id={isEdit ? "updateRuleBtn" : "saveRuleBtn"}
            onClick={handleSubmit}
            data-toggle="tooltip"
            data-placement="left"
            title={isEdit ? "Update Rule" : "Save Rule"}
            disabled={isLoading || (isEdit && !hasChanges()) || !isFormValid()}
            style={{
              width: "30px",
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
              <Spinner size="sm" style={{ width: "14px", height: "14px" }} />
            ) : (
              <RiSaveLine style={{ fontSize: "14px" }} />
            )}
          </Button>

          <Button
            id="globalResetBtn"
            data-toggle="tooltip"
            data-placement="left"
            title="Reset All Fields"
            onClick={handleGlobalReset}
            disabled={
              !hasFormData(formData) ||
              (isEdit &&
                (!ruleType === "combined" || combinedRules.length === 0))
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
                !hasFormData(formData) ||
                (isEdit &&
                  (!ruleType === "combined" || combinedRules.length === 0))
                  ? 0.6
                  : 1,
            }}
          >
            <RiBrush2Line style={{ fontSize: "14px" }} />
          </Button>

          {!isNew && (
            <>
              {" "}
              <Button
                data-toggle="tooltip"
                data-placement="left"
                title="Delete current rule"
                style={{ ...DeleteButton, width: "28px", height: "28px" }}
                disabled={
                  isEdit &&
                  (!ruleType === "combined" || combinedRules.length === 0)
                }
                onClick={() => handleDelete(newRule)}
              >
                <i
                  className="ri-delete-bin-line"
                  style={{ fontSize: "14px" }}
                />
              </Button>
              {/* <Button
                style={{ ...EditButton, width: "28px", height: "28px" }}
                onClick={() => {
                  setIsEdit(!isEdit);
                }}
              >
                <i className="ri-edit-line" />
              </Button> */}
            </>
          )}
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
                      // disabled={isEdit}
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
            </Row>
            {renderFormFields()}
          </Form>
        )}
      </div>
    </>
  );
};

export default RuleConfigForm;
