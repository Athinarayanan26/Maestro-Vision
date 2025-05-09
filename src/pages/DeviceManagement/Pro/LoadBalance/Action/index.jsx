import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Col, Input, Row } from "reactstrap";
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

  const actionList =
    useSelector(
      (state) => state?.AdvancedPP_reducer?.pro_getactiondata?.ActionList
    ) || {};

  const pro_actionLoading = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_actionLoading
  );

  const pro_getactiondatabyid = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_getactiondatabyid
  );

  const pro_getActionLoading = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_getActionLoading
  );

  const pro_deleteactiondata = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_deleteactiondata
  );

  const pro_createactiondata = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_createactiondata
  );

  const pro_updateactiondata = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_updateactiondata
  );

  useEffect(() => {
    if (deviceId && pro_actionLoading) {
      setActiveTab("");
      dispatch(getActionData({ deviceId }));
    }
  }, [deviceId, pro_deleteactiondata, pro_createactiondata, dispatch]);

  useEffect(() => {
    if (
      deviceId &&
      !pro_getActionLoading &&
      activeTab &&
      activeTab !== "New Action"
    ) {
      dispatch(getActionDataById({ deviceId, id: activeTab }));
    }
  }, [deviceId, pro_updateactiondata, activeTab, dispatch]);

  const handleSelectAction = (key) => {
    if (key === "New Action") {
      setIsNewAction(true);
      setActiveTab(key);
    } else {
      setActiveTab(key);
      setIsNewAction(false);
      !pro_getActionLoading &&
        key &&
        dispatch(getActionDataById({ deviceId, id: key }));
    }
  };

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
