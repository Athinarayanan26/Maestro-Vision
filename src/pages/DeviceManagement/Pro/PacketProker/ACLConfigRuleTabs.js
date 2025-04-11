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
    <div className="acl-tabs-container p-3">
      <Row className="g-3">
        {" "}
        {/* Added g-0 to remove gutters */}
        <Col md={2} lg={1}>
          {" "}
          {/* More responsive column sizing */}
          <Nav vertical tabs className="acl-config-rule-tabs">
            {tabList.map((tabId) => (
              <NavItem key={tabId} className="mb-2">
                <NavLink
                  className={classnames("acl-tab", {
                    active: activeTab === tabId,
                    edited: editedTabs[tabId],
                    "has-content": tabList.length > 0, // Additional class for styling
                  })}
                  onClick={() => onTabChange(tabId)}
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
                className="acl-tab add-tab  w-100"
                onClick={() => onAdd("new")}
                title="Add new tab"
              >
                <i className="ri-add-line fs-5"></i>
              </NavLink>
            </NavItem>
          </Nav>
        </Col>
        <Col md={10} lg={11}>
          <TabContent activeTab={activeTab}>
            {tabList.map((tabId) => (
              <TabPane key={tabId} tabId={tabId}>
                <div className="tab-content-wrapper">
                  {typeof children === "function" ? children(tabId) : children}
                </div>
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
  onAdd: PropTypes.func,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.func]),
};

ACLConfigRuleTabs.defaultProps = {
  activeTab: "",
  editedTabs: {},
  onTabChange: () => {},
  onAdd: () => {},
  children: null,
};

export default React.memo(ACLConfigRuleTabs);
