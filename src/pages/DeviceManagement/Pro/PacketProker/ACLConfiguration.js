import React, {
  useState,
  useEffect,
  useMemo,
  forwardRef,
  useImperativeHandle,
} from "react";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import { useParams } from "react-router-dom";
import {
  getGroupRuleByIdData,
  getGroupRuleData,
} from "../../../../store/actions";
import ACLConfigRuleTabs from "./ACLConfigRuleTabs";
import RuleConfigForm from "../../../Routing/PacketBrokerNewDesign/PacketBrokerThreePane/ConfigPane/ACLRuleToAction/RuleConfigForm";
import { LoadingState } from "../Interfaces/IngressGroup/IngressCommon";

const formatGroupId = (id) => id?.replace("Group ", "group_");
const unformatGroupId = (id) => id?.replace("group_", "Group ");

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
    reloadConfig: fetchGroupRule,
  }));

  useEffect(() => {
    if (groupId && pro_groupLoading) {
      setSelectedGroup(() => groupId);
      fetchGroupRule(groupId);
      setRuleList({});
      setEditedTabs({});
      setSelectedRule({});
      setActiveRule("");
      setIsNewRuleOpen(true);
    }
  }, [groupId]);

  useEffect(() => {
    const aclId = formatGroupId(selectedGroup);
    if (pro_getgroupruledata[aclId]) {
      const rules = pro_getgroupruledata[aclId]?.RuleList || {};
      const ruleKeys = Object.keys(rules);
      setRuleList(rules);
      if (ruleKeys.length > 0) handleTabChange(ruleKeys[0]);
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
    const aclId = formatGroupId(group);
    if (aclId) {
      dispatch(getGroupRuleData({ deviceId, group: aclId }));
    }
  };

  const handleSelectACL = (key) => {
    const formatted = key.includes("group_") ? unformatGroupId(key) : key;
    setSelectedGroup(formatted);
    fetchGroupRule(formatted);
  };

  const handleAddRule = (newRuleId) => {
    const temp = {
      index: 0,
      ruleCfg: {},
      ruleType: {},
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
          ruleType: {},
        },
      }));
    }

    dispatch(getGroupRuleByIdData(payload));
  };

  const tabList = useMemo(() => Object.keys(ruleList), [ruleList]);

  return (
    <>
      {pro_groupLoading ? (
        <LoadingState />
      ) : selectedGroup ? (
        <ACLConfigRuleTabs
          tabList={tabList}
          activeTab={activeRule}
          editedTabs={editedTabs}
          onTabChange={handleTabChange}
          onAdd={handleAddRule}
        >
          <RuleConfigForm
            deviceId={deviceId}
            groupid={formatGroupId(selectedGroup)}
            newRule={activeRule}
            isNew={isNewRuleOpen}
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
    </>
  );
});

ACLConfiguration.displayName = "ACLConfiguration";

export default ACLConfiguration;
