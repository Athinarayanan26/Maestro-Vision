import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { GET_DNS_CONFIG_DOMAIN, UPDATE_DNS_CONFIG_DOMAIN } from '../../../../helpers/url_helper';
import { Spinner, Input } from 'reactstrap';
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
    } catch (error) {
      console.error('Error fetching DNS config domain data:', error);
      setData({ "Domain Name": "" });
    } finally {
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
        toast.success(response?.message || "DNS Domain configuration updated successfully", {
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
      toast.error(error?.error || "Failed to update DNS Domain configuration", {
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
              Domain Name
            </span>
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
          </div>
        </div>
      </div>
    </div>
  );
});

DNSConfigDomain.displayName = 'DNSConfigDomain';

export default DNSConfigDomain;