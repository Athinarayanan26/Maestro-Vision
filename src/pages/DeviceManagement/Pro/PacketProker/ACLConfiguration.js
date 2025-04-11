import React, { useState, useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import {
  Card,
  CardTitle,
  CardText,
  CardBody,
  CardHeader,
  Row,
  Col,
  Input,
  UncontrolledTooltip,
} from "reactstrap";
import { systemInfoStyles } from "../CommonStyle";
import {
  getGroupRuleByIdData,
  getGroupRuleData,
} from "../../../../store/actions";
import Loader from "../../../../Components/Common/Loader";
import ACLConfigRuleTabs from "./ACLConfigRuleTabs";
import RuleConfigForm from "../../../Routing/PacketBrokerNewDesign/PacketBrokerThreePane/ConfigPane/ACLRuleToAction/RuleConfigForm";

const ACLConfiguration = () => {
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();

  const [isOpen, setIsOpen] = useState(true);
  const [groupid, setGroupId] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState("");
  const [ruleList, setRuleList] = useState({});
  const [activeRule, setActiveRule] = useState("");
  const [editedTabs, setEditedTabs] = useState({});
  const [selectedRule, setSelectedRule] = useState({});

  const {
    pro_groupLoading,
    pro_getacldata,
    pro_getgroupRuleByIddata,
    pro_getgroupruledata,
  } = useSelector((state) => ({
    pro_groupLoading: state?.AdvancedPP_reducer.pro_groupLoading,
    pro_getacldata: state?.AdvancedPP_reducer?.pro_getacldata,
    pro_getgroupRuleByIddata:
      state?.AdvancedPP_reducer?.pro_getgroupRuleByIddata?.AclGroups || {},
    pro_getgroupruledata:
      state?.AdvancedPP_reducer?.pro_getgroupruledata?.AclGroups || {},
  }));

  useEffect(() => {
    const ACL_id = selectedGroup.replace("Group ", "group_");
    if (pro_getgroupruledata[ACL_id]) {
      const rules = pro_getgroupruledata[ACL_id]?.RuleList || {};
      const ruleKeys = Object.keys(rules);
      setRuleList(rules);
      ruleKeys[0] && handleTabChange(ruleKeys[0]);
    }
  }, [pro_getgroupruledata]);

  useEffect(() => {
    const ACL_id = selectedGroup.replace("Group ", "group_");

    if (pro_getgroupRuleByIddata[ACL_id]) {
      const rules = pro_getgroupRuleByIddata[ACL_id]?.Rules || {};
      const ruleKey = Object.keys(rules);
      let temp = {
        index: ruleKey,
        ruleCfg: rules[ruleKey]?.["Rule Cfg"] || rules[ruleKey]?.["rule_cfg"],
        ruleType:
          rules[ruleKey]?.["Rule Type"] || rules[ruleKey]?.["rule_type"],
      };

      setSelectedRule(temp);
    }
  }, [pro_getgroupRuleByIddata]);

  const DEFAULT_CONFIG_DATA = useMemo(
    () =>
      Array.from({ length: 64 }, (_, i) => ({
        [`Group ${i + 1}`]: {},
      })).reduce((acc, curr) => ({ ...acc, ...curr }), {}),
    []
  );

  const handleGroupEdit = (groupid) => {
    setGroupId(groupid);
  };

  const handleSelectACL = (key) => {
    const ACL_id = key.replace("Group ", "group_");
    if (key.includes("group_")) {
      const temp = key.replace("group_", "Group ");
      setSelectedGroup(temp);
    } else {
      setSelectedGroup(key);
    }
    dispatch(getGroupRuleData({ deviceId, group: ACL_id }));
  };

  // Handle adding a new rule
  const handleAddRule = (newRuleId) => {
    let temp = {
      index: 0,
      ruleCfg: {},
      ruleType: {},
    };

    setRuleList((prev) => ({
      ...prev,
      [newRuleId]: temp,
    }));
    setSelectedRule(temp);
    setIsOpen(true);
    setActiveRule(newRuleId);
  };

  const updateRuleList = (ruleId, updatedData) => {
    setRuleList((prev) => ({
      ...prev,
      [ruleId]: {
        ...prev[ruleId],
        ...updatedData,
      },
    }));
  };

  const handleTabChange = (ruleId) => {
    setActiveRule(ruleId);
    const payload = {
      deviceId: deviceId,
      group: selectedGroup.replace("Group ", "group_"),
      id: ruleId,
    };

    setIsOpen(false);
    // console.log(ruleId !== "new" && Object.keys(ruleList).includes(ruleId));
    if (ruleId !== "new" && Object.keys(ruleList).includes(ruleId)) {
      let temp = {
        index: 0,
        ruleCfg: {},
        ruleType: {},
      };
      setRuleList((prev) => ({
        ...prev,
        [ruleId]: temp,
      }));
    }
    dispatch(getGroupRuleByIdData(payload));
  };

  return (
    <React.Fragment>
      {/* ACL Group Cards */}
      <div
        style={{
          padding: "0px",
          display: "flex",
          flexWrap: "wrap",
          gap: "6px",
        }}
      >
        {!Array.isArray(pro_getacldata) && DEFAULT_CONFIG_DATA
          ? Object.keys(DEFAULT_CONFIG_DATA).map((key, index) => (
              <Card
                key={index}
                style={{
                  width: "14rem",
                  borderRadius: "4px",
                  margin: "3px",
                }}
              >
                <CardHeader style={{ minHeight: "36px", position: "relative" }}>
                  <CardTitle tag="h5" style={{ margin: "0px" }}>
                    {key.replace("_", " ")}
                  </CardTitle>
                  <button
                    id={`editGroup${index}`}
                    style={{
                      ...systemInfoStyles.editButton,
                      position: "absolute",
                      right: "10px",
                      top: "4px",
                    }}
                    onClick={() => handleGroupEdit(key)}
                  >
                    <i className="ri-edit-line" />
                  </button>
                  <UncontrolledTooltip
                    placement="top"
                    target={`editGroup${index}`}
                  >
                    Edit Group
                  </UncontrolledTooltip>
                </CardHeader>
                <CardBody>
                  <CardText>
                    <b>Rules:</b>{" "}
                    {DEFAULT_CONFIG_DATA[key]?.Rules
                      ? Object.keys(DEFAULT_CONFIG_DATA[key]?.Rules).length
                      : 0}
                  </CardText>
                </CardBody>
              </Card>
            ))
          : null}
      </div>

      {/* ACL Selection Dropdown */}
      <Row className="d-flex align-items-center gap-2 p-2 bg-white rounded">
        <Col md={3}>
          <Input
            type="select"
            value={selectedGroup || ""}
            onChange={(e) => handleSelectACL(e.target.value)}
          >
            <option value="" disabled hidden>
              Select an ACL
            </option>
            {Object.keys(DEFAULT_CONFIG_DATA).map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Input>
        </Col>
      </Row>

      {/* Tabs for ACL Rule Config */}
      {pro_groupLoading ? (
        <Loader />
      ) : selectedGroup !== "" ? (
        <ACLConfigRuleTabs
          tabList={Object.keys(ruleList)}
          activeTab={activeRule}
          editedTabs={editedTabs}
          onTabChange={handleTabChange}
          onAdd={handleAddRule}
        >
          <RuleConfigForm
            deviceId={deviceId}
            groupid={selectedGroup.replace("Group ", "group_")}
            newRule={activeRule}
            isNew={isOpen}
            updateRuleList={updateRuleList}
            selectedRule={selectedRule}
            onSubmit={handleSelectACL}
          />
        </ACLConfigRuleTabs>
      ) : (
        <div className="text-center mt-5 p-5">
          <h4 className="text-muted">Select an ACL to view configuration</h4>
        </div>
      )}
    </React.Fragment>
  );
};

export default ACLConfiguration;
