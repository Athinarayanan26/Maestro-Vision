import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Loadersm from "../../../../Components/Common/Loadersm";
import ACLMaplist from "./ACLMaplist";
import ACLGroupForm from "./ACLGroupForm";
import { FaEdit, FaEye } from "react-icons/fa";

import { useParams } from "react-router-dom";

import { IoMdClose } from "react-icons/io";
import { getAclConfigData, addAclRuleData, getAclRuleData } from "../../../../store/AdvancedPacketBroker/action";

import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { CardTitle, Modal, CardText, Button, Card, CardBody, CardHeader, CardLink } from "reactstrap";


const ACLConfiguration = () => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [isOpen, setIsOpen] = useState(false);
  const [groupid, setgroupid] = useState(null);
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const { pro_aclLoading, pro_getaclruledata,pro_getacldata } = useSelector((state) => ({
    pro_aclLoading: state?.AdvancedPP_reducer?.pro_aclLoading,    
    pro_getacldata: state?.AdvancedPP_reducer?.pro_getacldata,
    pro_getaclruledata: state?.AdvancedPP_reducer?.pro_getaclruledata,
  }));
  useEffect(() => {
    dispatch(getAclConfigData(deviceIpAddress));

  }, [dispatch, deviceIpAddress]);
  useEffect(() => {
    if(!pro_aclLoading){
      dispatch(getAclConfigData(deviceIpAddress));
    }

  }, [!pro_aclLoading]);

  //  ACL Group


  // ACL Group end

  const handleGroup = (groupid) => {
    setgroupid(groupid)
    setIsOpen(true)
  }

  return (
    <React.Fragment>
      <div style={{ padding: '0px' }}>
        <div style={{ display: 'ruby' }}>


          {!Array.isArray(pro_getacldata) ? 
          Object.keys(pro_getacldata['aclGroups']).map((key, value, index) => (
            <Card
              style={{
                width: '14rem',
                borderRadius: '0px',
                marginTop: '3px',
                marginBottom: '3px',
                marginRight:'6px'
              }}
              key={index}
            >
              <CardHeader
                style={{
                  minHeight: '36px'
                }}>
                <CardTitle tag="h5" style={{ margin: '0px' }}>
                  {key}
                  <div className="d-flex justify-content-end  fs-14" style={{ position: "absolute", right: "20px", top: "0px" }}>
                    <button
                      className="btn p-1 text-success"
                      onClick={() => handleGroup(key)}
                    >
                      <FaEdit />
                    </button></div>
                </CardTitle>
                <div className="d-flex justify-content-end  fs-14" style={{ position: "absolute", right: "20px" }}>

                </div>
              </CardHeader>
              <CardBody>
                <CardText>
                  <b>Rules:</b> {pro_getacldata['aclGroups'][key]['rules'] != undefined ? Object.keys(pro_getacldata['aclGroups'][key]['rules']).length : ''}
                </CardText>
              </CardBody>
            </Card>
          ))
          : ''
          }


          {/* <Card
            style={{
              width: '14rem',
              borderRadius: '0px',
              marginTop: '5px'
            }}
          >
            <CardHeader
              style={{
                minHeight: '36px'
              }}>
              <CardTitle tag="h5" style={{ margin: '0px' }}>
                Group 02
                <div className="d-flex justify-content-end  fs-14" style={{ position: "absolute", right: "20px", top: "0px" }}>
                  <button
                    className="btn p-1 text-success"
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="btn p-1 text-success"
                  >
                    <FaEye />
                  </button>

                  <button
                    className="btn p-1 text-danger"
                    style={{ marginTop: '5px' }}
                  >
                    <i
                      className="ri-delete-bin-3-fill"
                    ></i>
                  </button></div>
              </CardTitle>
              <div className="d-flex justify-content-end  fs-14" style={{ position: "absolute", right: "20px" }}>

              </div>
            </CardHeader>
            <CardBody>
              <CardText>
                <b>Rules:</b> 14
              </CardText>
              <CardText>
                <b>Interfaces:</b> IG1, IG2, IG3, IG4, IG5, IG6, IG7, IG8
              </CardText>
              {/* <CardLink href="#">
              Card Link
            </CardLink>
            <CardLink href="#">
              Another Link
            </CardLink> 
            </CardBody>
          </Card> */}




        </div>
      </div>
      <Modal isOpen={isOpen} onClose={closeModal} size="xxl" className="modal-xl">
        <IoMdClose onClick={closeModal} style={{ position: 'absolute', right: '20px', cursor: 'pointer', top:'10px' }} />
        <ACLGroupForm groupid={groupid} />
        
      </Modal>
    </React.Fragment>
  );
};




export default ACLConfiguration;
