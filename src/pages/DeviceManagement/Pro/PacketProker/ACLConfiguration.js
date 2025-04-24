import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import {
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
} from "reactstrap";
import classnames from "classnames";
import {
  getGroupRuleByIdData,
  getGroupRuleData,
} from "../../../../store/actions";
import RuleConfigForm from "../../../Routing/PacketBrokerNewDesign/PacketBrokerThreePane/ConfigPane/ACLRuleToAction/RuleConfigForm";
import { LoadingState } from "../Interfaces/IngressGroup/IngressCommon";

// Constants
const GROUP_PREFIX = "group_";

// Utility functions
const formatGroupId = (id) => id?.replace("Group ", GROUP_PREFIX);
const unformatGroupId = (id) => id?.replace(GROUP_PREFIX, "Group ");

const ACLConfiguration = forwardRef(({ groupId }, ref) => {
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();

  const [selectedGroup, setSelectedGroup] = useState(groupId);
  const [ruleList, setRuleList] = useState({});
  const [activeRule, setActiveRule] = useState("");
  const [editedTabs, setEditedTabs] = useState({});
  const [selectedRule, setSelectedRule] = useState({});
  const [isNewRuleOpen, setIsNewRuleOpen] = useState(true);

  const pro_groupLoading = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_groupLoading
  );

  const pro_getgroupRuleByIddata = useSelector(
    (state) =>
      state?.AdvancedPP_reducer?.pro_getgroupRuleByIddata?.AclGroups || {}
  );

  const pro_getgroupruledata = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_getgroupruledata?.AclGroups || {}
  );

  useImperativeHandle(ref, () => ({
    reloadConfig: () => fetchGroupRule(groupId),
  }));

  const resetRuleState = () => {
    setRuleList({});
    setEditedTabs({});
    setSelectedRule({});
    setActiveRule("");
    setIsNewRuleOpen(true);
  };

  useEffect(() => {
    const aclId = formatGroupId(selectedGroup);
    const rules = pro_getgroupruledata[aclId]?.RuleList || {};

    if (activeRule !== "new") {
      if (JSON.stringify(rules) !== JSON.stringify(ruleList)) {
        if (rules && Object.keys(rules).length > 0) {
          const ruleKeys = Object.keys(rules);
          setRuleList(rules);
          handleTabChange(ruleKeys[0]);
        } else {
          resetRuleState();
        }
      }
    }
  }, [pro_getgroupruledata, selectedGroup]);

  useEffect(() => {
    const aclId = formatGroupId(selectedGroup);
    const groupData = pro_getgroupRuleByIddata[aclId];

    if (groupData?.Rules) {
      const ruleKeys = Object.keys(groupData.Rules);
      if (ruleKeys.length > 0) {
        const key = ruleKeys[0];
        const rule = groupData.Rules[key];
        const temp = {
          index: key,
          ruleCfg: rule?.["Rule Cfg"] || rule?.["rule_cfg"] || {},
          ruleType: rule?.["Rule Type"] || rule?.["rule_type"] || {},
        };
        setSelectedRule(temp);
      }
    }
  }, [pro_getgroupRuleByIddata, selectedGroup]);

  const fetchGroupRule = (group) => {
    resetRuleState();
    setSelectedGroup(group);
    const aclId = formatGroupId(group);
    if (aclId) {
      dispatch(getGroupRuleData({ deviceId, group: aclId }));
    }
  };

  const handleSelectACL = (key) => {
    const formatted = key.includes(GROUP_PREFIX) ? unformatGroupId(key) : key;
    setSelectedGroup(formatted);
    fetchGroupRule(formatted);
  };

  const handleAddRule = (newRuleId) => {
    const temp = {
      index: 0,
      ruleCfg: {},
    };
    setRuleList((prev) => ({
      ...prev,
      [newRuleId]: temp,
    }));
    setSelectedRule(temp);
    setIsNewRuleOpen(true);
    setActiveRule(newRuleId);
  };

  const updateRuleList = (ruleId, updatedData) => {
    if (ruleId in ruleList) {
      setRuleList((prev) => ({
        ...prev,
        [ruleId]: {
          ...prev[ruleId],
          ...updatedData,
        },
      }));
    }
  };

  const handleTabChange = (ruleId) => {
    setActiveRule(ruleId);
    const aclId = formatGroupId(selectedGroup);
    const payload = {
      deviceId,
      group: aclId,
      id: ruleId,
    };

    setIsNewRuleOpen(false);

    if (!ruleList[ruleId]) {
      setRuleList((prev) => ({
        ...prev,
        [ruleId]: {
          index: 0,
          ruleCfg: {},
        },
      }));
    }

    dispatch(getGroupRuleByIdData(payload));
  };

  const tabList = Object.keys(ruleList);

  return (
    <>
      {pro_groupLoading ? (
        <LoadingState />
      ) : selectedGroup ? (
        <div className="acl-tabs-container p-3">
          <Row className="g-3">
            <Col md={2} lg={1}>
              <Nav vertical tabs className="acl-config-rule-tabs">
                {tabList
                  .filter((item) => item !== "new")
                  .map((tabId) => (
                    <NavItem key={tabId} className="mb-2">
                      <NavLink
                        className={classnames("acl-tab", {
                          active: activeRule === tabId,
                          edited: editedTabs[tabId],
                        })}
                        onClick={() => handleTabChange(tabId)}
                      >
                        <span className="tab-label">{tabId}</span>
                        {editedTabs[tabId] && (
                          <span className="edit-indicator">*</span>
                        )}
                      </NavLink>
                    </NavItem>
                  ))}
                <NavItem key="new" className="mb-2">
                  <NavLink
                    className={classnames("acl-tab", {
                      active: activeRule === "new",
                      edited: editedTabs["new"],
                    })}
                    onClick={() => handleAddRule("new")}
                    title="Add new rule"
                  >
                    <i className="ri-add-line fs-5"></i>
                  </NavLink>
                </NavItem>
              </Nav>
            </Col>
            <Col md={10} lg={11}>
              <TabContent activeTab={activeRule}>
                <TabPane tabId={activeRule}>
                  <div className="tab-content-wrapper">
                    <RuleConfigForm
                      deviceId={deviceId}
                      groupid={formatGroupId(selectedGroup)}
                      newRule={activeRule}
                      isNew={activeRule === "new"}
                      updateRuleList={updateRuleList}
                      selectedRule={selectedRule}
                      onSubmit={handleSelectACL}
                    />
                  </div>
                </TabPane>
              </TabContent>
            </Col>
          </Row>
        </div>
      ) : (
        <div className="text-center mt-5 p-5">
          <h4 className="text-muted">Select an ACL to view configuration</h4>
        </div>
      )}
    </>
  );
});

ACLConfiguration.displayName = "ACLConfiguration";

export default ACLConfiguration;
