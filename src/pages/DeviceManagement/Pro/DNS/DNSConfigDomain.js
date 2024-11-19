import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { GET_DNS_CONFIG_DOMAIN, UPDATE_DNS_CONFIG_DOMAIN } from '../../../../helpers/url_helper';
import NoDataFound from '../NoData';
import { Spinner, FormGroup, Label, Input, FormFeedback } from 'reactstrap';
import { toast } from 'react-toastify';

const DNSConfigDomain = forwardRef((props, ref) => {
  const { id: deviceId } = useParams();
  const [data, setData] = useState({ "Domain Name": "" });
  const [loading, setLoading] = useState(false);

  useImperativeHandle(ref, () => ({
    handleRefresh: fetchData,
    handleSave: handleSave
  }));

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_DNS_CONFIG_DOMAIN, { deviceId });
      setData(response);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching DNS config domain data:', error);
      setData({ "Domain Name": "" });
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await axios.post(UPDATE_DNS_CONFIG_DOMAIN, {
        deviceId,
        domainName: data["Domain Name"]
      });
      
      if (response?.statusCode === 200) {
        toast.success("DNS Domain configuration updated successfully", {
          toastId: "dns-domain-success",
          pauseOnFocusLoss: false
        });
      } else {
        toast.error(response?.message || "Failed to update DNS Domain configuration", {
          toastId: "dns-domain-error",
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to update DNS Domain configuration", {
        toastId: "dns-domain-error",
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
        <Label for="domainName">Domain Name</Label>
        <Input
          id="domainName"
          type="text"
          value={data["Domain Name"]}
          onChange={(e) => setData({ ...data, "Domain Name": e.target.value })}
          placeholder="Enter domain name"
        />
      </FormGroup>
    </div>
  );
});

// Add display name
DNSConfigDomain.displayName = 'DNSConfigDomain';

export default DNSConfigDomain; 