import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Loadersm from "../../../../Components/Common/Loadersm";
import "react-toastify/dist/ReactToastify.css";
import classnames from 'classnames';
import ACLConfiguration from "./ACLConfiguration";
import ACLStats from "./ACLStats";
import { ToastContainer, toast } from "react-toastify";
import { Container, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane, CardTitle, CardText, Button, Card } from "reactstrap";

const PacketBroker = () => {
  document.title = "Advanced Packet Broker";

  const [activeTab, setActiveTab] = useState('1');

  const toggle = (tab) => {
    if (activeTab !== tab) {
      setActiveTab(tab);
    }
  };



  const { pro_aclLoading } = useSelector((state) => ({
    pro_aclLoading: state?.AdvancedPP_reducer?.pro_aclLoading,
  }));
  console.log(pro_aclLoading)


  return (
    <React.Fragment>
      <div style={{ padding: '10px' }}>
        <Nav tabs>
          <NavItem>
            <NavLink
              className={classnames({ active: activeTab === '1' })}
              onClick={() => { toggle('1'); }}
            >
              ACL
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              className={classnames({ active: activeTab === '2' })}
              onClick={() => { toggle('2'); }}
            >
              Stats
            </NavLink>
          </NavItem>
        </Nav>

        <TabContent activeTab={activeTab}>
          <TabPane tabId="1">
            <ACLConfiguration/>
          </TabPane>
          <TabPane tabId="2">
            <ACLStats/>
          </TabPane>
        </TabContent>
      </div>
    </React.Fragment>
  );
};

export default PacketBroker;
