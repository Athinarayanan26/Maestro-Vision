import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { GET_DNS_CONFIG, UPDATE_DNS_CONFIG , GET_DNS_CONFIG_DOMAIN} from '../../../../helpers/url_helper';
import { Spinner, Input, FormFeedback } from 'reactstrap';
import { toast } from 'react-toastify';
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const DNSConfig = forwardRef((props, ref) => {
  const { isAdmin } = useDeviceManagement(); 
  const { id: deviceId } = useParams();
  const [data, setData] = useState({ "Aging Time": 8 });
  const [loading, setLoading] = useState(false);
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
    setLoading(true);
    try {
      const response = await axios.post(GET_DNS_CONFIG, { deviceId });
      setData(response);
    } catch (error) {
      console.error('Error fetching DNS config data:', error);
      setData({ "Aging Time": "" });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!validateAgingTime(data["Aging Time"])) {
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(UPDATE_DNS_CONFIG, {
        deviceId,
        agingTime: data["Aging Time"]
      });
      
      if (response?.statusCode === 200) {
        toast.success("DNS configuration updated successfully", {
          toastId: "dns-config-success",
          pauseOnFocusLoss: false
        });
      } else {
        toast.error(response?.message || "Failed to update DNS configuration", {
          toastId: "dns-config-error",
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to update DNS configuration", {
        toastId: "dns-config-error",
        pauseOnFocusLoss: false
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [deviceId]);

  if (loading) {
    return (
      <div className="text-center">
        <Spinner color="primary" />
      </div>
    );
  }

  return (
    <div className="row g-3 mb-4">
      <div className="col-12">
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
            gap: '8px',
          }}>
            <span style={{
              fontSize: '14px',
              color: '#333',
              fontWeight: '500'
            }}>
              Aging Time (0 - 65535)
            </span>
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
          </div>
          {showTimeWarning && (
            <div style={{ 
              color: '#dc3545', 
              fontSize: '12px',
              marginTop: '-4px'
            }}>
              Value must be between 0 and 65535
            </div>
          )}
          <FormFeedback>Aging time must be between 0 and 65535</FormFeedback>
        </div>
      </div>
    </div>
  );
});

DNSConfig.displayName = 'DNSConfig';

export default DNSConfig;