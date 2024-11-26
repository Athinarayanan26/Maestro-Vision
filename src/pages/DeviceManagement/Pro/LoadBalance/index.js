import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Loadersm from "../../../../Components/Common/Loadersm";
import "react-toastify/dist/ReactToastify.css";
import classnames from 'classnames';
import ActionConfiguration from "./ActionConfiguration";
import ACLStats from "./ACLStats";
import {  toast } from "react-toastify";
import { Container, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane, CardTitle, CardText, Button, Card } from "reactstrap";

const LoadBalance = () => {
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



  return (
    <React.Fragment>
      <div style={{ padding: '10px' }}>
        <ActionConfiguration/>
      </div>
    </React.Fragment>
  );
};

export default LoadBalance;
