import React, { useCallback, useState, useRef, useEffect } from "react";

//redux
import { useSelector, useDispatch } from "react-redux";
import { getDevicesData } from "../../store/DevicesList/action";

import { Card, CardBody, Col, Row } from "reactstrap";
import { InputGroup, Form } from "react-bootstrap";

import { BsSearch } from "react-icons/bs";

export default function Devices({
  showDeviceSelection,
  setShowDeviceSelection,
  chosenDeviceInfo,
  filterDevice
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getDevicesData());
  }, [dispatch]);

  const deviceList = useSelector(
    (state) => state.DevicesListData.getDevicesData
  );

  useEffect(() => {
    if (filterDevice != 'none')
    setFilterDeviceList(deviceList.filter(device => device.osVersion === filterDevice));
    else setFilterDeviceList(deviceList)
  }, [deviceList]);

  const searchByDeviceId = (val) => {
    if (!val) {
      setFilterDeviceList(deviceList);
    } else {
      setFilterDeviceList(
        deviceList.filter((device) => device.deviceId.includes(val))
      );
    }
  };
  const [filteredDeviceList, setFilterDeviceList] = useState([]);

  return (
    <>
      {showDeviceSelection ? (
        <div>
          <div className="d-flex align-items-end flex-column">
            <InputGroup className="mb-3 border border-dark w-25" style={{float:'inline-end'}}>
              <Form.Control
                placeholder="Device Id"
                aria-label="Recipient's username"
                aria-describedby="basic-addon2"
                onChange={(e) => searchByDeviceId(e.target.value)}
              />
              <BsSearch
                className="fs-2 bg-light m-2"
                onClick={(event) => console.log(event.target.value)}
              />
            </InputGroup>
          </div>
          <Col className="d-flex justify-content-around">
            {(filteredDeviceList || []).map((item, key) => (
              <Card
                key={key}
                onClick={(e) => chosenDeviceInfo(e, item)}
                style={{ cursor: "pointer" }}
              >
                <CardBody>
                  <div className="d-flex align-items-center">
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-light text-primary rounded-circle fs-3">
                        <i
                          className={
                            "align-middle " + "ri-money-dollar-circle-fill"
                          }
                        ></i>
                      </span>
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <p className="text-uppercase fw-semibold fs-2 text-muted mb-1">
                        {item.deviceId}
                      </p>
                      <h4 className=" mb-0">{item.osVersion}</h4>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </Col>
        </div>
      ) : (
        ""
      )}
    </>
  );
}
