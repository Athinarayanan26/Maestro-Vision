import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Input, Button } from "reactstrap";
import { deleteRuleData  } from "../../../../../../store/actions";
import Table from "react-bootstrap/Table";
import axios from "axios";
import { FaEdit,FaRegEdit ,FaEraser  ,FaSearch ,FaPlus ,FaTrashAlt} from "react-icons/fa";
import Pagination from "react-bootstrap/Pagination";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { PROTOCOL, ENVIRONMENT_URL, PORT_8081, DOMAIN, GET_RULE_DATA } from "../../../../../../helpers/url_helper";
import { UncontrolledTooltip } from "reactstrap";

const RuleList = (props) => {
  const { EditMap , deviceId , setEditRuleData,isAdmin , cardHeaderTab } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const [getRule_red, setgetRule_red] = useState();
  const [getOneRule_red, setOnegetRule_red] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const ruleSuccess = useSelector(
    (state) => state?.PacketProker_reducer?.setRule_red
  );
  const DeleteRule = useSelector(
    (state) => state?.PacketProker_reducer?.delRule_red
  );
  const [ruleIdSortDirection, setRuleIdSortDirection] = useState("ASC");
  const [statsSortDirection, setStatsSortDirection] = useState("ASC");
  const fetchRuleData = (sortDirection, column) => {
    const url = `${ENVIRONMENT_URL}/packet-broker/rule/list`;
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
        setgetRule_red(response?.ruleResponseListDTO);
        setTotalCount(response?.totalSize);
      })
      .catch((error) => {
        console.error("Error fetching rules:", error);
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
  if (getRule_red != []) {
    rulesList = getRule_red;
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
          // if(rulesList[key] != null)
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
    if ( cardHeaderTab === "2" ) {
      setOnegetRule_red();
      let mapID = EditMap?.mapId;
      const apiUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/rule/id`;
  
      const requestData = {
        mapId: mapID,
        ruleId: id.toString(),
        deviceId: deviceId,
      };
  
      axios
        .post(apiUrl, requestData)
        .then((response) => {
          mapID = null;
          setOnegetRule_red(response);
          setEditRuleData(response);
          props.onEditRule(id);
        })
        .catch((error) => {
          console.error("API error:", error);
        }); 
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
    const Url = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/clear/rule-counters`;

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
      });
  };

  const handleClearAllCounters = () => {
    const Url = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/clear/map-counters`;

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
      <div className=" gap-2">
        <div className="p-1" style={{display:'flex'}}>
          <Input
            type="text"
            style={{width:'120px',borderRadius:'0px !important',height:'30px',borderRadius:'0px'}}
            className="search-box"
            placeholder="Search by Rule Id"
            value={searchQuery}
            onChange={handleInputChange}
            onKeyDown={handleEnterKey} />
            &nbsp;
            {isAdmin && (<>
          <Button id="search_map_id" color="primary" style={{padding:'0px',width:'40px',height:'30px',borderRadius:'0px'}} onClick={handleSearchClick}><FaSearch /></Button>&nbsp;
          <Button id="clear_all_stats_rules"  style={{padding:'0px',width:'40px',height:'30px',borderRadius:'0px'}}
            color="danger" onClick={handleClearAllCounters} outline><FaEraser/></Button>&nbsp;
          <Button id="add_new_map" color="success" style={{padding:'0px',width:'40px',height:'30px',borderRadius:'0px'}} onClick={() => { setEditRuleData({}); props.onAddRule(); }}><FaPlus/></Button>
          <UncontrolledTooltip placement="bottom" target="search_map_id">
            Search rule by id 
          </UncontrolledTooltip>
          <UncontrolledTooltip placement="bottom" target="add_new_map">
            Create new rule
          </UncontrolledTooltip>
          <UncontrolledTooltip placement="bottom" target="clear_all_stats_rules">
          Clear all stats
          </UncontrolledTooltip>
          </> )}
  
        </div>
      {/* {isAdmin && (
        <div className="hstack  gap-1 p-1">
          <Button color="primary" onClick={handleSearchClick}><i className="ri-search-line"></i></Button>
          <Button id="clear_all_stats"
            color="danger" onClick={handleClearAllCounters} outline> Clear Stats</Button>
          <Button color="success" onClick={() => { setEditRuleData({}); props.onAddRule(); }}>Add Rule</Button>
          <UncontrolledTooltip placement="bottom" target="clear_all_stats">
            Clear All Stats For this Map
          </UncontrolledTooltip>
        </div>
      )} */}
      </div>


      {configFilter && (
        <>
          <Table striped bordered hover responsive style={{fontSize:'12px'}}>
            <thead>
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
                    <div className="d-flex flex-row align-items-center  overflow-auto">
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
                  <td className="vstack gap-2 p-2" style={{display: '-webkit-box'}}>                   
                        <div className="edit" id='editrule001'>
                          <button
                            className="btn btn-sm btn-success edit-item-btn iconsetup"
                            onClick={() => {
                              onEditRules(row[0]);
                            }}
                            data-bs-toggle="modal"
                            data-bs-target="#showModal"
                          >
                            <FaEdit/>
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
                          >
                            <FaEraser />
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
                            <FaTrashAlt/>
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
          <div className="d-flex justify-content-end">
            <Pagination>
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
            <span className="ml-2">Total Pages: {totalPages}</span>
          </div>
        </>
      )}
    </>
  );
};
export default RuleList;