import React, { useEffect, useState } from "react";
import { Col, Container, Row, Card, CardBody } from "reactstrap";
import Devices from "../../DeviceList/Devices";
import BreadCrumb from "../../../Components/Common/BreadCrumb";
import { useSelector, useDispatch } from "react-redux";
import {
  getInterfaceData,
  getInterfaceConfigDatas,
} from "../../../store/Interfaces/action";
import { BsCheckCircle } from "react-icons/bs";
import { CgArrowLongRightL } from "react-icons/cg";
import { BsFillCaretUpSquareFill, BsArrowUpCircleFill } from "react-icons/bs";
import { Button } from "react-bootstrap";
import { Modals } from "../../Layer/XConnect/Modal";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import "../XConnect/App.css";
import newtworkTap from "../../../assets/images/nw-taps.png";
import { SpaceBar } from "@mui/icons-material";
const Interface = (props) => {
  document.title = "PALC | Interface";
  const dispatch = useDispatch();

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
  const [rightColumn, setRightColumn] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState({});
  const [i, sI] = useState(false);
  const [initNodes, setInitNodes] = useState([]);
  const initEdges = [];

  const chosenDeviceInfo = (event, deviceInfo) => {
    console.log();
    setInterfaceData([]);
    setShowDeviceSelection(false);
    setDeviceInfo(deviceInfo);
    dispatch(getInterfaceData(deviceInfo.deviceId));
  };
  const inter = useSelector((state) => {
    return state.TopologyLogsData;
  });
  console.log("inter", inter);

  useEffect(() => {
    setInterfaceData(interfaceDataSet);
  }, [interfaceDataSet]);

  const PIUINTERFACE = [
    { piu: "PIU 1" },
    { piu: "PIU 2" },
    { piu: "PIU 3" },
    { piu: "PIU 4" },
    { piu: "PIU5" },
    { piu: "PIU6" },
    { piu: "PIU7" },
    { piu: "PIU8" },
  ];

  return (
    <React.Fragment>
      <div className="page-content">
        {showDeviceSelection ? (
          <Container fluid>
            <BreadCrumb title="Interface" pageTitle="Dashboards" />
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
        )}
      </div>


      {!showDeviceSelection ? (
        <>
          <div className="d-flex justify-content-end px-5 ">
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
          </div>
        </>
      ) : (
        ""
      )}
      {interfaceData.length > 0 && !showDeviceSelection ? (
        <>



          {deviceInfo.osVersion === "goldstone" && (
            <div className="mb-5">
              <h1 className="Interface-Space" style={{ paddingLeft: '15px' }}><b>Transponder</b></h1>

            </div>
          )}

          <div className="mb-5">
            {deviceInfo.osVersion === "goldstone" && (
              <div
                className="d-flex flex-wrap gap-3 justify-content-around px-2"
                style={{ width: "85vw" }}
              >
                {PIUINTERFACE.map((piu, interfaces) => {
                  return (
                    <div
                      key={piu.piu}
                      className="border rounded-3 d-flex align-items-center p-2"
                      style={{
                        backgroundColor: '#ffffff',
                        transition: 'background-color 0.3s ease',
                        ':hover': {
                          backgroundColor: 'red',
                        }
                      }}
                      onClick={() => {
                        dispatch(getInterfaceConfigDatas({ deviceId: interfaces.deviceId, interfaceName: interfaces.name }));
                        setGoldstoneModalProps(interfaces);
                        setModalProps({ section: deviceInfo.osVersion });
                        setShowModal(true);
                      }}
                    >
                      <span className="ps-2">{piu.piu}</span>
                      <div className="d-flex align-items-center flex-column justify-content-between">
                        <img src={newtworkTap} width={90} height={50} />
                      </div>
                    </div>
                  );
                })}
                <hr />
              </div>

            )}
          </div>

          <div className="mb-5">
            <h1 style={{ paddingLeft: '15px' }}><b>Ethernet</b></h1>
          </div>

          <div
            className="d-flex flex-wrap gap-3 justify-content-around px-2"
            style={{ width: "80vw" }}
          >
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
                    setModalProps({ section: deviceInfo.osVersion });
                    setShowModal(true);
                  }}
                >

                  <div>
                    {interfaces.operationStatus === "up" ? (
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
                    {deviceInfo.osVersion === "sonic"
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
          // configuringMap={configuringMap}
          // configuringRule={configuringRule}
          />
        </>
      ) : (
        ""
      )}
        {!showDeviceSelection ? (
          <Container fluid>
            <BreadCrumb title="Interface list" pageTitle="Dashboards" />
            <div className="d-flex justify-content-end px-5">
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
            </div>
          </Container>
        ) : (
          ""
        )}
        {interfaceData.length > 0 && !showDeviceSelection ? (
          <>
            <br />
            <div className="p-3">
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
                      setModalProps({ section: deviceInfo.osVersion });
                      setShowModal(true);
                    }}
                  >
                    <div>
                      {interfaces.operationStatus === "up" ? (
                        <BsArrowUpCircleFill
                          className="fs-2"
                          style={{ color: "green", width: "20px" }}
                        />
                      ) : (
                        <BsArrowUpCircleFill
                          className="fs-2"
                          style={{ color: "red", width: "20px" }}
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
                      {deviceInfo.osVersion === "sonic"
                        ? interfaces.port_speed.split("_")[1]
                        : interfaces.port_speed}
                      {deviceInfo.osVersion === "sonic"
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
              // configuringMap={configuringMap}
              // configuringRule={configuringRule}
            />
          </>
        ) : (
          ""
        )}
      </div>
    </React.Fragment>
  );
};

export default Interface;
