import React, { useState, useRef } from 'react';
import { Col, Input, Button, Row, Nav, NavItem, NavLink, UncontrolledTooltip, Spinner, Form, FormGroup, Label, FormFeedback, TabContent, TabPane, InputGroup, InputGroupText, UncontrolledPopover, PopoverHeader, PopoverBody } from 'reactstrap';
import { toast } from 'react-toastify';
import { useParams } from "react-router-dom";
import Loader from "../../../Components/Common/Loader";
import { GET_SYSLOG_CONFIG, UPDATE_SYSLOG_CONFIG } from "../../../helpers/url_helper";
import { syslogStyles, getSyslogTabStyle } from './CommonStyle';
import axios from "axios";
import { useDeviceManagement } from '../Context/DeviceManagementContext';

const SyslogField = ({ label, type, value, onChange, error, placeholder, options, info }) => {
  return (
    <FormGroup>
      <div style={{
        padding: '8px 16px',
        background: '#fff',
        borderRadius: '6px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        height: '100%',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%'
        }}>
          <span style={{
            fontSize: '14px',
            color: '#333',
            fontWeight: '500'
          }}>
            {label}
          </span>
          <div className="d-flex align-items-center" style={{ margin: 0 }}>
            {type === 'select' ? (
              <Input
                type="select"
                value={value}
                onChange={onChange}
                invalid={!!error}
                style={{
                  width: '200px',
                  height: '32px',
                  fontSize: '14px',
                  padding: '4px 8px'
                }}
              >
                <option value="">{placeholder}</option>
                {options?.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </Input>
            ) : type === 'textarea' ? (
              <Input
                type="textarea"
                rows="20"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                invalid={!!error}
                style={{
                  width: '100%',
                  fontSize: '14px',
                  padding: '8px'
                }}
              />
            ) : (
              <Input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                invalid={!!error}
                onFocus={(e) => {
                  if (type === 'number') {
                    e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false });
                  }
                }}
                style={{
                  width: '200px',
                  height: '32px',
                  fontSize: '14px',
                  padding: '4px 8px'
                }}
              />
            )}
            {info && (
              <>
                <InputGroupText id={`info-${label}`} style={{ cursor: 'pointer', background: 'transparent', border: 'none', marginLeft: '8px' }}>
                  <i className="ri-information-line"></i>
                </InputGroupText>
                <UncontrolledPopover trigger="click" placement="right" target={`info-${label}`}>
                  <PopoverBody>
                    {Object.entries(info).map(([key, value]) => (
                      <div key={key}>
                        <strong>{key}</strong>: {value}<br />
                      </div>
                    ))}
                  </PopoverBody>
                </UncontrolledPopover>
              </>
            )}
          </div>
        </div>
        {error && <FormFeedback style={{display: 'block'}}>{error}</FormFeedback>}
      </div>
    </FormGroup>
  );
};

const SyslogyLogs_logs = () => {

  const [activeTab, setActiveTab] = useState('remote');
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { isAdmin } = useDeviceManagement();
  const deviceId = useParams().id;

  const initialSyslogConfig = {
    Remote: [{
      Facility: "",
      Ip: "",
      Level: "",
      Port: "",
      Proto: ""
    }],
    "Rsyslog Config": ""
  };

  const [syslogConfig, setSyslogConfig] = useState(initialSyslogConfig);

  const remoteFields = [
    {
      key: 'Ip',
      label: 'IP Address',
      type: 'text',
      placeholder: 'Enter IP address',
      isButtonGroup: false
    },
    {
      key: 'Port',
      label: 'Port',
      type: 'number',
      placeholder: 'Enter port number',
      isButtonGroup: false
    },
    {
      key: 'Proto',
      label: 'Protocol',
      type: 'select',
      placeholder: 'Select protocol',
      options: [
        { value: 'udp', label: 'UDP' },
        { value: 'tcp', label: 'TCP' }
      ],
      isButtonGroup: false
    },
    {
      key: 'Facility',
      label: 'Facility',
      type: 'select',
      placeholder: 'Select facility',
      options: [
        { value: 'all', label: 'All programs' },
        { value: 'AUTH', label: 'Authentication module' },
        { value: 'CRON', label: 'Timing program' },
        { value: 'DAEMON', label: 'Background program' },
        { value: 'FTP', label: 'FTP program' },
        { value: 'KERN', label: 'Kernel' },
        { value: 'MAIL', label: 'Mail program' },
        { value: 'NEWS', label: 'News' },
        { value: 'SYSLOG', label: 'Syslog process' },
        { value: 'USER', label: 'User-defined' },
        { value: 'SFprog', label: 'SFprogram' }
      ],
      // info: {
      //   "all": "all programs",
      //   "AUTH": "Authentication module",
      //   "CRON": "Timing program",
      //   "DAEMON": "background program",
      //   "FTP": "ftp program",
      //   "KERN": "Kernel",
      //   "MAIL": "mail program",
      //   "NEWS": "News",
      //   "SYSLOG": "syslog process",
      //   "USER": "User-defined",
      //   "SFprog": "SFprogram"
      // },
      isButtonGroup: false
    },
    {
      key: 'Level',
      label: 'Level',
      type: 'select',
      placeholder: 'Select level',
      options: [
        { value: 'all', label: 'All levels' },
        { value: 'INFO', label: 'INFO and above' },
        { value: 'NOTICE', label: 'NOTICE and above' },
        { value: 'WARNING', label: 'Warning and above' },
        { value: 'ERR', label: 'Error message' }
      ],
      // info: {
      //   "all": "all levels",
      //   "INFO": "INFO and above",
      //   "NOTICE": "NOTICE and above",
      //   "WARNING": "warning and above",
      //   "ERR": "Error message"
      // },
      isButtonGroup: false
    }
  ];

  const validateRemoteForm = () => {
    const newErrors = {};
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    const portRegex = /^([1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])$/;

    if (!syslogConfig.Remote[0].Ip || !ipRegex.test(syslogConfig.Remote[0].Ip)) {
      newErrors.ip = "Please enter a valid IP address";
    }
    if (!syslogConfig.Remote[0].Port || !portRegex.test(syslogConfig.Remote[0].Port)) {
      newErrors.port = "Please enter a valid port number (1-65535)";
    }
    if (!syslogConfig.Remote[0].Proto) {
      newErrors.proto = "Please select a protocol";
    }
    if (!syslogConfig.Remote[0].Facility) {
      newErrors.facility = "Please select a facility";
    }
    if (!syslogConfig.Remote[0].Level) {
      newErrors.level = "Please select a level";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const fetchSyslogConfig = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_SYSLOG_CONFIG, {
        deviceId: deviceId
      });
      if (response) {
        const remoteConfig = response.Remote?.[0] || initialSyslogConfig.Remote[0];
        setSyslogConfig({
          Remote: [{
            Facility: remoteConfig.Facility || "",
            Ip: remoteConfig.Ip || "",
            Level: remoteConfig.Level || "",
            Port: remoteConfig.Port || "",
            Proto: remoteConfig.Proto || ""
          }],
          "Rsyslog Config": response["Rsyslog Config"] || ""
        });
      }
    } catch (error) {
      console.error("Error fetching syslog config:", error);
      setSyslogConfig(initialSyslogConfig);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchSyslogConfig();
  }, [deviceId]);

  const handleSave = async () => {
    if (activeTab === "remote" && !validateRemoteForm()) return;

    const toastId = toast.loading(`Updating ${activeTab} syslog configuration...`, {
      pauseOnFocusLoss: false
    });
    setUpdateLoading(true);

    try {
      const payload = {
        deviceId: deviceId,
        isUpdate: true
      };

      if (activeTab === "remote") {
        payload.Remote = [syslogConfig.Remote[0]];
        payload["Rsyslog Config"] = "null";
      } else {
        payload.Remote = [];
        payload["Rsyslog Config"] = syslogConfig["Rsyslog Config"];
      }

      const response = await axios.post(UPDATE_SYSLOG_CONFIG, payload);

      if (response?.statusCode === 200) {
        toast.update(toastId, {
          render: `Successfully updated ${activeTab} syslog configuration`,
          type: "success",
          isLoading: false,
          autoClose: 3000,
          pauseOnFocusLoss: false
        });
      } else {
        toast.update(toastId, {
          render: response?.message || `Failed to update ${activeTab} configuration`,
          type: "error",
          isLoading: false,
          autoClose: 3000,
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.update(toastId, {
        render: `Error updating ${activeTab} configuration`,
        type: "error",
        isLoading: false,
        autoClose: 3000,
        pauseOnFocusLoss: false
      });
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleFieldChange = (key, value) => {
    if (activeTab === 'remote') {
      setSyslogConfig({
        ...syslogConfig,
        Remote: [{
          ...syslogConfig.Remote[0],
          [key]: value
        }]
      });
    } else {
      setSyslogConfig({
        ...syslogConfig,
        "Rsyslog Config": value
      });
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <Col style={syslogStyles.container} xl={12}>
      <div style={syslogStyles.toolbar}>

        <Button
          id="remoteTab"
          onClick={() => setActiveTab('remote')}
          style={getSyslogTabStyle(activeTab === 'remote')}
        >
          <i className="ri-remote-control-line" style={syslogStyles.icon}></i>
          <span>Remote Syslog</span>
        </Button>
        <UncontrolledTooltip placement="bottom" target="remoteTab">
          Remote Syslog Configuration
        </UncontrolledTooltip>

        <Button
          id="rsyslogTab"
          onClick={() => setActiveTab('rsyslog')}
          style={getSyslogTabStyle(activeTab === 'rsyslog')}
        >
          <i className="ri-file-list-line" style={syslogStyles.icon}></i>
          <span>Rsyslog</span>
        </Button>
        <UncontrolledTooltip placement="bottom" target="rsyslogTab">
          Rsyslog Configuration
        </UncontrolledTooltip>

        <div style={syslogStyles.divider}></div>
        {isAdmin && (
          <div>
            <Button
              id="saveBtn"
              onClick={handleSave}
              disabled={updateLoading}
              style={syslogStyles.saveButton}
            >
              {updateLoading ? (
                <Spinner size="sm" style={syslogStyles.spinner} />
              ) : (
                <i className="ri-save-line" style={syslogStyles.icon}></i>
              )}
            </Button>
            <UncontrolledTooltip placement="bottom" target="saveBtn">
              Save Configuration
            </UncontrolledTooltip>
          </div>
        )}

        <Button
          id="reloadBtn"
          onClick={fetchSyslogConfig}
          disabled={loading}
          style={syslogStyles.refreshButton}
        >
          {loading ? (
            <Spinner size="sm" style={syslogStyles.spinner} />
          ) : (
            <i className="ri-refresh-line" style={syslogStyles.icon}></i>
          )}
        </Button>
        <UncontrolledTooltip placement="bottom" target="reloadBtn">
          Reload Configuration
        </UncontrolledTooltip>
      </div>

      <div style={syslogStyles.content}>
        <TabContent activeTab={activeTab}>
          <TabPane tabId="remote">
            <Form>
              <Row>
                {remoteFields.map(field => (
                  <Col md={6} key={field.key}>
                    <SyslogField
                      label={field.label}
                      type={field.type}
                      value={syslogConfig.Remote[0][field.key]}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      error={errors[field.key.toLowerCase()]}
                      placeholder={field.placeholder}
                      options={field.options}
                      info={field.info}
                    />
                  </Col>
                ))}
              </Row>
            </Form>
          </TabPane>
          <TabPane tabId="rsyslog">
            <SyslogField
              type="textarea"
              value={syslogConfig["Rsyslog Config"]}
              onChange={(e) => handleFieldChange("Rsyslog Config", e.target.value)}
              placeholder={`
# /etc/rsyslog.conf configuration file for rsyslog
#### MODULES ####
module(load=\"imuxsock\") # provides support for local system logging
module(load=\"imklog\")   # provides kernel logging support
#### GLOBAL DIRECTIVES ####
$FileCreateMode 0640
$DirCreateMode 0755
$Umask 0022
$WorkDirectory /var/spool/rsyslog
$template rfc3339msecFmt,\"%timegenerated:1:23:date-rfc3339%%timegenerated:27:33:date-rfc3339% %syslogtag:1:32%%msg%\\n\"
#### RULES ####
# intf_stats log
if ($msg contains  \"intf_statistics\")then {
    stop
}
else {
    *.*          -/var/log/syslog;rfc3339msecFmt
}
#*.*				-/var/log/syslog;rfc3339msecFmt
cron.*				-/var/log/cron.log;rfc3339msecFmt
kern.*				-/var/log/kern.log;rfc3339msecFmt
*.emerg				:omusrmsg:*
$ModLoad imudp.so
$UDPServerRun 514
$ModLoad imudp.so'
'$UDPServerRun 514'" 
`}
            />
          </TabPane>
        </TabContent>
      </div>
    </Col>
  );
};

export default SyslogyLogs_logs;
