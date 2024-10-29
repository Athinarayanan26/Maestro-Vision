import React, { useState } from 'react';
import { Form, FormGroup, Label, Input, Button, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import classnames from 'classnames';

const ACLRuleIndex = () => {
  const [groupId, setGroupId] = useState('');
  const [ruleId, setRuleId] = useState('');
  const [ruleType, setRuleType] = useState('');
  const [activeTab, setActiveTab] = useState('1');

  const toggleTab = tab => {
    if (activeTab !== tab) setActiveTab(tab);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    //console.log('Form submitted:', { groupId, ruleId, ruleType });
  };

  return (
    <div>
      <h2>ACL Rule Configuration</h2>
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label for="groupId">Group ID</Label>
          <Input
            type="text"
            name="groupId"
            id="groupId"
            value={groupId}
            onChange={(e) => setGroupId(e.target.value)}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label for="ruleId">Rule ID</Label>
          <Input
            type="text"
            name="ruleId"
            id="ruleId"
            value={ruleId}
            onChange={(e) => setRuleId(e.target.value)}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label for="ruleType">Rule Type</Label>
          <Input
            type="select"
            name="ruleType"
            id="ruleType"
            value={ruleType}
            onChange={(e) => {
              setRuleType(e.target.value);
              toggleTab(e.target.value);
            }}
            required
          >
            <option value="">Select Rule Type</option>
            <option value="1">Permit</option>
            <option value="2">Deny</option>
          </Input>
        </FormGroup>

        <Nav tabs>
          <NavItem>
            <NavLink
              className={classnames({ active: activeTab === '1' })}
              onClick={() => { toggleTab('1'); }}
            >
              Permit
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              className={classnames({ active: activeTab === '2' })}
              onClick={() => { toggleTab('2'); }}
            >
              Deny
            </NavLink>
          </NavItem>
        </Nav>
        <TabContent activeTab={activeTab}>
          <TabPane tabId="1">
            <FormGroup>
              <Label for="permitConfig">Permit Configuration</Label>
              <Input
                type="textarea"
                name="permitConfig"
                id="permitConfig"
                placeholder="Enter permit configuration"
                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
              />
            </FormGroup>
          </TabPane>
          <TabPane tabId="2">
            <FormGroup>
              <Label for="denyConfig">Deny Configuration</Label>
              <Input
                type="textarea"
                name="denyConfig"
                id="denyConfig"
                placeholder="Enter deny configuration"
                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
              />
            </FormGroup>
          </TabPane>
        </TabContent>

        <Button color="primary" type="submit">Add Rule</Button>
      </Form>
    </div>
  );
};

export default ACLRuleIndex;

