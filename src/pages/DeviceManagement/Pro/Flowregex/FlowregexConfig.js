import React, { useState, useEffect } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getFlowregexConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { ToastContainer, toast } from "react-toastify";
import { useFormik } from "formik";
import {
    Table,
    Card,
    CardBody,
    CardHeader,
    Col,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
    Row,
    UncontrolledTooltip,
  } from "reactstrap";

function FlowregexConfig() {
    document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | FLOWREGEX Information";
      const sysInfo = {};
      const dispatch = useDispatch();
      const deviceIpAddress = useParams().id;
      const deviceosVersion = useParams().osVersion;
      const [modal_list1, setmodal_list1] = useState(false);

      const [CacheMN, SetCacheMN] = useState(0);
      const [Flowtimeout, SetFlowtimeout] = useState(0);

      const flowregexconfigdata = useSelector(
        (state) => state.AdvancedPP_reducer.pro_getflowregexconfig
      );
 

      useEffect(() => {
        dispatch(getFlowregexConfigData(deviceIpAddress));
      }, [dispatch]);
      const tog_list1 = () => {
        //setmodal_list1(!modal_list1);
      };

      var flowregexval = ``;
      flowregexconfigdata != undefined ?
      Object.keys(flowregexconfigdata).map((keys,index)=>{
            flowregexval += `<span> ${keys} :`        
            flowregexval += `${flowregexconfigdata[keys]} &nbsp;`         
            flowregexval += `</span><br>`
   
  }):<></>
  const capitalizeAndSplit = (str) => {
    const words = str.split(/(?=[A-Z])/);
    return words
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };
  
  const updateFlowregexConfig = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      isUpdate: true,
      deviceId: deviceIpAddress
    },
    onSubmit: async (values) => {
          // Set license key
          //return
          values.deviceId = deviceIpAddress
          const options = {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(values)
          };
          fetch(process.env.REACT_APP_API_URL+"/advance/flowregex/setconfig", options)
          .then(response =>{      
            return response.json()
          })
          .then(data =>{
            dispatch(getFlowregexConfigData(deviceIpAddress))
          if(data.statusCode == 200){
            //history(`/device/${currentDevice}/${currentOsVersion}`);
              toast.success(data.message)
              setmodal_list1(false);
            //   dispatch(getLicenseListAction({
            //     deviceId: deviceIpAddress
            //   }))
          }else{ 
            setmodal_list1(true);    
            toast.error(JSON.parse(data.message).errval)        
          }
          })
          .catch(error => toast.error("Something went wrong."));      
      
    },
  });
  return (
    <div>
      {(flowregexconfigdata != undefined) ? <><button onClick={()=>setmodal_list1(true)} type="button"
                        className="btn-success btn-sm  btn">Edit</button>
                        <div  dangerouslySetInnerHTML={{ __html: flowregexval }}></div>
      
      </>: <h2>No Flowregex configuration found.</h2>}
      <Modal
          isOpen={modal_list1}
          toggle={() => {
            tog_list1();
          }}
          centered
        >
          <ModalHeader
            className="bg-light p-3"
            toggle={() => {setmodal_list1(false)}}
          >
            Update Flowregex 
          </ModalHeader>
          <form
            className="tablelist-form"
            onSubmit={(e) => {
              e.preventDefault();
              updateFlowregexConfig.handleSubmit();
              return false;
            }}
            action="#"
          >
            <ModalBody>
              <div className="mb-3" id="modal-id" style={{ display: "none" }}>
                <label htmlFor="id-field" className="form-label">
                  deviceId
                </label>
                <input
                  type="text"
                  id="deviceId"
                  className="form-control"
                  placeholder="ID"
                  value={deviceIpAddress}
                  readOnly
                />
              </div>
              <div>
                <label htmlFor="role" className="form-label">
                Flow Timeout
                </label>
                <input
                  type="text"
                  id="Flow Timeout"
                  className="form-control"
                  onChange={updateFlowregexConfig.handleChange}
                  onBlur={updateFlowregexConfig.handleBlur}
                  required
                />
              </div>
              <div>
                <label htmlFor="role" className="form-label mt-2">
                Cache Max Num
                </label>
                <input
                  type="text"
                  id="Cache Max Num"
                  className="form-control"
                  onChange={updateFlowregexConfig.handleChange}
                  onBlur={updateFlowregexConfig.handleBlur}
                  required
                />
              </div>
            </ModalBody>
            <ModalFooter>
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setmodal_list1(false)}
                >
                  Close
                </button>
                <button type="submit" className="btn btn-success" id="add-btn">
                  Update
                </button>
             </div>
            </ModalFooter>
          </form>
        </Modal>
    </div>
  );
}

export default FlowregexConfig;