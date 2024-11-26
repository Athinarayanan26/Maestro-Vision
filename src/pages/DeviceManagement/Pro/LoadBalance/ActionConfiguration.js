import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Loadersm from "../../../../Components/Common/Loadersm";
import ACLMaplist from "./ACLMaplist";
import ActionGroupForm from "./ActionGroupForm";
import { FaEdit, FaEye, FaTrashAlt } from "react-icons/fa";

import { useParams } from "react-router-dom";

import { IoMdClose } from "react-icons/io";
import { getActionData, deleteActionData } from "../../../../store/AdvancedPacketBroker/action";

import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { CardTitle, Modal, CardText, Button, Card, CardBody, CardHeader, CardLink } from "reactstrap";


const ActionConfiguration = () => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [isOpen, setIsOpen] = useState(false);
  const [groupid, setgroupid] = useState(null);
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const { pro_actionLoading, pro_getactiondata } = useSelector((state) => ({
    pro_actionLoading: state?.AdvancedPP_reducer?.pro_actionLoading,
    pro_getactiondata: state?.AdvancedPP_reducer?.pro_getactiondata,
  }));

  useEffect(() => {
    dispatch(getActionData({ "deviceId": deviceIpAddress }));

  }, [deviceIpAddress]);

  useEffect(() => {
    if (!pro_actionLoading) {
      dispatch(getActionData({ "deviceId": deviceIpAddress }));
    }

  }, [!pro_actionLoading]);

  //  ACL Group


  // ACL Group end

  const handleAction = (groupid) => {
    setgroupid(groupid)
    setIsOpen(true)
  }

  const handleDelete = (groupid) => {

    dispatch(deleteActionData({
      "deviceId": deviceIpAddress,
      "id": parseInt(groupid)
    }))
  }

  return (
    <React.Fragment>
      <div style={{ padding: '10px' }}>
        <div style={{ display: 'ruby' }}>

         

            {!Array.isArray(pro_getactiondata) ?
              Object.keys(pro_getactiondata['Id']).map((key, value, index) => (
                <Card
                  style={{
                    width: '14rem',
                    borderRadius: '0px',
                    marginTop: '3px',
                    marginBottom: '3px',
                    marginRight: '6px'
                  }}
                  key={index}
                >
                  <CardHeader
                    style={{
                      minHeight: '36px'
                    }}>
                    <CardTitle tag="h5" style={{ margin: '0px' }}>
                      Action : {key}
                      <div className="d-flex justify-content-end  fs-14" style={{ position: "absolute", right: "30px", top: "0px" }}>
                        <button
                          className="btn p-1 text-success"
                          onClick={() => handleAction(key)}
                        >
                          <FaEdit />
                        </button></div>
                      <div className="d-flex justify-content-end  fs-14" style={{ position: "absolute", right: "4px", top: "0px" }}>
                        <button
                          className="btn p-1 text-danger"
                          onClick={() => handleDelete(key)}
                        >
                          <FaTrashAlt />
                        </button></div>
                    </CardTitle>
                    <div className="d-flex justify-content-end  fs-14" style={{ position: "absolute", right: "20px" }}>

                    </div>
                  </CardHeader>
                  <CardBody>
                    <CardText>
                      <b>Interfaces:</b> {pro_getactiondata['Id'][key]['Basic Action'] != undefined ? Object.values(pro_getactiondata['Id'][key]['Basic Action']["Interfaces"]).map(function (value) {
                        return value + ",";
                      }) : ''}
                    </CardText>
                  </CardBody>
                </Card>
              ))
              : ''
            }


       


        </div>
      </div>
      <Modal isOpen={isOpen} onClose={closeModal} size="xxl" className="modal-xl">
        <IoMdClose onClick={closeModal} style={{ position: 'absolute', right: '20px', cursor: 'pointer', top: '10px' }} />
        <ActionGroupForm groupid={groupid} />
      </Modal>
    </React.Fragment>
  );
};




export default ActionConfiguration;
