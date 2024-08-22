import React, { useState, useEffect } from "react";
import { useAdvancedPacketBroker } from "../Context/Context";
import { getRuleStatData } from "../../../../../store/actions";
import { useSelector, useDispatch } from "react-redux";
import { BasicColumn2 } from "../../../../Charts/ColumnCharts";
import { UncontrolledTooltip } from "reactstrap";
import { Row, Col } from "reactstrap";

const MapRuleStatics = (props) => {
  const { EditMap, deviceId, DashboardOverviewTab } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const [mode, setMode] = useState("select");

  // set rule id
  const [status, setStatus] = useState("select");
  const [statnumber, setStatnumber] = useState(5);
  const [statid, setStatId] = useState("");

  const maprulestats = useSelector(
    (state) => state.PacketProker_reducer.maprulestats
  );

  useEffect(() => { 
    if (DashboardOverviewTab === 'mapRuleStatics' && deviceId) {
      const fetchData = () => {
        if (status === "select") {
          dispatch(
            getRuleStatData({
              deviceId: deviceId,
              mapId: EditMap?.mapId,
              count: statnumber,
            })
          );
        } else {
          const ruleidlist =
            statid.trim() !== "" ? statid.split(",").map(Number) : [];
          const sortedruleidlist = ruleidlist.sort((a, b) => a - b);
          dispatch(
            getRuleStatData({
              deviceId: deviceId,
              mapId: EditMap?.mapId,
              ruleList: sortedruleidlist,
            })
          );
        }
      };

      fetchData();
      if (EditMap?.mapId) {
        const intervalId = setInterval(fetchData, 30000);
        return () => {
          clearInterval(intervalId);
        };
      }
    }
  }, [status, statnumber, statid, deviceId, EditMap?.mapId, DashboardOverviewTab, dispatch]);

  const handleModeChange = (event) => {
    const newMode = event.target.value;
    setStatus(newMode);
    if (newMode === "select") {
      //setRuleIdsInput("");
    } else if (newMode === "search") {
      //setTopN(5);
    }
  };

  const applystatgraph = () => {
    if (!deviceId) return;
    
    if (status === "select") {
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap?.mapId,
          count: statnumber,
        })
      );
    } else {
      const ruleidlist =
        statid.trim() !== "" ? statid.split(",").map(Number) : [];
      const sortedruleidlist = ruleidlist.sort((a, b) => a - b);
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap?.mapId,
          ruleList: sortedruleidlist,
        })
      );
    }
  };

  const statData = [];
  const statLabel = [];
  if (maprulestats !== undefined) {
    Object.values(maprulestats).forEach((values) => {
      statData.push(parseInt(values.counters));
      statLabel.push("Rule " + values.ruleId);
    });
  }
  return (
    <React.Fragment>
      <Row className="mt-2">
        <Col md={3} className="d-flex justify-content-center">
          <label className="radio-label w-100">
            <input
              type="radio"
              value="select"
              checked={status === "select"}
              onChange={handleModeChange}
            />
            <UncontrolledTooltip placement="bottom" target="numberoftoprules">
              Enter number of top rules
            </UncontrolledTooltip>
            <input
              id="numberoftoprules"
              name="select"
              type="number"
              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
              value={statnumber}
              placeholder="Enter Count"
              min="1"
              className="form-control w-100"
              onInput={(event) => setStatnumber(event.target.value)}
              disabled={status === "search"} // Disable if mode is 'search'
            />
          </label>
        </Col>

        <Col md={9} className="d-flex justify-content-center">
          <label className="radio-label w-100">
            <input
              type="radio"
              value="search"
              checked={status === "search"}
              onChange={handleModeChange}
            />
            <UncontrolledTooltip placement="bottom" target="ruleidsepbycomma">
              Enter Rule id separate by ( , )
            </UncontrolledTooltip>
            <input
              id="ruleidsepbycomma"
              name="search"
              type="text"
              value={statid}
              placeholder="Enter Rule id"
              className="form-control flex-grow-1 mx-2"
              onInput={(event) => setStatId(event.target.value)}
              disabled={status === "select"}
            />
            <button
              className="btn btn-success create-map-btn"
              onClick={applystatgraph}
              disabled={!deviceId}
            >
              <i className="ri-refresh-line"></i>
            </button>
          </label>
        </Col>
      </Row>
      <Row className="mt-2 w-100">
        <Col md={12} className="d-flex">
          {mode === "select" ? (
            <span className="radio-label w-100 text-center">
              <p style={{ fontSize: '14px', margin: 0 }}>Top {isNaN(statnumber) ? "" : statnumber} Active Flows</p>
            </span>
          ) : mode === "search" ? (
            <span className="radio-label w-100 text-center">
              <b>Stats of Specified Rules</b>
            </span>
          ) : null}
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <div className="chart-container" style={{ width: '100%' }}>
            <BasicColumn2 data={statData}
              label={statLabel} dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]' />
          </div>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default MapRuleStatics;
