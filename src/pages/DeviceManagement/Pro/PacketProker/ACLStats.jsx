import React, { useEffect, useImperativeHandle, forwardRef } from "react";
import { useAdvancedPacketBroker } from "../../../Routing/PacketBrokerNewDesign/PacketBrokerThreePane/Context/Context.js";
import { useParams } from "react-router-dom";
import { Table } from "reactstrap";
import NoDataFound from "../NoData";
import { useDispatch, useSelector } from "react-redux";
import { getAclStatsData, resetAclStats } from "../../../../store/actions";
import axios from "axios";
import { PRO_CLEAR_ACL_STATS_URL } from "../../../../helpers/url_helper.js";
import { toast } from "react-toastify";

const ACLStats = forwardRef(function ACLStats({ groupId }, ref) {
  const dispatch = useDispatch();
  const { id: deviceIdFromParams } = useParams();
  const contextData = useAdvancedPacketBroker() || {};
  const deviceIpFromContext = contextData.deviceId || null;

  const { pro_aclStatsLoading, pro_getaclstatsdata } = useSelector(
    (state) => state?.AdvancedPP_reducer || {}
  );

  const fetchACLStats = () => {
    const ACL_id = groupId.replace("Group ", "group_");
    const payload = {
      deviceId: deviceIpFromContext || deviceIdFromParams,
      group: ACL_id,
    };

    if (ACL_id && !pro_aclStatsLoading) {
      dispatch(getAclStatsData(payload));
    }
  };

  useEffect(() => {
    fetchACLStats();
    const interval = setInterval(() => {
      fetchACLStats();
    }, 15000);

    return () => {
      dispatch(resetAclStats([]));
      clearInterval(interval);
    };
  }, []);

  useImperativeHandle(ref, () => ({
    fetchData: fetchACLStats,
    handleClear: handleClear,
    reloadStats: fetchACLStats,
  }));

  const handleClear = () => {
    const payload = {
      deviceId: deviceIpFromContext || deviceIdFromParams,
      "/": 0,
    };
    axios.post(PRO_CLEAR_ACL_STATS_URL, payload).then((res) => {
      toast.success(res.message);
      fetchACLStats();
    });
  };

  const filteredData = Object.entries(pro_getaclstatsdata || {});

  return (
    <div style={{ maxHeight: "400px", overflowY: "auto" }}>
      <Table bordered striped>
        <thead
          style={{
            position: "sticky",
            top: 0,
            backgroundColor: "#fff",
            zIndex: 1,
          }}
        >
          <tr>
            <th style={{ textAlign: "center" }}>Rules</th>
            <th style={{ textAlign: "center" }}>Count</th>
          </tr>
        </thead>
        <tbody>
          {!pro_getaclstatsdata.empty ? (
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
