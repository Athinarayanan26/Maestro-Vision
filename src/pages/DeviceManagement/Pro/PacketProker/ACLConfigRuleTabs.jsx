import React from "react";
import {
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Card,
  CardBody,
} from "reactstrap";
import classnames from "classnames";
import RuleConfigForm from "../../../Routing/PacketBrokerNewDesign/PacketBrokerThreePane/ConfigPane/ACLRuleToAction/RuleConfigForm";
import { EmptyState } from "../Interfaces/IngressGroup/IngressCommon";

const formatGroupId = (id) => id?.replace("Group ", "group_");

const ACLConfigRuleTabs = ({
  tabList = [],
  activeRule = "",
  selectedRule,
  editedTabs = {},
  selectedGroup,
  deviceId,
  onTabChange,
  onTabAdd,
  updateRuleList,
  onSubmit,
}) => {
  const hasValidRuleTabs = tabList.length > 0;
  const isActiveRuleValid =
    activeRule && (tabList.includes(activeRule) || activeRule === "new");
  const showEmptyMessage = !hasValidRuleTabs && !activeRule;

  const renderTabs = () => (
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
              onClick={() => onTabChange(tabId)}
            >
              <span className="tab-label">{tabId}</span>
              {editedTabs[tabId] && <span className="edit-indicator">*</span>}
            </NavLink>
          </NavItem>
        ))}
      <NavItem key="new" className="mb-2">
        <NavLink
          className={classnames("acl-tab", {
            active: activeRule === "new",
            edited: editedTabs["new"],
          })}
          onClick={() => onTabAdd("new")}
          title="Add new rule"
        >
          <i className="ri-add-line fs-5"></i>
        </NavLink>
      </NavItem>
    </Nav>
  );

  const renderTabContent = () => {
    if (showEmptyMessage) {
      return (
        <EmptyState
          message={"Select a rule tab or add a new rule configuration."}
        />
      );
    }

    return (
      <TabContent activeTab={activeRule}>
        <TabPane tabId={activeRule}>
          <div className="tab-content-wrapper">
            <Card>
              <CardBody>
                <RuleConfigForm
                  deviceId={deviceId}
                  groupid={formatGroupId(selectedGroup)}
                  newRule={activeRule}
                  isNew={activeRule === "new"}
                  updateRuleList={updateRuleList}
                  selectedRule={selectedRule}
                  onSubmit={onSubmit}
                />
              </CardBody>
            </Card>
          </div>
        </TabPane>
      </TabContent>
    );
  };

  return (
    <Row className="g-3">
      <Col md={2} lg={1}>
        {renderTabs()}
      </Col>
      <Col md={10} lg={11}>
        {renderTabContent()}
      </Col>
    </Row>
  );
};

export default ACLConfigRuleTabs;
