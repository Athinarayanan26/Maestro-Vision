import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import ACLGroupForm from "./ACLGroupForm";
import { useParams } from "react-router-dom";
import { IoMdClose } from "react-icons/io";
import { getAclConfigData } from "../../../../store/AdvancedPacketBroker/action";
import "react-toastify/dist/ReactToastify.css";
import { CardTitle, Modal, CardText, Card, CardBody, CardHeader } from "reactstrap";
import { UncontrolledTooltip } from "reactstrap";
import { systemInfoStyles } from "../CommonStyle";

const ACLConfiguration = () => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [isOpen, setIsOpen] = useState(false);
  const [groupid, setgroupid] = useState(null);
  const closeModal = () => {
    setIsOpen(false);
    setgroupid(null);
  };

  const { pro_aclLoading, pro_getaclruledata,pro_getacldata } = useSelector((state) => ({
    pro_aclLoading: state?.AdvancedPP_reducer?.pro_aclLoading,    
    pro_getacldata: state?.AdvancedPP_reducer?.pro_getacldata,
    pro_getaclruledata: state?.AdvancedPP_reducer?.pro_getaclruledata,
  }));
  // useEffect(() => {
  //   dispatch(getAclConfigData(deviceIpAddress));

  // }, [dispatch, deviceIpAddress]);
  // useEffect(() => {
  //   if(!pro_aclLoading){
  //     dispatch(getAclConfigData(deviceIpAddress));
  //   }

  // }, [!pro_aclLoading]);

  const handleGroup = (groupid) => {
    setgroupid(groupid)
    setIsOpen(true)
  }

  return (
    <React.Fragment>
      <div style={{ padding: '0px' }}>
        <div style={{ display: 'ruby' }}>
          {!Array.isArray(pro_getacldata) && pro_getacldata['AclGroups'] !== undefined && pro_getacldata['AclGroups'] !== null ?
            Object.keys(pro_getacldata['AclGroups']).map((key, index) => (
              <Card
                style={{
                  width: '14rem',
                  borderRadius: '4px',
                  marginTop: '3px',
                  marginBottom: '3px',
                  marginRight: '6px'
                
                }}
                key={index}
              >
                <CardHeader style={{ minHeight: '36px' }}>
                  <CardTitle tag="h5" style={{ margin: '0px' }}>
                    {key.replace('_', ' ')}
                    <div className="d-flex justify-content-end fs-14" style={{ position: "absolute", right: "10px", top: "4px" }}>
                      <button
                        id={`editGroup${index}`}
                        style={{...systemInfoStyles.editButton }}
                        onClick={() => handleGroup(key)}
                      >
                        <i className="ri-edit-line" />
                      </button>
                      <UncontrolledTooltip placement="top" target={`editGroup${index}`}>
                        Edit Group
                      </UncontrolledTooltip>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardBody>
                  <CardText>
                    <b>Rules:</b> {pro_getacldata['AclGroups'][key]['Rules'] !== undefined ? 
                      Object.keys(pro_getacldata['AclGroups'][key]['Rules']).length : 0}
                  </CardText>
                </CardBody>
              </Card>
            ))
            : null}
        </div>
      </div>

      <Modal 
        isOpen={isOpen} 
        toggle={closeModal} 
        size="xxl" 
        className="modal-xl"
        backdrop="static"
      >
        <div className="modal-header">
          <h5 className="modal-title">{groupid}</h5>
          <button
            id="closeModalBtn"
            type="button"
            className="btn-close"
            onClick={closeModal}
            aria-label="Close"
          />
        </div>
        <div className="modal-body p-0">
          {groupid && <ACLGroupForm groupid={groupid} onClose={closeModal} />}
        </div>
      </Modal>
    </React.Fragment>
  );
};

export default ACLConfiguration;
