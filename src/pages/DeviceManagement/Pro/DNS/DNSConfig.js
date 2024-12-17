import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { 
  GET_DNS_CONFIG_AGE, 
  UPDATE_DNS_CONFIG_Age, 
  GET_DNS_CONFIG_DOMAIN, 
  UPDATE_DNS_CONFIG_DOMAIN 
} from '../../../../helpers/url_helper';
import { Spinner, Input, FormFeedback } from 'reactstrap';
import { toast } from 'react-toastify';
const DNSConfig = forwardRef((props, ref) => {
  const { id: deviceId } = useParams();
  const [data, setData] = useState({
    "Aging Time": "",
    "Domain Name": ""
  });
  const [loading, setLoading] = useState({
    agingTime: false,
    domainName: false
  });
  const [showTimeWarning, setShowTimeWarning] = useState(false);

  useImperativeHandle(ref, () => ({
    handleRefresh: fetchData,
    handleSave: handleSave
  }));

  const validateAgingTime = (value) => {
    const num = parseInt(value);
    return num >= 0 && num <= 65535;
  };

  const fetchData = async () => {
    setLoading({agingTime: true, domainName: true});
    try {
      const [ageResponse, domainResponse] = await Promise.all([
        axios.post(GET_DNS_CONFIG_AGE, { deviceId }),
        axios.post(GET_DNS_CONFIG_DOMAIN, { deviceId })
      ]);
      setData({
        "Aging Time": ageResponse["Aging Time"],
        "Domain Name": domainResponse["Domain Name"]
      });
    } catch (error) {
      console.error('Error fetching DNS config data:', error);
      setData({ "Aging Time": "", "Domain Name": "" });
    } finally {
      setLoading({agingTime: false, domainName: false});
    }
  };

  const handleSave = async () => {
    if (!validateAgingTime(data["Aging Time"])) {
      return;
    }

    const updatedFields = {};
    
    if (data["Aging Time"] !== "") {
      setLoading(prev => ({...prev, agingTime: true}));
      updatedFields.agingTime = true;
    }
    
    if (data["Domain Name"] !== "") {
      setLoading(prev => ({...prev, domainName: true}));
      updatedFields.domainName = true;
    }

    try {
      const promises = [];
      const responses = {};

      if (updatedFields.agingTime) {
        promises.push(
          axios.post(UPDATE_DNS_CONFIG_Age, {
            deviceId,
            isUpdate: true,
            "Aging Time": parseInt(data["Aging Time"])
          }).then(res => responses.age = res)
        );
      }

      if (updatedFields.domainName) {
        promises.push(
          axios.post(UPDATE_DNS_CONFIG_DOMAIN, {
            deviceId,
            domainName: data["Domain Name"]
          }).then(res => responses.domain = res)
        );
      }

      await Promise.all(promises);

      const allSuccess = Object.values(responses).every(res => res?.statusCode === 200);
      
      if (allSuccess) {
        toast.success(responses?.message || "DNS configuration updated successfully", {
          toastId: "dns-config-success",
          pauseOnFocusLoss: false
        });
        await fetchData();
      } else {
        toast.error(responses?.message || "Failed to update DNS configuration", {
          toastId: "dns-config-error",
          pauseOnFocusLoss: false
        });
        await fetchData();
      }
    } catch (error) {
      toast.error(error?.error || "Failed to update DNS configuration", {
        toastId: "dns-config-error",
        pauseOnFocusLoss: false
      });
      await fetchData();
    } finally {
      setLoading({agingTime: false, domainName: false});
    }
  };

  useEffect(() => {
    fetchData();
  }, [deviceId]);

  return (
    <div className="row g-3 mb-4">
      <div className="col-md-6">
        <div style={{
          padding: '8px 16px',
          background: '#fff',
          borderRadius: '6px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          height: '100%',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
          {/* Aging Time Input */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}>
            <span style={{
              fontSize: '14px',
              color: '#333',
              fontWeight: '500'
            }}>
              Aging Time (0 - 65535)
            </span>
            {loading.agingTime ? (
              <div style={{ width: '200px', textAlign: 'center' }}>
                <Spinner size="sm" color="primary" />
              </div>
            ) : (
              <Input
                type="number"
                value={data["Aging Time"]}
                min={0}
                max={65535}
                onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                onChange={(e) => {
                  setData({ ...data, "Aging Time": e.target.value });
                  setShowTimeWarning(!validateAgingTime(e.target.value));
                }}
                style={{
                  width: '200px',
                  height: '40px',
                  padding: '4px 8px',
                  fontSize: '14px'
                }}
              />
            )}
          </div>
          {showTimeWarning && (
            <div style={{ 
              color: '#dc3545', 
              fontSize: '12px',
              marginTop: '-12px'
            }}>
              Value must be between 0 and 65535
            </div>
          )}
          <FormFeedback>Aging time must be between 0 and 65535</FormFeedback>
        </div>
      </div>

      <div className="col-md-6">
        <div style={{
          padding: '8px 16px',
          background: '#fff', 
          borderRadius: '6px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          height: '100%',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
          {/* Domain Name Input */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}>
            <span style={{
              fontSize: '14px',
              color: '#333',
              fontWeight: '500'
            }}>
              Domain Name
            </span>
            {loading.domainName ? (
              <div style={{ flex: 1, textAlign: 'center' }}>
                <Spinner size="sm" color="primary" />
              </div>
            ) : (
              <Input
                type="text"
                value={data["Domain Name"]}
                onChange={(e) => setData({ ...data, "Domain Name": e.target.value })}
                style={{
                  flex: 1,
                  height: '40px',
                  padding: '4px 8px',
                  fontSize: '14px'
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

DNSConfig.displayName = 'DNSConfig';

export default DNSConfig;