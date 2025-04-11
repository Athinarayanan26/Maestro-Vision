import React, {
  useState,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from "react";
import { useParams } from "react-router-dom";
import { Table, Spinner } from "reactstrap";
import NoDataFound from "../NoData";
import { useDispatch, useSelector } from "react-redux";
import { getAclStatsData } from "../../../../store/actions";

const ACLStats = forwardRef(function ACLStats({ groupId }, ref) {
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();

  const [loading, setLoading] = useState(false);

  const { pro_aclStatsLoading, pro_getaclstatsdata } = useSelector((state) => ({
    pro_aclStatsLoading: state?.AdvancedPP_reducer?.pro_aclStatsLoading,
    pro_getaclstatsdata: state?.AdvancedPP_reducer?.pro_getaclstatsdata,
  }));

  const fetchACLStats = async () => {
    const ACL_id = groupId.replace("Group ", "group_");
    if (ACL_id && !pro_aclStatsLoading) {
      dispatch(getAclStatsData({ deviceId, group: ACL_id }));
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
          {getFilteredData().length > 0 ? (
            getFilteredData().map(([key, value], index) => (
              <tr key={index}>
                <td>{key}</td>
                <td style={{ textAlign: "center" }}>
                  {loading ? (
                    <Spinner
                      size="sm"
                      style={{ width: "20px", height: "20px" }}
                    />
                  ) : (
                    value
                  )}
                </td>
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
