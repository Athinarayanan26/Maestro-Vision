import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { GET_DNS_CONFIG, UPDATE_DNS_CONFIG } from '../../../../helpers/url_helper';
import NoDataFound from '../NoData';
import { Spinner, FormGroup, Label, Input, FormFeedback } from 'reactstrap';
import { toast } from 'react-toastify';

const DNSConfig = forwardRef((props, ref) => {
  const { id: deviceId } = useParams();
  const [data, setData] = useState({ "Aging Time": 8 });
  const [loading, setLoading] = useState(false);

  useImperativeHandle(ref, () => ({
    handleRefresh: fetchData,
    handleSave: handleSave
  }));

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_DNS_CONFIG, { deviceId });
      setData(response);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching DNS config data:', error);
      setData({ "Aging Time": 8 });
      setLoading(false);
    }
  };

  const handleSave = async () => {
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
    <div className="p-3">
      <FormGroup>
        <Label for="agingTime">Aging Time</Label>
        <Input
          id="agingTime"
          type="number"
          value={data["Aging Time"]}
          onChange={(e) => setData({ ...data, "Aging Time": parseInt(e.target.value) })}
          min={1}
          max={24}
          onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
        />
        <FormFeedback>Aging time must be between 1 and 24 hours</FormFeedback>
      </FormGroup>
    </div>
  );
});

DNSConfig.displayName = 'DNSConfig';

export default DNSConfig; 