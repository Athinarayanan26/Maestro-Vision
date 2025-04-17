import React, {
  useState,
  useEffect,
  useMemo,
  forwardRef,
  useImperativeHandle,
} from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import {
  getGroupRuleByIdData,
  getGroupRuleData,
} from "../../../../store/actions";
import ACLConfigRuleTabs from "./ACLConfigRuleTabs";
import RuleConfigForm from "../../../Routing/PacketBrokerNewDesign/PacketBrokerThreePane/ConfigPane/ACLRuleToAction/RuleConfigForm";
import { LoadingState } from "../Interfaces/IngressGroup/IngressCommon";

const ACLConfiguration = forwardRef(({ groupId }, ref) => {
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();

  const [selectedGroup, setSelectedGroup] = useState(groupId);
  const [ruleList, setRuleList] = useState({});
  const [activeRule, setActiveRule] = useState("");
  const [editedTabs, setEditedTabs] = useState({});
  const [selectedRule, setSelectedRule] = useState({});
  const [isNewRuleOpen, setIsNewRuleOpen] = useState(true);

  const { pro_groupLoading, pro_getgroupRuleByIddata, pro_getgroupruledata } =
    useSelector((state) => ({
      pro_groupLoading: state?.AdvancedPP_reducer.pro_groupLoading,
      pro_getgroupRuleByIddata:
        state?.AdvancedPP_reducer?.pro_getgroupRuleByIddata?.AclGroups || {},
      pro_getgroupruledata:
        state?.AdvancedPP_reducer?.pro_getgroupruledata?.AclGroups || {},
    }));

  useImperativeHandle(ref, () => ({
    reloadConfig: fetchGroupRule,
  }));

  useEffect(() => {
    const ACL_id = selectedGroup?.replace("Group ", "group_");
    if (pro_getgroupruledata[ACL_id]) {
      const rules = pro_getgroupruledata[ACL_id]?.RuleList || {};
      const ruleKeys = Object.keys(rules);
      setRuleList(rules);
      ruleKeys[0] && handleTabChange(ruleKeys[0]);
    }
  }, [pro_getgroupruledata]);

  useEffect(() => {
    const ACL_id = selectedGroup?.replace("Group ", "group_");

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

  const fetchGroupRule = () => {
    const ACL_id = selectedGroup?.replace("Group ", "group_");
    if (ACL_id) {
      dispatch(getGroupRuleData({ deviceId, group: ACL_id }));
    }
  };
  const handleSelectACL = (key) => {
    const ACL_id = key.replace("Group ", "group_");
    if (key.includes("group_")) {
      const temp = key.replace("group_", "Group ");
      setSelectedGroup(()=>temp);
    } else {
      setSelectedGroup(()=>key);
    }
    fetchGroupRule();
  };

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
    const payload = {
      deviceId: deviceId,
      group: selectedGroup.replace("Group ", "group_"),
      id: ruleId,
    };

    setIsNewRuleOpen(false);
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
      {pro_groupLoading ? (
        <LoadingState />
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
    </React.Fragment>
  );
});
ACLConfiguration.displayName = "ACLConfiguration";

export default ACLConfiguration;
