import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Loadersm from "../../../../Components/Common/Loadersm";
import ACLMaplist from "./ACLMaplist";
import ACLGroupForm from "./ACLGroupForm";
import { FaEdit, FaEye } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { getAclConfigData,addAclRuleData,getAclRuleData } from "../../../../store/AdvancedPacketBroker/action";

import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { CardTitle, Modal, CardText, Button, Card, CardBody, CardHeader, CardLink } from "reactstrap";


const ACLConfiguration = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [groupid, setgroupid] = useState(null);
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const { pro_aclLoading,pro_getaclruledata } = useSelector((state) => ({
    pro_aclLoading: state?.AdvancedPP_reducer?.pro_aclLoading,
    pro_getaclruledata: state?.AdvancedPP_reducer?.pro_getaclruledata,
  }));

  const handleGroup = (groupid) => {
    setgroupid(groupid)
    setIsOpen(true)
  }

  const grouplist = {
    "group_1": "/rest/v1/acl/config/group_1",
    "group_10": "/rest/v1/acl/config/group_10",
    "group_11": "/rest/v1/acl/config/group_11",
    "group_12": "/rest/v1/acl/config/group_12",
    "group_13": "/rest/v1/acl/config/group_13",
    "group_14": "/rest/v1/acl/config/group_14",
    "group_15": "/rest/v1/acl/config/group_15",
    "group_16": "/rest/v1/acl/config/group_16",
    "group_17": "/rest/v1/acl/config/group_17",
    "group_18": "/rest/v1/acl/config/group_18",
    "group_19": "/rest/v1/acl/config/group_19",
    "group_2": "/rest/v1/acl/config/group_2",
    "group_20": "/rest/v1/acl/config/group_20",
    "group_21": "/rest/v1/acl/config/group_21",
    "group_22": "/rest/v1/acl/config/group_22",
    "group_23": "/rest/v1/acl/config/group_23",
    "group_24": "/rest/v1/acl/config/group_24",
    "group_25": "/rest/v1/acl/config/group_25",
    "group_26": "/rest/v1/acl/config/group_26",
    "group_27": "/rest/v1/acl/config/group_27",
    "group_28": "/rest/v1/acl/config/group_28",
    "group_29": "/rest/v1/acl/config/group_29",
    "group_3": "/rest/v1/acl/config/group_3",
    "group_30": "/rest/v1/acl/config/group_30",
    "group_31": "/rest/v1/acl/config/group_31",
    "group_32": "/rest/v1/acl/config/group_32",
    "group_33": "/rest/v1/acl/config/group_33",
    "group_34": "/rest/v1/acl/config/group_34",
    "group_35": "/rest/v1/acl/config/group_35",
    "group_36": "/rest/v1/acl/config/group_36",
    "group_37": "/rest/v1/acl/config/group_37",
    "group_38": "/rest/v1/acl/config/group_38",
    "group_39": "/rest/v1/acl/config/group_39",
    "group_4": "/rest/v1/acl/config/group_4",
    "group_40": "/rest/v1/acl/config/group_40",
    "group_41": "/rest/v1/acl/config/group_41",
    "group_42": "/rest/v1/acl/config/group_42",
    "group_43": "/rest/v1/acl/config/group_43",
    "group_44": "/rest/v1/acl/config/group_44",
    "group_45": "/rest/v1/acl/config/group_45",
    "group_46": "/rest/v1/acl/config/group_46",
    "group_47": "/rest/v1/acl/config/group_47",
    "group_48": "/rest/v1/acl/config/group_48",
    "group_49": "/rest/v1/acl/config/group_49",
    "group_5": "/rest/v1/acl/config/group_5",
    "group_50": "/rest/v1/acl/config/group_50",
    "group_51": "/rest/v1/acl/config/group_51",
    "group_52": "/rest/v1/acl/config/group_52",
    "group_53": "/rest/v1/acl/config/group_53",
    "group_54": "/rest/v1/acl/config/group_54",
    "group_55": "/rest/v1/acl/config/group_55",
    "group_56": "/rest/v1/acl/config/group_56",
    "group_57": "/rest/v1/acl/config/group_57",
    "group_58": "/rest/v1/acl/config/group_58",
    "group_59": "/rest/v1/acl/config/group_59",
    "group_6": "/rest/v1/acl/config/group_6",
    "group_60": "/rest/v1/acl/config/group_60",
    "group_61": "/rest/v1/acl/config/group_61",
    "group_62": "/rest/v1/acl/config/group_62",
    "group_63": "/rest/v1/acl/config/group_63",
    "group_64": "/rest/v1/acl/config/group_64",
    "group_7": "/rest/v1/acl/config/group_7",
    "group_8": "/rest/v1/acl/config/group_8",
    "group_9": "/rest/v1/acl/config/group_9"
  }
  const obj = {
    key1: "value1",
    key2: "value2",
    key3: "value3"
};


  return (
    <React.Fragment>
      <div style={{ padding: '10px' }}>
        <button className="btn btn-sm btn-success float-end" onClick={openModal}>+ Group</button>




        <div style={{ display: 'ruby' }}>


          {Object.keys(grouplist).map((key,value, index) => (
            <Card
              style={{
                width: '14rem',
                borderRadius: '0px',
                marginTop: '5px'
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
                  <b>Rules:</b> 20
                </CardText>
                <CardText>
                  <b>Interfaces:</b> IG1, IG2, IG3, IG4, IG5, IG6, IG7, IG8
                </CardText>
                <CardLink href="#">
                  Card Link
                </CardLink>
                <CardLink href="#">
                  Another Link
                </CardLink>
              </CardBody>
            </Card>
          ))} 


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
        <IoMdClose onClick={closeModal} style={{ position: 'absolute', right: '20px', cursor: 'pointer' }} />
        <ACLGroupForm groupid={groupid} />
      </Modal>
    </React.Fragment>
  );
};




export default ACLConfiguration;
