import React, {  useCallback,useState, useEffect } from "react";
import {
  Col,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Row,
} from "reactstrap";
import { Spinner } from "reactstrap";
import { rebootDevice } from '../../store/actions';
import { useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import Loader from "../../Components/Common/Loader";
//redux
import { useSelector, useDispatch } from "react-redux";

import { useFormik } from "formik";
import RebootModal from "../DashboardInventory/sonicRebootModal";
import {
  getImageVersioning,
  setImageVersioning,
  setImageUpgrade
} from "../../store/PacketProker/action";
const Upgrade = (props) => {
  document.title = "DPB-EMS | Version Management";
  const isLoadingsetimageversion = useSelector(
    (state) => state?.PacketProker_reducer?.isLoadingsetimageversion
  );



  const dispatch = useDispatch();
  const [reboot, setReboot] = useState("none");
  const [loader, setLoader] = useState("none");
  const[showloading,setshowloading]=useState("none")
  const [selversion, setSelversion] = useState("");
  const deviceIpAddress = useParams().id;
  const [switchImage, setSwitchImage] = useState(true);
  const [upgradeImage, setUpgradeImage] = useState(true);
  const [rebootModalOpen, setrebootModalOpen] = useState(false);
  const [rebootingDeviceId, setRebootingDeviceId] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  // Reboot
const [configSave, setConfigSave] = useState(false);

const handleReboot = useCallback(() => {
    dispatch(
        rebootDevice({
            configsave: configSave ? "true" : "false", // Use the configSave state
            deviceId: deviceIpAddress
        })
    );
}, [dispatch,deviceIpAddress, configSave]);


  const getimageversion = useSelector(
    (state) => state?.PacketProker_reducer?.getimageversion
  );
 
  const setimageupgrade = useSelector(
    (state) => state?.PacketProker_reducer?.setimageupgrade
  );

  if (Object.values(setimageupgrade).length > 0) {
    if (setimageupgrade.statusCode === 200) {
      setLoader("none");
      setReboot("block");
    }
  }

  useEffect(() => {
    dispatch(
      getImageVersioning({
        deviceId: deviceIpAddress,
      })
    );
  }, [dispatch]);


  const [modal_list, setmodal_list] = useState(false);
  const tog_list = async () => {
    setmodal_list(!modal_list);
  };
  const [modal_list_upgrade, setmodal_list_upgrade] = useState(false);
  const tog_list_upgrade = async () => {
    setmodal_list_upgrade(!modal_list_upgrade);
  };
  var currentVer = "";
  var latestVer = "";
  var listofversion = "";
  if (Object.keys(getimageversion).length > 0) {
    currentVer = getimageversion.currentVersion;
    latestVer = getimageversion.nextVersion;
    listofversion += `<option value="#">Select Image</option>`;
    if (getimageversion.availableVersion.length != 0) {
      getimageversion.availableVersion.map((verlist) => {
        listofversion += `<option value="${verlist}">${verlist}</option>`;
      });
    }
  }

  const [modal_edit, setmodal_edit] = useState(false);

  const [modal_delete, setmodal_delete] = useState(false);
  const tog_delete = () => {
    setmodal_delete(!modal_delete);
  };
  const [modal_update, setmodal_update] = useState(false);

  const handleversion = async (event) => {
    if(event.target.value != "#"){
    setSelversion(event.target.value);
    setmodal_edit(!modal_edit);
    }
  };
  const handleSwitch = () => {
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        deviceId: deviceIpAddress,
        imageVersion: selversion,
      })
    };
    fetch(process.env.REACT_APP_API_URL+"/device/image", options)
      .then(response => response.json())
      .then(data =>{
        if(data.statusCode == 200){
          setmodal_edit(!modal_edit);
        toast.success("Image switched successfully.");
        dispatch(
          getImageVersioning({
            deviceId: deviceIpAddress,
          })
        )
      }else{ 
        toast.error("Image switching failed.")}
      })
      .catch(error => toast.error("Image switching failed."));
  };



  const handleSwitchReboot = async () => {
   
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        deviceId: deviceIpAddress,
        imageVersion: selversion,
        reboot: true,
      })
    };
    fetch(process.env.REACT_APP_API_URL+"/device/image", options)
      .then(response => response.json())
      .then(data =>{
        if(data.statusCode == 200){
        toast.success("Image switched successfully.");
        navigate(process.env.PUBLIC_URL + "/logout");
        handleReboot() 
      }else{ 
        toast.error("Image switching failed.")}
      })
      .catch(error => toast.error("Image switching failed."));
  };

  const userAddData = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      path: "",
      username: "",
      password: "",
      //configmigration: "yes",
      skipMigration: true,
    },
    onSubmit: async (values) => {
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values)
    };
    setshowloading("block")
    fetch(process.env.REACT_APP_API_URL+"/device/upgrade", options)
      .then(response =>response.json())
      .then(data =>{
      if(data.statusCode == 200){    
        setshowloading("none")    
        toast.success("Image upgrade successfully.")
        setmodal_list_upgrade(true)
      }})
      .catch(error => {toast.error("Image upgrade failed.");setshowloading("none")});
        },
      });

  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
  const sessionUserId = sessionstoragedata?.id;
  const sessionUsername = sessionstoragedata?.username;


  return (
    <React.Fragment>
      <Row className="mb-3">
        <Col lg={8} className="p-5">
          <div style={{width: "100%",position: "fixed",inset: "0px",height: "100%",top: "0",zIndex: 9999,background: "rgb(0 0 0 / 80%)",color: "white",paddingTop: "20%",textAlign: "center",display:showloading}}>  <Loader /> Uploading Images</div>
          <h4 className="text-center p-2">Image Versioning</h4>
          
          <div className="d-flex align-items-lg-center flex-lg-row flex-column">
            <div className="mt-3 mt-lg-0" style={{ margin: "auto" }}>
              <table>
                <tr>
                  <td>Current Version</td>
                  <td>:</td>
                  <td>
                    <b>{currentVer}</b>
                  </td>
                </tr>
                <tr>
                  <td>Next Version</td>
                  <td>:</td>
                  <td>
                    <b>{latestVer}</b>
                  </td>
                </tr>
                <tr>
                  <td>Available Version</td>
                  <td>:</td>
                  <td>
                    <select
                      className="form-select"
                      data-trigger
                      name="available_version"
                      onChange={(event) => handleversion(event)}
                      dangerouslySetInnerHTML={{ __html: listofversion }}
                      required
                    ></select>
                  </td>
                </tr>
              </table>
            </div>
          </div>
        </Col>
        <Col lg={4} className="p-5 mr-1" style={{ background: "#f1f1f1" }}>
          <div className="text-center ">
            <h4 className="p-2">Image Upgrade</h4>
            <button
              type="button"
              className="btn btn-success d-flex align-items-center gap-1"
              style={{ margin: "auto" }}
              onClick={() => tog_list()}
              id="upgradeimages"
            >
              Upgrade image version
            </button>
            <div
              style={{
                position: "absolute",
                background: "rgb(0 0 0 / 40%)",
                width: "100%",
                height: "100%",
                top: "0px",
                left: "0px",
                margin: "auto",
                textAlign: "center",
                paddingTop: "143px",
                color: "white",
                display: loader,
              }}
            >
              <Spinner color="success mt-1"> Loading... </Spinner>
              <p>Please wait...</p>
            </div>{" "}
            <div
              style={{
                position: "absolute",
                background: "rgb(0 0 0 / 80%)",
                width: "100%",
                height: "100%",
                top: "0px",
                left: "0px",
                margin: "auto",
                textAlign: "center",
                paddingTop: "70px",
                color: "white",
                display: reboot,
              }}
            >
              <p>Restart required to activate new image.</p>
              <button
                type="button"
                className="btn btn-success d-flex align-items-center gap-1"
                style={{ margin: "auto" }}
                onClick={() => {
                  setReboot("none");
                }}
              >
                Reboot now
              </button>
            </div>
          </div>
        </Col>
      </Row>
      <ToastContainer/>

      {/* Add Modal */}
      <Modal
        size="lg"
        isOpen={modal_list}
        toggle={() => {
          tog_list();
        }}
        centered
        id="imgUpgrade2"
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => {
            tog_list();
          }}
        >
          Image Upgrade
        </ModalHeader>
        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            userAddData.handleSubmit();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div
              className="mt-3 mt-lg-0"
              style={{ margin: "auto", display: "table" }}
            >
              <table>
                <tr>
                  <td>Image Path</td>
                  <td>:</td>
                  <td width="500px">
                    <input
                      type="text"
                      id="path"
                      className="form-control"
                      onChange={userAddData.handleChange}
                      onBlur={userAddData.handleBlur}
                      placeholder="Enter Image path"
                      required
                      width="600px"
                    />
                  </td>
                </tr>
                <tr>
                  <td>User Name</td>
                  <td>:</td>
                  <td>
                    <input
                      type="text"
                      id="username"
                      className="form-control"
                      onChange={userAddData.handleChange}
                      onBlur={userAddData.handleBlur}
                      placeholder="Enter Username"
                      required
                    />
                  </td>
                </tr>
                <tr>
                  <td>Password</td>
                  <td>:</td>
                  <td>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      className="form-control"
                      onChange={userAddData.handleChange}
                      onBlur={userAddData.handleBlur}
                      placeholder="Enter Password"
                      required
                    />
                  </td>
                </tr>
                {/* <tr>
                  <td>Configuration Migration</td>
                  <td>:</td>
                  <td>
                    <select
                      className="form-select"
                      data-trigger
                      name="configmigration"
                      onChange={userAddData.handleChange}
                      onBlur={userAddData.handleBlur}
                      required
                    >
                      <option value="yes" selected>
                        Yes
                      </option>
                      <option value="no">No</option>
                    </select>
                  </td>
                </tr> */}
                <tr>
                  <td>Skip platform check</td>
                  <td>:</td>
                  <td>
                    <select
                      className="form-select"
                      data-trigger
                      name="skipMigration"
                      onChange={userAddData.handleChange}
                      onBlur={userAddData.handleBlur}
                      required
                    >
                      <option value="true" selected>
                        Yes
                      </option>
                      <option value="false">No</option>
                    </select>
                  </td>
                </tr>
              </table>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_list(false)}
              >
                Close
              </button>
              <button
                type="submit"
                className="btn btn-success"
                id="add-btn"
                onClick={() => tog_list()}
              >
                Upgrade
              </button>
              {/* <button type="button" className="btn btn-success" id="edit-btn">
                Upgrade
              </button> */}
            </div>
          </ModalFooter>
        </form>
      </Modal>


      <ToastContainer />
      {/* Edit Modal */}
      <Modal isOpen={modal_edit} id="imgVersioning">
        <ModalHeader className="bg-light p-3" toggle={() => setmodal_edit(false)}>
          Image Versioning
        </ModalHeader>
       
        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div className="mb-3">
              <h4>Are you sure want to be switch?</h4>
              <p>{selversion}</p>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_edit(false)}
              >
                Close
              </button>
              <button
                type="submit"
                className="btn btn-success"
                id="switch"
                onClick={() => {
                  handleSwitch();
                }}
              >
                Switch
              </button>
              <button
                type="submit"
                className="btn btn-success"
                id="switchreboot"
                onClick={() => {
                  handleSwitchReboot();
                }}
              >
                Switch & Reboot
              </button>
            </div>
          </ModalFooter>
        </form>
      </Modal>

      <Modal
        isOpen={modal_delete}
        toggle={() => {
          tog_delete();
        }}
        className="modal fade zoomIn"
        id="deleteRecordModal"
        centered
      >
        <ModalHeader
          toggle={() => {
            tog_delete();
          }}
        ></ModalHeader>
        <ModalBody>
          <div className="mt-2 text-center">
            <lord-icon
              src="https://cdn.lordicon.com/gsqxdxog.json"
              trigger="loop"
              colors="primary:#f7b84b,secondary:#f06548"
              style={{ width: "100px", height: "100px" }}
            ></lord-icon>
            <div className="mt-4 pt-2 fs-15 mx-4 mx-sm-5">
              <h4>Are you sure ?</h4>
              <p className="text-muted mx-4 mb-0">
                Are you Sure You want to Remove this Record ?
              </p>
            </div>
          </div>
          <div className="d-flex gap-2 justify-content-center mt-4 mb-2">
            <button
              type="button"
              className="btn w-sm btn-light"
              onClick={() => setmodal_delete(false)}
            >
              Close
            </button>
            <button
              type="button"
              className="btn w-sm btn-danger "
              id="delete-record"
            >
              Yes, Delete It!
            </button>
          </div>
        </ModalBody>
      </Modal>











      {/* upgrade Modal */}
      <Modal
        size="lg"
        isOpen={modal_list_upgrade}
        centered
        id="imgUpgrade"
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => setmodal_list_upgrade(false)}
        >
          Image Upgrade
        </ModalHeader>
        
        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div
              className="mt-3 mt-lg-0"
              style={{ margin: "auto", display: "table" }}
            >
              Are you sure want to reboot {deviceIpAddress}?
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_list_upgrade(false)}
              >
                Close
              </button>
              <button
                type="submit"
                className="btn btn-success"
                id="add-btn"
                onClick={() => handleReboot() }
              >
                Reboot
              </button>
              {/* <button type="button" className="btn btn-success" id="edit-btn">
                Upgrade
              </button> */}
            </div>
          </ModalFooter>
        </form>
      </Modal>
    </React.Fragment>
  );
};

export default Upgrade;