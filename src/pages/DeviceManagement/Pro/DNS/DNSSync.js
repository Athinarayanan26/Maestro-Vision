import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { GET_DNS_SYNC, UPDATE_DNS_SYNC } from '../../../../helpers/url_helper';
import NoDataFound from '../NoData';
import { Spinner, FormGroup, Label, Input, Button } from 'reactstrap';
import { toast, ToastContainer } from 'react-toastify';

const DNSSync = forwardRef((props, ref) => {
  const { id: deviceId } = useParams();
  const [data, setData] = useState({ "Sync Status": "", "Sync Time": "" });
  const [loading, setLoading] = useState(false);

  useImperativeHandle(ref, () => ({
    handleRefresh: fetchData,
    handleSave: handleSave
  }));

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_DNS_SYNC, { deviceId });
      if (response) {
        setData(response);
      } else {
        setData({ "Sync Status": "", "Sync Time": "" });
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching DNS sync data:', error);
      setData({ "Sync Status": "", "Sync Time": "" });
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const response = await axios.post(UPDATE_DNS_SYNC, {
        deviceId,
        syncStatus: data["Sync Status"],
        syncTime: data["Sync Time"]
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

  if (!data || Object.keys(data).length === 0) {
    return <NoDataFound />;
  }

  return (
    <div>
      <FormGroup>
        <Label for="syncStatus">Sync Status</Label>
        <Input
          id="syncStatus"
          type="text"
          value={data["Sync Status"]}
          onChange={(e) => setData({ ...data, "Sync Status": e.target.value })}
        />
      </FormGroup>
      <FormGroup>
        <Label for="syncTime">Sync Time</Label>
        <Input
          id="syncTime"
          type="text"
          value={data["Sync Time"]}
          onChange={(e) => setData({ ...data, "Sync Time": e.target.value })}
        />
      </FormGroup>
      <ToastContainer pauseOnFocusLoss={false} />
    </div>
  );
});

DNSSync.displayName = 'DNSSync';
export default DNSSync; 