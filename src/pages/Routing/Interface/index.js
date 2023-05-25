import React, { useEffect, useState } from "react";
import {
  Button,
  Badge,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  ListGroup,
  ListGroupItem,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Row,
  FormGroup,
  Label,
  Input,
  UncontrolledTooltip,
} from "reactstrap";
import Devices from "../../DeviceList/Devices";
import BreadCrumb from "../../../Components/Common/BreadCrumb";
import { useSelector, useDispatch } from "react-redux";
import {
  getInterfaceData,
  getInterfaceConfigDatas,
} from "../../../store/Interfaces/action";
import { BsCheckCircle } from "react-icons/bs";
import { CgArrowLongRightL } from "react-icons/cg";
import { BsFillCaretUpSquareFill } from "react-icons/bs";
import { Modals } from "../../Layer/XConnect/Modal";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import "../XConnect/App.css";
import newtworkTap from "../../../assets/images/nw-taps.png";
import Transpond from "../../../assets/images/transpondor.png";

import { SpaceBar } from "@mui/icons-material";
import { useParams } from 'react-router-dom';
const Interface = (props) => {
  document.title = "PALC | Interface";
  const dispatch = useDispatch();
const deviceIpAddress = useParams().id;
const deviceVersion = useParams().osVersion;

  //redux data
  const interfaceDataSet = useSelector(
    (state) => state.Interface_reducer.interfaceData
  );

  const [showDeviceSelection, setShowDeviceSelection] = useState(true);
  const toggleRightColumn = () => {
    setRightColumn(!rightColumn);
  };
  const [goldstonemodalProps, setGoldstoneModalProps] = useState();
  const [modalProps, setModalProps] = useState({ section: "" });
  const [filterDevice, setFilterDevice] = useState("none");
  const [listViewShow, setListViewShow] = useState(true);
  const [interfaceData, setInterfaceData] = useState([]);
  const [piuInterfaceData, setPiuInterfaceData] = useState([]);
  const [rightColumn, setRightColumn] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState({});
  const [deviceID, setDeviceID] = useState();

  const chosenDeviceInfo = (event, deviceInfo) => {
    setInterfaceData([]);
    setShowDeviceSelection(false);
    setDeviceInfo(deviceInfo);
    dispatch(getInterfaceData(deviceInfo.deviceId));
  };

  useEffect(() => {
    console.log(deviceIpAddress);
    dispatch(getInterfaceData(deviceIpAddress));
  }, [deviceIpAddress]);

  useEffect(() => {
    setInterfaceData(interfaceDataSet?.interfaceList);
    setPiuInterfaceData(interfaceDataSet?.piuList);
  }, [interfaceDataSet]);

  const [interfaceNodes, ups, downs] = [
    interfaceDataSet?.interfaceList?.length + interfaceDataSet?.piuList?.length,
    interfaceDataSet?.interfaceList?.filter(
      (interfaces) => interfaces.operation_status?.toLowerCase() === "up"
    ),
    interfaceDataSet?.interfaceList?.filter(
      (interfaces) => interfaces.operation_status?.toLowerCase() === "down"
    ),
  ];
  console.log(
    "🚀 ~ file: UserManagement.js:122 ~ UserManagement ~ ups, downs:",
    interfaceNodes,
    ups,
    downs
  );

  return (
    <React.Fragment>
      <ToastContainer />
      <div className="page-content">
        {/* {showDeviceSelection ? (
          <Container fluid>
            <Row>
              <Col className="col-xxl-12 order-xxl-0 order-first">
                <Row>
                  <Devices
                    showDeviceSelection={showDeviceSelection}
                    setShowDeviceSelection={setShowDeviceSelection}
                    filterDevice={filterDevice}
                    chosenDeviceInfo={chosenDeviceInfo}
                  />
                </Row>
              </Col>
            </Row>
          </Container>
        ) : (
          ""
        )} */}

        {/* {!showDeviceSelection ? ( */}
          <>
            <Row className="mb-3 pb-1">
              <Col xs={12}>
                <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                  <div className="flex-grow-1">
                    <h4 className="fs-18 mb-1">
                      Total Devices ({interfaceNodes}){" "}
                      <Badge color="success" id="reachabledevice">
                        {ups?.length} <i className="ri-arrow-up-line"></i>
                      </Badge>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="reachabledevice"
                      >
                        Reachable Devices
                      </UncontrolledTooltip>
                      &nbsp;
                      <Badge color="danger" id="unreachabledevices">
                      {downs?.length} <i className="ri-arrow-down-line"></i>
                      </Badge>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="unreachabledevices"
                      >
                        Unreachable Devices
                      </UncontrolledTooltip>
                      &nbsp;
                      <i
                        className="ri-arrow-left-circle-fill label-icon align-middle fs-24 me-1"
                        id="gobacktodevices"
                        onClick={() => {
                          setShowDeviceSelection(true);
                          setInterfaceData([]);
                        }}
                      ></i>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="gobacktodevices"
                      >
                        Go back to Devices
                      </UncontrolledTooltip>
                    </h4>
                    {/* <p className="text mb-0 fs-16">
                18 <i className="ri-arrow-up-line fs-20 text-success"></i>, 7
                <i className="ri-arrow-down-line fs-20 text-danger"></i>
              </p> */}
                  </div>
                  <div className="mt-3 mt-lg-0">
                    <form action="#">
                      <Row className="g-3 mb-0 align-items-center">
                        {/* <div className="col-sm-auto">
                    <div className="input-group">
                      <Flatpickr
                        className="form-control border-0 dash-filter-picker shadow"
                        options={{
                          mode: "range",
                          dateFormat: "d M, Y",
                          defaultDate: ["01 Jan 2022", "31 Jan 2022"],
                        }}
                      />
                      <div className="input-group-text bg-primary border-primary text-white">
                        <i className="ri-calendar-2-line"></i>
                      </div>
                    </div>
                  </div> */}
                        <div className="col-auto"></div>
                        <div className="col-auto">
                          <Col className="col-sm">
                            <div className="d-flex justify-content-sm-end">
                              <div className="search-box ms-2">
                                <input
                                  type="text"
                                  className="form-control search"
                                  placeholder="Search Device id"
                                  id="searchdevicelist"
                                  onChange={() => {}}
                                />
                                <i className="ri-search-line search-icon"></i>
                              </div>
                            </div>
                            <UncontrolledTooltip
                              placement="bottom"
                              target="searchdevicelist"
                            >
                              Give Device IP Address to search
                            </UncontrolledTooltip>
                          </Col>
                        </div>
                        <div className="col-auto">
                          <button
                            type="button"
                            className="btn btn-primary btn-icon waves-effect waves-light layout-rightside-btn"
                            onClick={props.rightClickBtn}
                            id="tooltipBottom"
                          >
                            <i className="ri-refresh-line"></i>
                          </button>
                          <UncontrolledTooltip
                            placement="bottom"
                            target="tooltipBottom"
                          >
                            Refresh
                          </UncontrolledTooltip>
                        </div>
                      </Row>
                    </form>
                  </div>
                </div>
              </Col>
            </Row>
            {/* <div className="d-flex justify-content-end px-5 ">
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setShowDeviceSelection(true);
                  setInterfaceData([]);
                }}
              >
                Choose Device
              </Button>
            </div> */}
          </>
        {/* ) : (
          ""
        )} */}
        {/* {interfaceDataSet?.interfaceList?.length > 0 && !showDeviceSelection ? ( */}
          <>
            {deviceVersion === "goldstone" && (
              <>
                {piuInterfaceData?.length !== 0 && (
                  <div className="mb-5">
                    <h1 style={{ paddingLeft: "15px" }}>
                      <b>Transponder</b>
                    </h1>
                    {/* Other transponder content */}
                  </div>
                )}
                <div
                  className="d-flex flex-wrap gap-3 justify-content-around px-2"
                  style={{ minWidth: "218px !important" }}
                >
                  {(piuInterfaceData || []).map((piu) => {
                    return (
                      <div
                        key={piu?.name}
                        className="border border-dark rounded-3 d-flex align-items-center p-2 interfaces-list"
                        // style={{
                        //   backgroundColor: '#ffffff',
                        //   transition: 'background-color 0.3s ease',
                        //   ':hover': {
                        //     backgroundColor: 'red',
                        //   }
                        // }}
                        onClick={() => {
                          setGoldstoneModalProps(piu);
                          setModalProps({ section: deviceVersion });
                          setDeviceID(
                            interfaceDataSet.interfaceList[0].deviceId
                          );
                          setShowModal(true);
                        }}
                      >
                        <span className="ps-2">
                          <b>
                            <h5>{piu?.name}</h5>
                          </b>
                        </span>
                        <div className="d-flex align-items-center flex-column justify-content-between">
                          <img src={Transpond} width={90} height={50} />
                        </div>
                      </div>
                    );
                  })}
                  <hr />
                </div>
              </>
            )}
            <div className="d-flex flex-wrap gap-3 justify-content-around px-2">
              {(interfaceData || []).map((interfaces) => {
                return (
                  <div
                    key={interfaces}
                    className="border border-dark rounded-3 d-flex align-items-center p-2 interfaces-list"
                    onClick={() => {
                      dispatch(
                        getInterfaceConfigDatas({
                          deviceId: interfaces.deviceId,
                          interfaceName: interfaces.name,
                        })
                      );
                      setGoldstoneModalProps(interfaces);
                      setModalProps({ section: deviceVersion });
                      setShowModal(true);
                    }}
                  >
                    <div>
                      {interfaces?.operation_status?.toLowerCase() === "up" ? (
                        <BsFillCaretUpSquareFill
                          className="fs-2"
                          style={{ color: "green" }}
                        />
                      ) : (
                        <BsFillCaretUpSquareFill
                          className="fs-2"
                          style={{ color: "red" }}
                        />
                      )}
                    </div>
                    <span htmlFor="text" className="ps-2">
                      {interfaces.name}
                    </span>
                    <div className="d-flex align-items-center flex-column justify-content-between">
                      <BsCheckCircle />
                      <img src={newtworkTap} width={90} height={50} />
                    </div>
                    <div className="d-flex flex-column align-items-center flex-wrap">
                      <CgArrowLongRightL />
                      {deviceVersion === "sonic"
                        ? interfaces.port_speed.split("_")[1]
                        : interfaces.port_speed}
                    </div>
                  </div>
                );
              })}
            </div>
            <Modals
              showModal={showModal}
              setShowModal={setShowModal}
              modalProps={modalProps}
              goldstonemodalProps={goldstonemodalProps}
              deviceID={deviceID}
              // configuringMap={configuringMap}
              // configuringRule={configuringRule}
            />
          </>
        {/* ) : (
          ""
        )} */}
      </div>
    </React.Fragment>
  );
};

export default Interface;
