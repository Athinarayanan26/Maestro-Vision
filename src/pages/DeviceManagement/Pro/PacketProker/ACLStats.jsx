import React, {
  useState,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from "react";
import { useAdvancedPacketBroker } from "../../../Routing/PacketBrokerNewDesign/PacketBrokerThreePane/Context/Context.js";
import { useParams } from "react-router-dom";
import { Table } from "reactstrap";
import NoDataFound from "../NoData";
import { useDispatch, useSelector } from "react-redux";
import { getAclStatsData } from "../../../../store/actions";

const ACLStats = forwardRef(function ACLStats({ groupId }, ref) {
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();
  const contextData = useAdvancedPacketBroker() || {};
  const deviceIpAddress = contextData.deviceId || null;

  const { pro_aclStatsLoading, pro_getaclstatsdata } = useSelector((state) => ({
    pro_aclStatsLoading: state?.AdvancedPP_reducer?.pro_aclStatsLoading,
    pro_getaclstatsdata: state?.AdvancedPP_reducer?.pro_getaclstatsdata,
  }));

  const fetchACLStats = async () => {
    const ACL_id = groupId.replace("Group ", "group_");
    let payload={
       deviceId: deviceIpAddress ? deviceIpAddress : deviceId, group: ACL_id
        }
    if (ACL_id && !pro_aclStatsLoading) {
      dispatch(getAclStatsData(payload));
    }
  };

  useEffect(() => {
    fetchACLStats();
    const interval = setInterval(() => {
      fetchACLStats();
    }, 10000);
    return () => clearInterval(interval);
  }, [groupId, deviceId]);

  const getFilteredData = () =>
    Object.entries(pro_getaclstatsdata || {}).sort(([a], [b]) =>
      a.localeCompare(b)
    );

  useImperativeHandle(ref, () => ({
    fetchData: () => {
      fetchACLStats();
    },
  }));

  const filteredData = getFilteredData();
  return (
    <div style={{ maxHeight: "400px", overflowY: "auto" }}>
      <Table bordered striped>
        <thead
          style={{
            position: "sticky",
            top: 0,
            backgroundColor: "white",
            zIndex: 1,
          }}
        >
          <tr>
            <th style={{ textAlign: "center" }}>Rules</th>
            <th style={{ textAlign: "center" }}>Count</th>
          </tr>
        </thead>
        <tbody>
          {pro_aclStatsLoading ? (
          <tr>
            <td colSpan={2} style={{ textAlign: "center" }}>
              Loading...
            </td>
          </tr>
        ) : !pro_getaclstatsdata.empty ? (
          filteredData.map(([key, value], index) => (
            <tr key={index}>
              <td>{key}</td>
              <td style={{ textAlign: "center" }}>{value}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={2}>
              <NoDataFound />
            </td>
          </tr>
        )}
      </tbody>
      </Table>
    </div>
  );
});

export default ACLStats;
