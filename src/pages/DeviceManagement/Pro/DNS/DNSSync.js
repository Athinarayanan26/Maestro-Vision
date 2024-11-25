import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { GET_DNS_SYNC, UPDATE_DNS_SYNC } from '../../../../helpers/url_helper';
import { Spinner, Input, Button, UncontrolledTooltip, FormFeedback } from 'reactstrap';
import { toast, ToastContainer } from 'react-toastify';
import { RiSave3Line, RiRefreshLine } from 'react-icons/ri';

const DNSSync = forwardRef((props, ref) => {
  const { id: deviceId } = useParams();
  const [data, setData] = useState({ 
    "Sync Status": "", 
    "Sync Time": "" 
  });
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showTimeWarning, setShowTimeWarning] = useState(false);

  const syncStatusOptions = ["stillsync", "waitsync", "preparesync", "sync ok", "syncfailed"];

  useImperativeHandle(ref, () => ({
    handleRefresh: fetchData,
    handleSave: handleSave
  }));

  const validateSyncTime = (value) => {
    const num = parseInt(value);
    return num >= 0 && num <= 65535;
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_DNS_SYNC, { deviceId });
      if (response) {
        setData(response);
      } else {
        setData({ "Sync Status": "", "Sync Time": "" });
      }
    } catch (error) {
      console.error('Error fetching DNS sync data:', error);
      setData({ "Sync Status": "", "Sync Time": "" });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    const newErrors = {};
    if (!syncStatusOptions.includes(data["Sync Status"])) {
      newErrors["Sync Status"] = "Invalid sync status";
    }
    if (!validateSyncTime(data["Sync Time"])) {
      newErrors["Sync Time"] = "Value must be between 0 and 65535";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSaveLoading(true);
    try {
      const response = await axios.post(UPDATE_DNS_SYNC, {
        deviceId,
        syncStatus: data["Sync Status"],
        syncTime: parseInt(data["Sync Time"])
      });
      
      if (response?.statusCode === 200) {
        toast.success("DNS Sync updated successfully", {
          toastId: "dns-sync-success",
          pauseOnFocusLoss: false
        });
      } else {
        toast.error(response?.message || "Failed to update DNS Sync", {
          toastId: "dns-sync-error",
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to update DNS Sync", {
        toastId: "dns-sync-error",
        pauseOnFocusLoss: false
      });
      throw error;
    } finally {
      setSaveLoading(false);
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
    <div className="row g-3 mb-4" style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div className="col-md-6" style={{ maxWidth: '500px' }}>
        <div style={{
          padding: '8px 16px',
          background: '#fff',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          height: '100%',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
          <span style={{
            fontSize: '14px',
            color: '#333',
            fontWeight: '500'
          }}>
            Sync Status
          </span>
          <Input
            type="select"
            value={data["Sync Status"]}
            onChange={(e) => {
              setData({ ...data, "Sync Status": e.target.value });
              setErrors({ ...errors, "Sync Status": "" });
            }}
            invalid={!!errors["Sync Status"]}
            style={{
              width: '200px',
              height: '40px',
              fontSize: '14px'
            }}
            placeholder="stillsync"
          >
            <option value="">Select status</option>
            {syncStatusOptions.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </Input>
          <FormFeedback>{errors["Sync Status"]}</FormFeedback>
        </div>
      </div>

      <div className="col-md-6" style={{ maxWidth: '500px' }}>
        <div style={{
          padding: '8px 16px',
          background: '#fff',
          borderRadius: '6px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          height: '100%',
          borderLeft: '1px solid #dee2e6',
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
              Sync Time
            </span>
            <Input
              type="number"
              value={data["Sync Time"]}
              min={0}
              max={65535}
              onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
              onChange={(e) => {
                setData({ ...data, "Sync Time": e.target.value });
                setErrors({ ...errors, "Sync Time": "" });
                setShowTimeWarning(!validateSyncTime(e.target.value));
              }}
              invalid={!!errors["Sync Time"]}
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
          <FormFeedback>{errors["Sync Time"]}</FormFeedback>
        </div>
      </div>
      <ToastContainer pauseOnFocusLoss={false} />
    </div>
  );
});

DNSSync.displayName = 'DNSSync';
export default DNSSync;