import React from "react";
import PropTypes from "prop-types";
import classnames from "classnames";
import {
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Row,
  Col,
 } from "reactstrap";
import "./style.css";

const ACLConfigRuleTabs = ({
  tabList = [],
  activeTab = "",
  editedTabs = {},
  onTabChange = () => {},
  onAdd = () => {},
  children,
}) => {
  return (
    <div className="p-3">
      <Row>
        <Col md={1}>
          <Nav vertical tabs className="acl-config-rule-tabs">
            {tabList.map((tabId) => (
              <NavItem key={tabId} className="mb-2">
                <NavLink
                  className={classnames("acl-tab", {
                    active: activeTab === tabId,
                    edited: editedTabs[tabId],
                  })}
                  onClick={() => onTabChange(tabId)}
                >
                  <span className="tab-label">{tabId}</span>
                </NavLink>
              </NavItem>
            ))}
            {/* + Add Button */}
            <NavItem key="new" className="mb-2">
              <NavLink
                className="acl-tab add-tab d-flex align-items-center justify-content-center"
                onClick={() => {
                  onAdd("new");
                  onTabChange("new");
                }}
              >
                <i className="ri-add-line fs-5"></i>
              </NavLink>
            </NavItem>
          </Nav>
        </Col>

        {/* Tab Content */}
        <Col md={11}>
          <TabContent activeTab={activeTab}>
            {tabList.map((tabId) => (
              <TabPane key={tabId} tabId={tabId}>
                {children}
              </TabPane>
            ))}
          </TabContent>
        </Col>
      </Row>
    </div>
  );
};

ACLConfigRuleTabs.propTypes = {
  tabList: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeTab: PropTypes.string,
  editedTabs: PropTypes.objectOf(PropTypes.bool),
  onTabChange: PropTypes.func,
  onTabClose: PropTypes.func,
  onAdd: PropTypes.func,
  children: PropTypes.node,
};

ACLConfigRuleTabs.defaultProps = {
  activeTab: "",
  editedTabs: {},
  onTabChange: () => {},
  onTabClose: () => {},
  onAdd: () => {},
  children: null,
};

export default React.memo(ACLConfigRuleTabs);
