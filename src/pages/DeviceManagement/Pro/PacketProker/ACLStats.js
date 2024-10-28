import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Loadersm from "../../../../Components/Common/Loadersm";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import { Container,Row,Col,Nav,NavItem,NavLink,TabContent,TabPane,CardTitle,CardText,Button,Card } from "reactstrap";

const ACLStats = () => {
  const { pro_aclLoading } = useSelector((state) => ({
    pro_aclLoading: state?.AdvancedPP_reducer?.pro_aclLoading,
  }));


  console.log(pro_aclLoading)


  return (
    <React.Fragment>
      <div>456      </div>
    </React.Fragment>
  );
};

export default ACLStats;
