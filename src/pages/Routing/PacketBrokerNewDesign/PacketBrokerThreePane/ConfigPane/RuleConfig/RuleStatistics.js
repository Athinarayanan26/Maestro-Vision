import React, { useState, useEffect } from "react";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { getRuleStatData } from "../../../../../../store/actions";
import { useSelector, useDispatch } from "react-redux";
import { BasicColumn2 } from "../../../../../Charts/ColumnCharts";
import { UncontrolledTooltip } from "reactstrap";
import { Row, Col } from "reactstrap";

const HorizontalBarChart = ( ) => {
  const { EditMap, deviceId, cardHeaderTab } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const [mode, setMode] = useState("select");
  const [topN, setTopN] = useState(5);
  const [ruleIdsInput, setRuleIdsInput] = useState("");
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  // set rule id
  const [status, setStatus] = useState("select");
  const [statnumber, setStatnumber] = useState(5);
  const [statid, setStatId] = useState("");

  const maprulestats = useSelector(
    (state) => state.PacketProker_reducer.maprulestats
  );

  useEffect(() => {
    if (cardHeaderTab === "3") {
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap?.mapId,
          count: statnumber,
        })
      );
    }
  }, [dispatch, cardHeaderTab]);

  const handleModeChange = (event) => {
    const newMode = event.target.value;
    setStatus(newMode);
    if (newMode === "select") {
      //setRuleIdsInput("");
    } else if (newMode === "search") {
      //setTopN(5);
    }
  };

  var sortedruleidlist = [];
  const applystatgraph = (data) => {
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
      sortedruleidlist = ruleidlist.sort(function (a, b) {
        return a - b;
      });
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap?.mapId,
          ruleList: sortedruleidlist,
        })
      );
    }
  };

  useEffect(() => {
    if (cardHeaderTab === "3") {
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
          const tempidlist =
            statid.trim() !== "" ? statid.split(",").map(Number) : [];
          sortedruleidlist = tempidlist.sort(function (a, b) {
            return a - b;
          });
          dispatch(
            getRuleStatData({
              deviceId: deviceId,
              mapId: EditMap?.mapId,
              ruleList: tempidlist,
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
  }, [status, statnumber, statid, deviceId, EditMap?.mapId]);

  const statData = [];
  const statLabel = [];
  if (maprulestats != undefined) {
    Object.values(maprulestats).map((values, index) => {
      statData.push(parseInt(values.counters));
      statLabel.push("Rule " + values.ruleId);
    });
  }
  // *************************************
  return (
    <React.Fragment>
      <Row>
        <Col md={3} className="d-flex justify-content-center">
          <label className="radio-label w-100">
            <input
              id="numberoftoprules"
              type="radio"
              value="select"
              checked={status === "select"}
              onChange={handleModeChange}
            />
            <UncontrolledTooltip placement="bottom" target="numberoftoprules">
              Enter number of top rules
            </UncontrolledTooltip>
            <input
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
        <Col md={3} className="d-flex justify-content-center align-items-center">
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
        <Col md={6} className="d-flex justify-content-center">
          <label className="radio-label w-100 d-flex align-items-center">
            <input
              id="ruleidsepbycomma"
              type="radio"
              value="search"
              checked={status === "search"}
              onChange={handleModeChange}
            />
            <UncontrolledTooltip placement="bottom" target="ruleidsepbycomma">
              Enter Rule id separate by ( , )
            </UncontrolledTooltip>
            <input
              name="search"
              type="text"
              value={statid}
              placeholder="Enter Rule id separate by ( , )"
              className="form-control flex-grow-1 mx-2"
              onInput={(event) => setStatId(event.target.value)}
              disabled={status === "select"} // Disable if mode is 'select'
            />
            <button
              className="btn btn-success create-map-btn"
              onClick={applystatgraph}
            >
              Apply
            </button>
          </label>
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

export default HorizontalBarChart;
