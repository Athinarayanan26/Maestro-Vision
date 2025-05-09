import React, { useState, useCallback, useMemo, useEffect } from "react";
import {
  Input,
  Modal,
  ModalHeader,
  ModalBody,
  ListGroup,
  ListGroupItem,
  Spinner,
  Button,
} from "reactstrap";
import { useAdvancedPacketBroker } from "../Context/Context";
import { useSelector, useDispatch } from "react-redux";
import "../styles/MapSearch.css";
import { getInterfaceData } from "../../../../../store/Interfaces/action";
import {
  getMapByDeviceIDData,
  deleteRuleData,
} from "../../../../../store/actions";
import { getOverviewData } from "../../../../../store/actions";
import Loadersm from "../../../../../Components/Common/Loadersm";
import axios from "axios";
import SimpleBar from "simplebar-react";
import {
  GET_RULE_DATA_BY_ID,
  DELETE_MAP,
} from "../../../../../helpers/url_helper";
import { toast } from "react-toastify";
import NoDataFound from "../../../../../pages/DeviceManagement/Pro/NoData";
const MapSearch = () => {
  const dispatch = useDispatch();
  const {
    setEditMap,
    setConfTab,
    setConfigModal,
    setEditRuleData,
    setDeviceId,
    setglobalSearchModal,
    globalSearchModal,
    isAdmin,
    deviceId,
    currentPage,
    setCurrentPage,
    totalPages,
    setTotalPages,
    itemsPerPage,
  } = useAdvancedPacketBroker();
  const [search, setSearch] = useState("");
  const [modalSearch, setModalSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [openItems, setOpenItems] = useState({});
  const [highlightColor, setHighlightColor] = useState("#FFFF00");
  const overviewData = useSelector(
    (state) => state.PacketProker_reducer?.overviewData || []
  );
  //const overviewDataLoading = useSelector((state) => state.PacketProker_reducer?.overviewDataLoading);
  const delRule_redSuccess = useSelector(
    (state) => state.PacketProker_reducer?.delRule_redSuccess
  );
  //const ruleLoading = useSelector((state) => state.PacketProker_reducer?.ruleLoading);
  const [deletingRuleId, setDeletingRuleId] = useState(null);
  const [deletingMapId, setDeletingMapId] = useState(null);
  const setRule_redLoading = useSelector(
    (state) => state.PacketProker_reducer.setRule_redLoading
  );

  const overviewDataLoading = useSelector(
    (state) => state?.PacketProker_reducer?.overviewDataLoading
  );
  const ruleLoading = useSelector(
    (state) => state?.PacketProker_reducer?.ruleLoading
  );
  const mapLoading = useSelector(
    (state) => state?.PacketProker_reducer?.mapLoading
  );

  const fetchData = useCallback(
    async (page) => {
      try {
        dispatch(
          getOverviewData({
            pageNo: page,
            pageSize: itemsPerPage,
            deviceId:
              modalSearch.split(":")[0].toLowerCase() === "device"
                ? modalSearch.split(":")[1]
                : null,
            mapId:
              modalSearch.split(":")[0].toLowerCase() === "map"
                ? modalSearch.split(":")[1]
                : null,
          })
        );
        if (overviewData && overviewData?.devices) {
          setSearchResults(overviewData?.devices);
          setTotalPages(Math.ceil(overviewData?.totalItems / itemsPerPage));
          setCurrentPage(page);

          // Calculate counts
          let mapCount = 0;
          let ruleCount = 0;
          let deviceCount = new Set();

          overviewData?.devices.forEach((device) => {
            deviceCount.add(device.deviceId);
            mapCount++;
            ruleCount += device.ruleList?.length || 0;
          });
        } else {
          console.error("overviewData or overviewData.devices is undefined");
          setSearchResults([]);
          setTotalPages(1);
          setCurrentPage(1);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    },
    [itemsPerPage, modalSearch, overviewData]
  );

  useEffect(() => {
    fetchData(1);
  }, []);

  const toggleItem = useCallback((index) => {
    setOpenItems((prevState) => ({
      ...prevState,
      [index]: !prevState[index],
    }));
  }, []);

  const handleMapEdit = useCallback(
    (mapData) => {
      dispatch(getInterfaceData(mapData?.deviceId));
      dispatch(getMapByDeviceIDData({ deviceId: mapData?.deviceId }));
      setEditMap(mapData);
      setDeviceId(mapData?.deviceId);
      setConfTab("MapConf");
      setConfigModal(true);
    },
    [dispatch, setEditMap, setDeviceId, setConfTab, setConfigModal]
  );

  useEffect(() => {
    if (!mapLoading) {
      fetchData(1);
      // dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
    }
  }, [!mapLoading]);
  useEffect(() => {
    if (!ruleLoading) {
      fetchData(1);
      //dispatch(getMapByDeviceIDData({ deviceId: deviceId}));
    }
  }, [!ruleLoading]);

  const handleDeleteFilter = useCallback(
    async (data) => {
      setDeletingMapId(data?.mapId);
      const requestBody = {
        mapId: data?.mapId,
        deviceId: data?.deviceId,
      };

      try {
        const response = await axios.delete(DELETE_MAP, {
          data: requestBody,
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (response?.statusCode === 200) {
          toast.success(`Deleting map ${data?.mapId} successful`, {
            toastId: `delete-map-success-${data?.mapId}`,
            pauseOnFocusLoss: false,
          });
          dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
          fetchData(currentPage);
        } else {
          const errorMessage =
            JSON.parse(response?.message)?.errval || response?.message;
          toast.error(`Deleting map ${data?.mapId} failed: ${errorMessage}`, {
            toastId: `delete-map-fail-${data?.mapId}`,
            pauseOnFocusLoss: false,
          });
        }
      } catch (error) {
        toast.error(`Deleting map ${data?.mapId} failed: An error occurred`, {
          toastId: `delete-map-error-${data?.mapId}`,
          pauseOnFocusLoss: false,
        });
      } finally {
        setDeletingMapId(null);
      }
    },
    [dispatch, fetchData, currentPage]
  );

  const highlightText = useCallback(
    (text, highlight, isSearchKey = false) => {
      if (!text || !highlight || !highlight.trim()) {
        return <span>{text}</span>;
      }
      const escapedHighlight = highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(${escapedHighlight})`, "gi");
      const parts = text.split(regex);
      return (
        <span>
          {parts.filter(String).map((part, i) => {
            return regex.test(part) ? (
              <span
                key={i}
                style={{ backgroundColor: highlightColor, color: "black" }}
              >
                {part}
              </span>
            ) : (
              <span key={i}>{part}</span>
            );
          })}
        </span>
      );
    },
    [highlightColor]
  );

  const handleNextPage = useCallback(() => {
    if (currentPage < totalPages) {
      fetchData(currentPage + 1);
    }
  }, [currentPage, totalPages, fetchData]);

  const handlePreviousPage = useCallback(() => {
    if (currentPage > 1) {
      fetchData(currentPage - 1);
    }
  }, [currentPage, fetchData]);

  const toggleGlobalSearchModal = useCallback(() => {
    setglobalSearchModal(!globalSearchModal);
  }, [globalSearchModal, setglobalSearchModal]);

  const onEditRules = useCallback(
    async (data) => {
      const apiUrl = GET_RULE_DATA_BY_ID;
      const requestData = {
        mapId: data?.device?.mapId,
        ruleId: data?.rule?.ruleId,
        deviceId: data?.device?.deviceId,
      };

      try {
        const response = await axios.post(apiUrl, requestData);
        setEditRuleData(response);
      } catch (error) {
        console.error("API error:", error);
      }
      setConfigModal(true);
      setConfTab("RuleConf");
    },
    [setEditRuleData, setConfigModal, setConfTab]
  );

  const handleDeleteRule = async (data) => {
    setDeletingRuleId(data?.rule?.ruleId);
    let ruleDataForDelete = {
      mapId: data?.device?.mapId,
      ruleId: data?.rule?.ruleId,
      deviceId: data?.device?.deviceId,
    };

    const success = await new Promise((resolve) => {
      dispatch(deleteRuleData(ruleDataForDelete, resolve));
    });

    if (success) {
      dispatch(getOverviewData({ deviceId: data?.device?.deviceId }));
    }
  };

  const handleRuleEdit = useCallback(
    (data) => {
      setEditMap(data?.device);
      setDeviceId(data?.device?.deviceId);
      dispatch(getInterfaceData(data?.device?.deviceId));
      onEditRules(data);
    },
    [dispatch, onEditRules, setEditMap]
  );

  const handleSearch = useCallback(() => {
    fetchData(1);
    setglobalSearchModal(true);
  }, [fetchData, setglobalSearchModal]);

  const renderSearchResults = useMemo(() => {
    const [searchKey, searchValue] = modalSearch
      .split(":")
      .map((item) => item.trim());
    const searchKeyLower = searchKey?.toLowerCase();
    const searchValueLower = searchValue?.toLowerCase();

    const filterResults = (device) => {
      if (!searchKeyLower) {
        return true;
      }

      if (searchKeyLower === "all") {
        return (
          Object.entries(device).some(
            ([key, value]) =>
              value && value.toString().toLowerCase().includes(searchValueLower)
          ) ||
          device.ruleList?.some((rule) =>
            Object.entries(rule).some(
              ([key, value]) =>
                value &&
                value.toString().toLowerCase().includes(searchValueLower)
            )
          )
        );
      }

      if (searchKey === "") {
        return true; // Don't filter, only highlight
      }

      switch (searchKeyLower) {
        case "device":
          return (
            device.deviceId &&
            device.deviceId.toLowerCase() === searchValueLower
          );
        case "hostname": // Add hostname case
          return (
            device.hostname &&
            device.hostname.toLowerCase() === searchValueLower
          );
        case "from":
        case "to":
        case "description":
          return (
            device[searchKeyLower] &&
            device[searchKeyLower].toLowerCase() === searchValueLower
          );
        case "map":
          return (
            device.mapId && device.mapId.toLowerCase() === searchValueLower
          );
        case "rule":
          return device.ruleList?.some(
            (rule) =>
              rule.ruleId && rule.ruleId.toLowerCase() === searchValueLower
          );
        default:
          return (
            Object.entries(device).some(
              ([key, value]) =>
                key?.toLowerCase() === searchKeyLower &&
                value &&
                value?.toString()?.toLowerCase() === searchValueLower
            ) ||
            device.ruleList?.some((rule) =>
              Object.entries(rule).some(
                ([key, value]) =>
                  key?.toLowerCase() === searchKeyLower &&
                  value &&
                  value?.toString()?.toLowerCase() === searchValueLower
              )
            )
          );
      }
    };

    const filteredResults = searchResults.filter(filterResults);

    const shouldHighlight = (key, value) => {
      if (searchKeyLower === "all" || searchKey === "") {
        return value?.toString()?.toLowerCase().includes(searchValueLower);
      }
      if (value === null || value === undefined) return false;

      return (
        key?.toLowerCase() === searchKeyLower &&
        value?.toString()?.toLowerCase() === searchValueLower
      );
    };

    if (overviewDataLoading) {
      return (
        <div className="text-center">
          <Spinner color="primary" />
          <p>Loading data...</p>
        </div>
      );
    }

    return (
      <div
        className="d-flex flex-column justify-content-between"
        style={{ height: "70vh" }}
      >
        <div
          className="col-12"
          style={{ maxHeight: "65vh", overflowY: "auto" }}
        >
          <div>
            <ListGroup>
              {filteredResults?.length === 0 ? (
                <NoDataFound />
              ) : (
                <>
                  {!mapLoading || !ruleLoading ? (
                    <>
                      {filteredResults?.map((device, deviceIndex) => (
                        <ListGroupItem
                          key={`device-${device.deviceId}-${deviceIndex}`}
                          style={{ padding: "2px" }}
                        >
                          <div className="col border ">
                            <div className="d-flex flex-wrap align-items-center bg-light justify-content-between">
                              <div className="d-flex flex-wrap align-items-center">
                                <span>
                                  {highlightText("Map:", searchKey)}{" "}
                                  <strong>
                                    {shouldHighlight("mapId", device.mapId)
                                      ? highlightText(device.mapId, searchValue)
                                      : device.mapId}
                                  </strong>
                                </span>
                                &nbsp;&nbsp;
                                <span>
                                  {highlightText("Device:", searchKey)}{" "}
                                  <strong>
                                    {shouldHighlight(
                                      "deviceId",
                                      device.deviceId
                                    )
                                      ? highlightText(
                                          device.deviceId,
                                          searchValue
                                        )
                                      : device.deviceId}
                                  </strong>
                                </span>
                                &nbsp;&nbsp;
                                <span>
                                  {highlightText("Hostname:", searchKey)}{" "}
                                  <strong>
                                    {shouldHighlight(
                                      "hostname",
                                      device.hostname
                                    )
                                      ? highlightText(
                                          device.hostname,
                                          searchValue
                                        )
                                      : device.hostname}
                                  </strong>
                                </span>
                                &nbsp;&nbsp;
                                <span>
                                  {highlightText("From:", searchKey)}{" "}
                                  <strong>
                                    {shouldHighlight("from", device.from)
                                      ? highlightText(device.from, searchValue)
                                      : device.from}
                                  </strong>
                                </span>
                                &nbsp;&nbsp;
                                <span>
                                  {highlightText("To:", searchKey)}{" "}
                                  <strong>
                                    {shouldHighlight("to", device.to)
                                      ? highlightText(device.to, searchValue)
                                      : device.to}
                                  </strong>
                                </span>
                                &nbsp;&nbsp;
                                {/* <span>{highlightText('Push VLAN:', searchKey)} <strong>{shouldHighlight('pushVlan', device.pushVlan) ? highlightText(device.pushVlan, searchValue) : (device.pushVlan)}</strong></span>&nbsp;&nbsp; */}
                                <span>
                                  {highlightText("Description:", searchKey)}{" "}
                                  <strong>
                                    {shouldHighlight(
                                      "description",
                                      device.description
                                    )
                                      ? highlightText(
                                          device.description,
                                          searchValue
                                        )
                                      : device.description}
                                  </strong>
                                </span>
                                &nbsp;&nbsp;
                              </div>
                              {isAdmin ? (
                                <div>
                                  <button
                                    style={{
                                      border: "none",
                                      background: "light",
                                    }}
                                    size="sm"
                                    disabled={setRule_redLoading}
                                  >
                                    {setRule_redLoading ? (
                                      <Spinner size="sm" color="primary" />
                                    ) : (
                                      <i
                                        className="ri-edit-box-line"
                                        onClick={() => handleMapEdit(device)}
                                      ></i>
                                    )}
                                  </button>
                                  <button
                                    style={{
                                      border: "none",
                                      background: "light",
                                    }}
                                    size="sm"
                                    onClick={() => handleDeleteFilter(device)}
                                    disabled={deletingMapId === device?.mapId}
                                  >
                                    {deletingMapId === device?.mapId ? (
                                      <Spinner size="sm" color="primary" />
                                    ) : (
                                      <i className="ri-delete-bin-6-line" />
                                    )}
                                  </button>
                                </div>
                              ) : (
                                <button
                                  style={{
                                    border: "none",
                                    background: "light",
                                  }}
                                  size="sm"
                                  onClick={() => handleMapEdit(device)}
                                >
                                  <i className="ri-eye-fill" />
                                </button>
                              )}
                            </div>
                            <div className="col-12 p-1 ">
                              <SimpleBar
                                style={{
                                  maxHeight: "200px",
                                  overflowY: "auto",
                                }}
                              >
                                {device?.ruleList &&
                                  device?.ruleList
                                    ?.filter(
                                      (rule) =>
                                        !searchKeyLower ||
                                        !searchValueLower ||
                                        Object.entries(rule).some(
                                          ([key, value]) =>
                                            key?.toLowerCase() ===
                                              searchKeyLower &&
                                            value?.toString()?.toLowerCase() ===
                                              searchValueLower
                                        ) ||
                                        (searchKeyLower === "all" &&
                                          Object.entries(rule).some(
                                            ([key, value]) =>
                                              value
                                                ?.toString()
                                                ?.toLowerCase()
                                                .includes(searchValueLower)
                                          )) ||
                                        (searchKeyLower === "rule" &&
                                          ((rule.ruleId &&
                                            rule.ruleId.toLowerCase() ===
                                              searchValueLower) ||
                                            (rule.ruleid &&
                                              rule.ruleid.toLowerCase() ===
                                                searchValueLower)))
                                    )
                                    .map((rule, ruleIndex) => (
                                      <div
                                        key={`rule-${rule?.ruleId}-${ruleIndex}`}
                                        className=" pt-1"
                                      >
                                        <div className="row">
                                          <div className="col-1">
                                            <span className="fs-14">
                                              {highlightText(
                                                "Rule:",
                                                searchKey
                                              )}{" "}
                                              <strong>
                                                {shouldHighlight(
                                                  "ruleId",
                                                  rule.ruleId
                                                )
                                                  ? highlightText(
                                                      rule.ruleId,
                                                      searchValue
                                                    )
                                                  : rule.ruleId}
                                              </strong>
                                            </span>
                                          </div>
                                          <div className="col-10">
                                            {
                                              // searchKey ? (
                                              Object?.entries(rule)?.map(
                                                ([key, value]) =>
                                                  key !== "ruleId" &&
                                                  value !== null &&
                                                  value !== undefined && (
                                                    <span
                                                      key={key}
                                                      className="me-2 d-inline-block"
                                                    >
                                                      {highlightText(
                                                        key,
                                                        searchKey
                                                      )}{" "}
                                                      :{" "}
                                                      <strong>
                                                        {" "}
                                                        {shouldHighlight(
                                                          key,
                                                          value
                                                        )
                                                          ? highlightText(
                                                              value.toString(),
                                                              searchValue
                                                            )
                                                          : value.toString()}{" "}
                                                      </strong>
                                                    </span>
                                                  )
                                              )
                                              // ) : (
                                              //     <>
                                              //         <span className="me-2 d-inline-block">Counters : <strong> {rule.counters} </strong></span>
                                              //         <span className="me-2 d-inline-block">Match All : <strong> {rule.matchAll} </strong></span>
                                              //         <span className="me-2 d-inline-block">Stats : <strong> {rule.stats} </strong></span>
                                              //         <span className="me-2 d-inline-block">Action : <strong> {rule.action} </strong></span>
                                              //     </>
                                              // )
                                            }
                                          </div>
                                          <div className="col-1">
                                            {isAdmin ? (
                                              <>
                                                <button
                                                  style={{
                                                    border: "none",
                                                    background: "none",
                                                  }}
                                                  size="sm"
                                                  onClick={() =>
                                                    handleRuleEdit({
                                                      device,
                                                      rule,
                                                    })
                                                  }
                                                  disabled={setRule_redLoading}
                                                >
                                                  {setRule_redLoading ? (
                                                    <Spinner
                                                      size="sm"
                                                      color="primary"
                                                    />
                                                  ) : (
                                                    <i className="ri-edit-2-line"></i>
                                                  )}
                                                </button>
                                                {ruleLoading &&
                                                deletingRuleId ===
                                                  (rule?.ruleId ||
                                                    rule?.ruleid) ? (
                                                  <Spinner
                                                    size="sm"
                                                    color="primary"
                                                  />
                                                ) : (
                                                  <button
                                                    style={{
                                                      border: "none",
                                                      background: "none",
                                                    }}
                                                    size="sm"
                                                    onClick={() =>
                                                      handleDeleteRule({
                                                        device,
                                                        rule,
                                                      })
                                                    }
                                                  >
                                                    <i className="ri-delete-bin-6-line" />
                                                  </button>
                                                )}
                                              </>
                                            ) : (
                                              <button
                                                style={{
                                                  border: "none",
                                                  background: "none",
                                                }}
                                                size="sm"
                                                onClick={() =>
                                                  handleRuleEdit({
                                                    device,
                                                    rule,
                                                  })
                                                }
                                              >
                                                <i className="ri-eye-fill"></i>
                                              </button>
                                            )}
                                          </div>
                                        </div>
                                        <hr style={{ margin: "0px" }} />
                                      </div>
                                    ))}
                              </SimpleBar>
                            </div>
                          </div>
                        </ListGroupItem>
                      ))}
                    </>
                  ) : (
                    <>
                      <Loadersm />
                    </>
                  )}
                </>
              )}
            </ListGroup>
          </div>
        </div>
        <div className="d-flex justify-content-between mt-2">
          <button
            style={{ border: "none", background: "light" }}
            color="primary"
            onClick={handlePreviousPage}
            disabled={currentPage <= 1}
          >
            <i className="ri-arrow-left-s-line"></i> Previous Page
          </button>
          <button
            style={{ border: "none", background: "light" }}
            color="primary"
            onClick={handleNextPage}
            disabled={currentPage >= totalPages}
          >
            Next Page <i className="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>
    );
  }, [
    searchResults,
    openItems,
    highlightText,
    toggleItem,
    modalSearch,
    currentPage,
    totalPages,
    handlePreviousPage,
    handleNextPage,
    handleMapEdit,
    handleRuleEdit,
    deletingMapId,
    deletingRuleId,
    ruleLoading,
    setRule_redLoading,
    overviewDataLoading,
  ]);

  return (
    <React.Fragment>
      <div className="hstack gap-1">
        <Input
          className="form-control me-auto d-flex"
          type="text"
          placeholder="Search Device ,Hostname , Map ID, or Rule ID..."
          id="search-allDevice__maps"
          style={{
            borderRadius: "25px",
            height: "32px",
          }}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setModalSearch(`all:${e.target.value}`);
          }}
          onFocus={(e) =>
            e.target.addEventListener(
              "wheel",
              function (e) {
                e.preventDefault();
              },
              { passive: false }
            )
          }
        />

        <Button
          id="searchTooltip"
          onClick={handleSearch}
          style={{
            width: "40px",
            height: "35px",
            padding: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "45%",
            background: "#e6f3ff",
            border: "1px solid #0d6efd",
            color: "#0d6efd",
          }}
        >
          <i className="ri-search-line" style={{ fontSize: "14px" }}></i>
        </Button>
      </div>
      <Modal
        isOpen={globalSearchModal}
        toggle={toggleGlobalSearchModal}
        scrollable={false}
        size="xl"
      >
        <ModalHeader
          toggle={toggleGlobalSearchModal}
          style={{ paddingBottom: "2px", width: "100%" }}
        >
          <Input
            style={{ borderRadius: "30px", width: "300px" }}
            className="form-control me-auto d-flex"
            type="text"
            placeholder="filter:value (or) all:value (or) :value"
            value={modalSearch}
            onChange={(e) => {
              setModalSearch(e.target.value);
              if (e.target.value.endsWith(":")) {
                fetchData(1);
              }
            }}
            onFocus={(e) =>
              e.target.addEventListener(
                "wheel",
                function (e) {
                  e.preventDefault();
                },
                { passive: false }
              )
            }
          />
        </ModalHeader>
        <ModalBody
          style={{
            paddingTop: "5px",
            paddingBottom: "20px",
            paddingLeft: "20px",
            height: "70vh",
          }}
        >
          {renderSearchResults}
        </ModalBody>
      </Modal>
    </React.Fragment>
  );
};

export default React.memo(MapSearch);
