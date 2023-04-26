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
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getDevicesData());
  }, [dispatch]);

  const deviceList = useSelector(
    (state) => state.DevicesListData.getDevicesData
  );

  return (
    <>
      {showDeviceSelection ? (
        <>
          <div className="float-end d-flex justify-content-end">
            <InputGroup className="mb-3 border border-dark">
              <Form.Control
                placeholder="Device Id"
                aria-label="Recipient's username"
                aria-describedby="basic-addon2"
              />
             <BsSearch className="fs-2 bg-light m-2" onClick={(event) => console.log(event.target.value)}/>
            </InputGroup>
          </div>

          <Col className="d-flex flex-col align-items-start justify-content-around w-75">
            {(deviceList || []).map((item, key) => (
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
        </>
      ) : (
        ""
      )}
    </>
  );
}
