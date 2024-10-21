import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Input, Button, Spinner } from "reactstrap";
import { deleteRuleData } from "../../../../../../store/actions";
import Table from "react-bootstrap/Table";
import axios from "axios";
import { FaEdit, FaEraser, FaTrashAlt } from "react-icons/fa";
import Pagination from "react-bootstrap/Pagination";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { CLEAR_MAP_COUNTERS, CLEAR_RULE_COUNTERS, GET_RULE_DATA, GET_RULE_DATA_BY_ID } from "../../../../../../helpers/url_helper";
import { UncontrolledTooltip } from "reactstrap";
import { toast } from 'react-toastify';
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';

const RuleList = (props) => {
  const { EditMap, deviceId, setEditRuleData, isAdmin, ConfTab, setConfTab, setRuleIdList } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const [getRuleData, setgetRuleData] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [noDataMessage, setNoDataMessage] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const ruleSuccess = useSelector(
    (state) => state?.PacketProker_reducer?.setRule_red
  );
  const DeleteRule = useSelector(
    (state) => state?.PacketProker_reducer?.delRule_red
  );
  const [ruleIdSortDirection, setRuleIdSortDirection] = useState("ASC");
  const [statsSortDirection, setStatsSortDirection] = useState("ASC");
  const [loadingRuleIds, setLoadingRuleIds] = useState({});
  const [clearingCounters, setClearingCounters] = useState({});
  const [clearingAllCounters, setClearingAllCounters] = useState(false);

  const fetchRuleData = (sortDirection, column) => {
    setRuleIdList([]);
    setIsSearching(true);
    const requestBody = {
      mapId: EditMap?.mapId,
      deviceId: deviceId,
      pageNo: currentPage,
      pageSize: 10,
      sortBy: column === undefined ? "ruleId" : column,
      sortOrder: sortDirection === undefined ? "ASC" : sortDirection,
      ruleId: searchQuery === "" ? null : searchQuery,
    };

    axios
      .post(GET_RULE_DATA, requestBody)
      .then((response) => {
        if (response?.ruleResponseListDTO && response.ruleResponseListDTO.length > 0) {
          setgetRuleData(response?.ruleResponseListDTO);
          const ruleIds = response?.ruleResponseListDTO.map(rule => rule.ruleId);
          setRuleIdList(ruleIds);
          setTotalCount(response?.totalSize);
          setNoDataMessage("");
        } else {
          setgetRuleData([]);
          setRuleIdList([]);
          setTotalCount(0);
          if (searchQuery) {
            setNoDataMessage("Searched Rule Could not be found");
          } else {
            setNoDataMessage("No data found");
          }
        }
      })
      .catch((error) => {
        console.error("Error fetching rules:", error);
        setNoDataMessage("Error fetching rules");
      })
      .finally(() => {
        setIsSearching(false);
      });
  };

  useEffect(() => {
    fetchRuleData(ruleIdSortDirection, "ruleId");
  }, [
    currentPage,
    deviceId,
    ruleIdSortDirection,
    ruleSuccess,
    DeleteRule,
    EditMap?.mapId
  ]);

  const handlePagination = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handlePreviousPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  const handleNextPage = (e) => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  const totalPages = Math.ceil(totalCount / 10);

  const handleSort = (column) => {
    if (column === "ruleId") {
      const newDirection = ruleIdSortDirection === "ASC" ? "DESC" : "ASC";
      setRuleIdSortDirection(newDirection);
      fetchRuleData(newDirection, column);
    } else if (column === "counters") {
      const newDirection = statsSortDirection === "ASC" ? "DESC" : "ASC";
      setStatsSortDirection(newDirection);
      fetchRuleData(newDirection, column);
    }
  };

  var rulesList;
  if (getRuleData != []) {
    rulesList = getRuleData;
  }
  var configFilter = [];
  var mapidconfig;

  if (rulesList && rulesList != undefined) {
    Object.keys(rulesList).map((key) => {
      mapidconfig = rulesList[key];
      var insertArr = [];
      var filtersArr = [];
      var ruleIdArr = [];
      var statsArr = [];
      Object.keys(rulesList[key]).map((keys) => {
        if (keys == "ruleId") {
          ruleIdArr.push(rulesList[key][keys]);
        } else if (keys == "counters") {
          statsArr.push(
            rulesList[key][keys] === null ? "0" : rulesList[key][keys]
          );
        } else if (keys != "counters") {
          let result1 = [];
          result1 = [rulesList[key]].map(({ ruleId, counters, ...rest }) => ({
            ...rest,
          }));
          filtersArr.push(JSON.stringify(result1));
        }
      });
      configFilter?.push([
        ...insertArr,
        ruleIdArr,
        statsArr,
        JSON.stringify(JSON.parse(filtersArr[0])[0]),
      ]);
      insertArr = [];
    });
  }

  const onEditRules = async (id) => {
    if (ConfTab === "RuleList") {
      setLoadingRuleIds(prevState => ({ ...prevState, [id]: true }));
      let mapID = EditMap?.mapId;
      const apiUrl = GET_RULE_DATA_BY_ID;

      const requestData = {
        mapId: mapID,
        ruleId: id.toString(),
        deviceId: deviceId,
      };

      try {
        const response = await axios.post(apiUrl, requestData);
        mapID = null;
        setEditRuleData(response);
        props.onEditRule(id);
        setConfTab("RuleConf");
      } catch (error) {
        console.error("API error:", error);
        toast.error(`Error Getting Data of Rule ${id}`, {
          position: toast.POSITION.TOP_RIGHT,
          autoClose: 3000,
          toastId: "editRuleError",
        });
      } finally {
        setLoadingRuleIds(prevState => ({ ...prevState, [id]: false }));
      }
    }
  };

  const deleteRule = (ruleid) => {
    let ruleDataForDelete = {
      mapId: EditMap?.mapId,
      ruleId: ruleid.toString(),
      deviceId: deviceId,
    };

    dispatch(deleteRuleData(ruleDataForDelete));
  };

  const handleClearCounters = (ruleId) => {
    setClearingCounters(prevState => ({ ...prevState, [ruleId]: true }));
    const Url = CLEAR_RULE_COUNTERS;

    const requestBody = {
      mapId: EditMap?.mapId,
      ruleId: ruleId?.toString(),
      deviceId: deviceId,
    };

    axios
      .post(Url, requestBody)
      .then((response) => {
        fetchRuleData();
      })
      .catch((error) => {
        //console.error('Error clearing counters:', error);
      })
      .finally(() => {
        setClearingCounters(prevState => ({ ...prevState, [ruleId]: false }));
      });
  };

  const handleClearAllCounters = () => {
    setClearingAllCounters(true);
    const Url = CLEAR_MAP_COUNTERS;

    const requestBody = {
      mapId: EditMap?.mapId,
      deviceId: deviceId,
    };

    axios
      .post(Url, requestBody)
      .then((response) => {
        fetchRuleData();
      })
      .catch((error) => {
        //console.error("Error clearing counters:", error);
      })
      .finally(() => {
        setClearingAllCounters(false);
      });
  };

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchClick = () => {
    fetchRuleData();
  };

  const handleEnterKey = (e) => {
    if (e.keyCode === 13) {
      handleSearchClick();
    }
  };
  const maxPagesToShow = 5;
  const halfMaxPagesToShow = Math.floor(maxPagesToShow / 2);

  const generatePaginationItems = () => {
    const paginationItems = [];

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        paginationItems.push(
          <Pagination.Item
            key={i}
            active={currentPage === i}
            onClick={() => handlePagination(i)}
          >
            {i}
          </Pagination.Item>
        );
      }
    } else {
      let startPage = currentPage - halfMaxPagesToShow;
      let endPage = currentPage + halfMaxPagesToShow;

      if (currentPage < halfMaxPagesToShow) {
        startPage = 1;
        endPage = maxPagesToShow;
      } else if (currentPage > totalPages - halfMaxPagesToShow) {
        startPage = totalPages - maxPagesToShow + 1;
        endPage = totalPages;
      }

      for (let i = startPage; i <= endPage; i++) {
        paginationItems.push(
          <Pagination.Item
            key={i}
            active={currentPage === i}
            onClick={() => handlePagination(i)}
          >
            {i}
          </Pagination.Item>
        );
      }
    }

    return paginationItems;
  };

  return (
    <>
      <div className="gap-2">
        <div className="p-1 d-flex flex-wrap justify-content-between align-items-center">
          <div className="d-flex flex-wrap align-items-center mb-2 mb-md-0">
            <Input
              id='search-rule-id'
              autoComplete="off"
              type="text"
              className="search-box me-2 mb-2 mb-md-0"
              placeholder="Search by Rule Id"
              value={searchQuery}
              onChange={handleInputChange}
              onKeyDown={handleEnterKey}
            />
            {isAdmin && (
              <>
                <Button id="search_map_id" color="primary" className="me-2 mb-2 mb-md-0" onClick={handleSearchClick} disabled={isSearching}>
                  {isSearching && searchQuery ? <Spinner size="sm" /> : <i className="ri-search-line" aria-hidden="true"></i>}
                </Button>
                <Button id="clear_all_stats_rules" color="danger" className="me-2 mb-2 mb-md-0" onClick={handleClearAllCounters} outline disabled={clearingAllCounters} style={{ width: '170px'}}>
                  {clearingAllCounters ? <Spinner size="sm" /> : 'Clear All Rules Stats'}
                </Button>
                <Button id="add_new_map" color="success" className="mb-2 mb-md-0" onClick={() => { setEditRuleData({}); props.onAddRule(); }}>Add Rule</Button>
                <UncontrolledTooltip placement="bottom" target="search_map_id">
                  Search rule by id
                </UncontrolledTooltip>
                <UncontrolledTooltip placement="bottom" target="add_new_map">
                  Create new rule
                </UncontrolledTooltip>
                <UncontrolledTooltip placement="bottom" target="clear_all_stats_rules">
                  Clear all Rule Stats
                </UncontrolledTooltip>
              </>
            )}
          </div>
          {configFilter && configFilter.length > 0 && (
            <div className="d-flex flex-column flex-md-row align-items-center">
              <Pagination className="mb-2 mb-md-0 me-md-2">
                <Pagination.First
                  onClick={() => handlePagination(1)}
                  disabled={currentPage === 1}
                />
                <Pagination.Prev
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                />
                {generatePaginationItems()}
                <Pagination.Next
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                />
                <Pagination.Last
                  onClick={() => handlePagination(totalPages)}
                  disabled={currentPage === totalPages}
                />
              </Pagination>
              <span>Total Pages: {totalPages}</span>
            </div>
          )}
        </div>
      </div>
      {noDataMessage ? (
        <div className="text-center mt-3">{noDataMessage}</div>
      ) : configFilter && (
        <>
          <SimpleBar style={{ maxHeight: '50vh' }}>
            <Table striped bordered hover responsive style={{ fontSize: '12px' }}>
              <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 1 }}>
                <tr>
                  <th
                    onClick={() => handleSort("ruleId")}
                    style={{ width: "8%" }}
                  >
                    <div className="sortable-header">
                      Id
                      <span
                        className={`sort-icon ${ruleIdSortDirection === "ASC" ? "asc" : "desc"
                          }`}
                      >
                        {ruleIdSortDirection === "ASC" ? "▲" : "▼"}
                      </span>
                    </div>
                  </th>
                  <th onClick={() => handleSort("counters")}>
                    <div className="sortable-header">
                      Stats
                      <span
                        className={`sort-icon ${statsSortDirection === "ASC" ? "asc" : "desc"
                          }`}
                      >
                        {statsSortDirection === "ASC" ? "▲" : "▼"}
                      </span>
                    </div>
                  </th>
                  <th>Filters</th>
                  {isAdmin && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {configFilter.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    <td>{row[0]}</td>
                    <td>{row[1] === null ? "0" : <span>{row[1]}</span>}</td>
                    <td>
                      <div className="d-flex flex-row align-items-center overflow-auto">
                        <div>
                          {(() => {
                            try {
                              const parsedData = JSON.parse(row[2]);

                              return Object.keys(parsedData).map((d, index) => (
                                <React.Fragment key={index}>
                                  {parsedData[d] !== null && (
                                    <>
                                      <span className="fw-bold">
                                        {d.toUpperCase()}
                                      </span>{" "}
                                      :{" "}
                                      <span>
                                        {typeof parsedData[d] === "boolean"
                                          ? parsedData[d].toString()
                                          : parsedData[d]}
                                      </span>
                                      ,{" "}
                                    </>
                                  )}
                                </React.Fragment>
                              ));
                            } catch (error) {
                              return "";
                            }
                          })()}
                        </div>
                      </div>
                    </td>
                    {isAdmin && (
                      <td className="vstack gap-2 p-2" style={{ display: '-webkit-box' }}>
                        <div className="edit" id='editrule001'>
                          <button
                            className="btn btn-sm btn-success edit-item-btn iconsetup"
                            onClick={() => onEditRules(row[0])}
                            data-bs-toggle="modal"
                            data-bs-target="#showModal"
                            disabled={loadingRuleIds[row[0]]}
                          >
                            {loadingRuleIds[row[0]] ? <Spinner size="sm" /> : <FaEdit />}
                          </button>
                          <UncontrolledTooltip
                            placement="bottom"
                            target="editrule001"
                          >
                            Edit Rule
                          </UncontrolledTooltip>
                        </div>
                        <div
                          id="clear_stats123"
                        >
                          <button
                            className="btn btn-sm btn-warning clear-item-btn iconsetup"
                            onClick={() => handleClearCounters(row[0])}
                            disabled={clearingCounters[row[0]]}
                          >
                            {clearingCounters[row[0]] ? <Spinner size="sm" /> : <FaEraser />}
                          </button>
                          <UncontrolledTooltip
                            placement="bottom"
                            target="clear_stats123"
                          >
                            Clear Stats
                          </UncontrolledTooltip>
                        </div>
                        <div
                          className="remove"
                          id='deleterule001'
                        >
                          <button
                            className="btn btn-sm btn-danger remove-item-btn iconsetup"
                            onClick={() => deleteRule(row[0])}
                            data-bs-toggle="modal"
                            data-bs-target="#deleteRecordModal"
                          >
                            <FaTrashAlt />
                          </button>
                          <UncontrolledTooltip
                            placement="bottom"
                            target="deleterule001"
                          >
                            Delete Rule
                          </UncontrolledTooltip>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </Table>
          </SimpleBar>
         
        </>
      )}
    </>
  );
};
export default RuleList;