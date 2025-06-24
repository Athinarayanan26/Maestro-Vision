import {
  React,
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import Loader from "../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import {
  Table,
  UncontrolledTooltip,
  Button,
  Input,
  Spinner,
  FormFeedback,
} from "reactstrap";
import {
  GET_SNMP_COMMUNITY,
  CREATE_SNMP_COMMUNITY_DATA,
  DELETE_ONE_SNMP_COMMUNITY,
  DELETE_ALL_SNMP_COMMUNITY,
} from "../../../../helpers/url_helper";
import { buttonStyles, iconStyles, snmpInformsStyles } from "../CommonStyle";
import { useDeviceManagement } from "../../Context/DeviceManagementContext";
import NoDataFound from "../NoData";

const SNMPCommunity = forwardRef(({ showAddForm }, ref) => {
  const { isAdmin } = useDeviceManagement();
  const deviceIpAddress = useParams().id;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingAll, setDeletingAll] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [communities, setCommunities] = useState([]);
  const [hasData, setHasData] = useState(false);
  const [communityData, setCommunityData] = useState({
    communityName: "",
    communityMode: "",
    ipSource: "",
    viewName: "",
  });

  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    setIsAdding(showAddForm);
  }, [showAddForm]);

  const fetchCommunities = async () => {
    try {
      setLoading(true);
      const response = await axios.post(GET_SNMP_COMMUNITY, {
        deviceId: deviceIpAddress,
      });

      if (response?.community) {
        const communitiesArray = Object.entries(response.community).map(
          ([key, value]) => ({
            id: key,
            communityName: value["Community Name"],
            communityMode: value["Community Mode"],
            ipSource: value["IP Source"],
            viewName: value["View Name"],
          })
        );
        setCommunities(communitiesArray);
        setHasData(communitiesArray.length > 0);
      } else {
        setCommunities([]);
        setHasData(false);
      }
    } catch (error) {
      setCommunities([]);
      setHasData(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunities();
  }, [deviceIpAddress]);

  const validateIPAddress = (ipAddress) => {
    if (ipAddress === "default") return true;
    const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
    return ipv4Regex.test(ipAddress);
  };

  const handleAddCommunity = async () => {
    if (!validateIPAddress(communityData.ipSource)) {
      toast.error("Invalid IP address format");
      return;
    }

    setSaving(true);
    const payload = {
      deviceId: deviceIpAddress,
      isUpdate: false,
      community: {
        [communityData.communityName]: {
          "Community Mode": communityData.communityMode,
          "Community Name": communityData.communityName,
          "IP Source": communityData.ipSource,
          "View Name": communityData.viewName,
        },
      },
    };

    try {
      const response = await axios.post(CREATE_SNMP_COMMUNITY_DATA, payload);
      if (response?.statusCode === 200) {
        toast.success("Community added successfully");
        setIsAdding(false);
        setCommunityData({
          communityName: "",
          communityMode: "",
          ipSource: "",
          viewName: "",
        });
        fetchCommunities();
      } else {
        toast.error(response?.message || "Failed to add community");
      }
    } catch (error) {
      toast.error("Failed to add community");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCommunity = async (communityId) => {
    setDeletingId(communityId);
    try {
      const response = await axios.delete(DELETE_ONE_SNMP_COMMUNITY, {
        data: {
          deviceId: deviceIpAddress,
          id: communityId,
        },
      });
      if (response?.statusCode === 200) {
        toast.success("Community deleted successfully");
        fetchCommunities();
      } else {
        toast.error(response?.message || "Failed to delete community");
      }
    } catch (error) {
      toast.error("Failed to delete community");
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteAll = async () => {
    setDeletingAll(true);
    try {
      const response = await axios.delete(DELETE_ALL_SNMP_COMMUNITY, {
        data: {
          deviceId: deviceIpAddress,
        },
      });
      if (response?.statusCode === 200) {
        toast.success("All communities deleted successfully");
        fetchCommunities();
      } else {
        toast.error(response?.message || "Failed to delete communities");
      }
    } catch (error) {
      toast.error("Failed to delete communities");
    } finally {
      setDeletingAll(false);
    }
  };

  const isCommunityFormValid = () => {
    return (
      communityData.communityName?.trim() !== "" &&
      communityData.communityMode?.trim() !== "" &&
      communityData.viewName?.trim() !== "" &&
      communityData.ipSource?.trim() !== "" &&
      validateIPAddress(communityData.ipSource)
    );
  };

  const hasUnsavedChanges = () => {
    return (
      isAdding && Object.values(communityData).some((value) => value !== "")
    );
  };

  const handleAddCancel = () => {
    setIsAdding(false);
    setCommunityData({
      communityName: "",
      communityMode: "",
      ipSource: "",
      viewName: "",
    });
  };

  useImperativeHandle(ref, () => ({
    handleAddClick: () => setIsAdding(true),
    handleAddCancel,
    handleAddCommunity,
    handleDeleteAll,
    fetchCommunities,
    hasUnsavedChanges,
  }));

  return (
    <div className="table-responsive">
      <Table className="align-middle mb-0" bordered>
        <thead>
          <tr>
            <th scope="col">
              Community Name{" "}
              {isAdding && <span className="text-danger">*</span>}
            </th>
            <th scope="col">
              Mode {isAdding && <span className="text-danger">*</span>}
            </th>
            <th scope="col">
              IP Source {isAdding && <span className="text-danger">*</span>}
            </th>
            <th scope="col">
              View Name {isAdding && <span className="text-danger">*</span>}
            </th>
            {isAdmin && (
              <th scope="col" className="hstack gap-2">
                <div>
                  <Button
                    style={{
                      ...buttonStyles.iconButton,
                      ...snmpInformsStyles.deleteButton,
                    }}
                    size="sm"
                    id="deleteAllBtn"
                    onClick={handleDeleteAll}
                    disabled={deletingAll || !hasData}
                  >
                    {deletingAll ? (
                      <Spinner size="sm" />
                    ) : (
                      <i
                        className="ri-delete-bin-line"
                        style={iconStyles.base}
                      />
                    )}
                  </Button>

                  <UncontrolledTooltip target="deleteAllBtn">
                    Delete All
                  </UncontrolledTooltip>
                </div>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {isAdding && (
            <tr>
              <td>
                <Input
                  type="text"
                  value={communityData.communityName}
                  onChange={(e) =>
                    setCommunityData({
                      ...communityData,
                      communityName: e.target.value,
                    })
                  }
                  placeholder="Enter Community Name"
                />
              </td>
              <td>
                <Input
                  type="select"
                  value={communityData.communityMode}
                  onChange={(e) =>
                    setCommunityData({
                      ...communityData,
                      communityMode: e.target.value,
                    })
                  }
                >
                  <option value="">Select Mode</option>
                  <option value="rwcommunity">RW Community</option>
                  <option value="rocommunity">RO Community</option>
                </Input>
              </td>
              <td>
                <Input
                  type="text"
                  value={communityData.ipSource}
                  onChange={(e) =>
                    setCommunityData({
                      ...communityData,
                      ipSource: e.target.value,
                    })
                  }
                  placeholder="Enter IP Source"
                  autoComplete="off"
                  name={`ip-source-${Math.random()}`}
                  data-form-type="other"
                  autoFill="off"
                  onFocus={(e) =>
                    e.target.addEventListener(
                      "wheel",
                      function (e) {
                        e.preventDefault();
                      },
                      { passive: false }
                    )
                  }
                  invalid={
                    !communityData.ipSource ||
                    !validateIPAddress(communityData.ipSource)
                  }
                />
                {(!communityData.ipSource ||
                  !validateIPAddress(communityData.ipSource)) && (
                  <FormFeedback>
                    Please enter a valid IPv4 address or "default"
                  </FormFeedback>
                )}
              </td>
              <td>
                <Input
                  type="select"
                  value={communityData.viewName}
                  onChange={(e) =>
                    setCommunityData({
                      ...communityData,
                      viewName: e.target.value,
                    })
                  }
                >
                  <option value="">Select View Name</option>
                  <option value="specified_all">Specified All</option>
                  <option value="specified_sys">Specified System</option>
                  <option value="specified_stat">Specified Statistics</option>
                </Input>
              </td>
              {isAdmin && (
                <td>
                  <div>
                    <Button
                      style={{
                        ...buttonStyles.iconButton,
                        ...buttonStyles.saveButton,
                      }}
                      size="sm"
                      onClick={handleAddCommunity}
                      disabled={saving || !isCommunityFormValid()}
                      id="saveBtn"
                    >
                      {saving ? (
                        <Spinner size="sm" />
                      ) : (
                        <i className="ri-save-line" style={iconStyles.base} />
                      )}
                    </Button>
                    <UncontrolledTooltip placement="top" target="saveBtn">
                      Save Community
                    </UncontrolledTooltip>
                  </div>
                </td>
              )}
            </tr>
          )}
          {loading ? (
            <tr>
              <td colSpan="5" className="text-center">
                <Loader />
              </td>
            </tr>
          ) : communities.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">
                <NoDataFound />
              </td>
            </tr>
          ) : (
            communities.map((community, index) => (
              <tr key={index}>
                <td>{community.communityName}</td>
                <td>{community.communityMode}</td>
                <td>{community.ipSource || ""}</td>
                <td>{community.viewName}</td>
                {isAdmin && (
                  <td>
                    {isAdmin && (
                      <div>
                        <Button
                          style={{
                            ...buttonStyles.iconButton,
                            ...snmpInformsStyles.deleteButton,
                          }}
                          size="sm"
                          onClick={() => handleDeleteCommunity(community.id)}
                          id={`deleteBtn-${index}`}
                        >
                          {deletingId === community.id ? (
                            <Spinner size="sm" />
                          ) : (
                            <i
                              className="ri-delete-bin-line"
                              style={iconStyles.base}
                            />
                          )}
                        </Button>
                        <UncontrolledTooltip
                          placement="top"
                          target={`deleteBtn-${index}`}
                        >
                          Delete Community
                        </UncontrolledTooltip>
                      </div>
                    )}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
});

SNMPCommunity.displayName = "SNMPCommunity";
export default SNMPCommunity;
