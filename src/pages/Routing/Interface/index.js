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
import { BsFillCaretUpSquareFill } from "react-icons/bs";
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
  const interfaceDataSet = useSelector((state) => state.Interface_reducer.interfaceData);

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
  const [deviceID, setDeviceID] = useState()




  const chosenDeviceInfo = (event, deviceInfo) => {
    setInterfaceData([]);
    setShowDeviceSelection(false);
    setDeviceInfo(deviceInfo);
    dispatch(getInterfaceData(deviceInfo.deviceId));
  };

  useEffect(() => {
    setInterfaceData(interfaceDataSet?.interfaceList);
    setPiuInterfaceData(interfaceDataSet?.piuList);
  }, [interfaceDataSet]);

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
        {interfaceDataSet?.interfaceList?.length > 0 && !showDeviceSelection ? (
          <>
            {deviceInfo.osVersion === "goldstone" && (
              <div
                className="d-flex flex-wrap gap-3 justify-content-around px-2"
                style={{ width: "85vw" }}
              >
                {(piuInterfaceData || []).map((piu) => {

                  return (
                    <div
                      key={piu?.name}
                      className="border rounded-3 d-flex align-items-center p-2"
                      style={{
                        backgroundColor: '#ffffff',
                        transition: 'background-color 0.3s ease',
                        ':hover': {
                          backgroundColor: 'red',
                          width: "85vw"
                        }
                      }}
                      onClick={() => {
                        setGoldstoneModalProps(piu);
                        setModalProps({ section: deviceInfo.osVersion });
                        setDeviceID(interfaceDataSet.interfaceList[0].deviceId)
                        setShowModal(true);
                      }}
                    >
                      <span className="ps-2">{piu?.name}</span>
                      <div className="d-flex align-items-center flex-column justify-content-between">
                        <img src={newtworkTap} width={90} height={50} />
                      </div>
                    </div>
                  );
                })}
                <hr />
              </div>
            )}

            {/* <div className="mb-5">
              {deviceInfo.osVersion === "goldstone" && (
                <div
                className="d-flex flex-wrap gap-3 justify-content-around px-2"
                style={{ width: "85vw" }}
                  key={interfaces}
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
                  {piuInterfaceData.map((piu) => {
                    return (
                      <div
                        key={piu.name}
                        className="border rounded-3 d-flex align-items-center p-2"
                        style={{
                          backgroundColor: "#ffffff",
                          transition: "background-color 0.3s ease",
                          ":hover": {
                            backgroundColor: "red",
                          },
                        }}
                        onClick={() => {
                          // dispatch(getInterfaceConfigDatas({ deviceId: interfaces.deviceId, interfaceName: interfaces.name }));
                          setGoldstoneModalProps(piu);
                          setModalProps({ section: deviceInfo.osVersion });
                          setShowModal(true);
                        }}
                      >
                        <span className="ps-2">{piu.name}</span>
                        <div className="d-flex align-items-center flex-column justify-content-between">
                          <img src={newtworkTap} width={90} height={50} />
                        </div>
                      </div>
                    );
                  })}
                  <hr />
                </div>
              )}
            </div> */}

            <div className="mb-5">
              <h1 style={{ paddingLeft: "15px" }}>
                <b>Ethernet</b>
              </h1>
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
              deviceID={deviceID}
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
