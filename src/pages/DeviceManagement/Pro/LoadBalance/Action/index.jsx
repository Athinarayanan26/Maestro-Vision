import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Button, Col, Input, Nav, Row, UncontrolledTooltip } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  getActionData,
  getActionDataById,
} from "../../../../../store/AdvancedPacketBroker/action";
import ActionConfiguration from "./ActionConfiguration";
import Loader from "../../../../../Components/Common/Loader";
import { LoadingState } from "../../Interfaces/IngressGroup/IngressCommon";

const LoadBalance = () => {
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();
  const [isNewAction, setIsNewAction] = useState(false);
  const [activeTab, setActiveTab] = useState(null);

  const {
    actionList,
    pro_actionLoading,
    pro_deleteactiondata,
    pro_getactiondatabyid,
    pro_createactiondata,
    pro_updateactiondata,
  } = useSelector((state) => ({
    actionList: state?.AdvancedPP_reducer?.pro_getactiondata?.ActionList || {},
    pro_actionLoading: state?.AdvancedPP_reducer?.pro_actionLoading,
    pro_getactiondatabyid: state?.AdvancedPP_reducer?.pro_getactiondatabyid,
    pro_deleteactiondata: state?.AdvancedPP_reducer?.pro_deleteactiondata,
    pro_createactiondata: state?.AdvancedPP_reducer?.pro_createactiondata,
    pro_updateactiondata: state?.AdvancedPP_reducer?.pro_updateactiondata,
  }));

  useEffect(() => {
    if (deviceId) {
      setActiveTab("");
      dispatch(getActionData({ deviceId }));
    }
  }, [deviceId, pro_deleteactiondata, pro_createactiondata, dispatch]);

  useEffect(() => {
    if (deviceId && activeTab !== "New Action") {
      dispatch(getActionDataById({ deviceId, id: activeTab }));
    }
  }, [deviceId, pro_updateactiondata, activeTab, dispatch]);

  const handleSelectAction = useCallback(
    (key) => {
      if (key === "New Action") {
        setIsNewAction(true);
        setActiveTab(key);
      } else {
        setActiveTab(key);
        setIsNewAction(false);
        dispatch(getActionDataById({ deviceId, id: key }));
      }
    },
    [deviceId, dispatch]
  );

  const handleRefresh = useCallback(
    (type) => {
      if (deviceId) {
        if (type === "hard") {
          setActiveTab("");
          setIsNewAction(false);
        }
        dispatch(getActionData({ deviceId }));
      }
    },
    [deviceId, dispatch]
  );

  if (pro_actionLoading) {
    return <LoadingState />;
  }

  return (
    <div className="position-relative">
      {/* Refresh & Create Buttons */}
      <Row className="d-flex align-items-center   gap-2 p-2 bg-white rounded">
        <Col md={2} className="mb-1">
          <Input
            type="select"
            value={activeTab || ""}
            onChange={(e) => handleSelectAction(e.target.value)}
          >
            <option value="" disabled hidden>
              Select an Action
            </option>
            <option value="New Action">Create Action</option>
            {Object.keys(actionList).map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Input>
        </Col>
      </Row>{" "}
      {pro_getactiondatabyid.loader ? (
        <Loader />
      ) : activeTab ? (
        <ActionConfiguration
          actionId={activeTab}
          isNewAction={isNewAction}
          handleRefresh={handleRefresh}
        />
      ) : (
        <div className="text-center mt-5 p-5">
          <h4 className="text-muted">Select an action to view configuration</h4>
        </div>
      )}
    </div>
  );
};

export default LoadBalance;
