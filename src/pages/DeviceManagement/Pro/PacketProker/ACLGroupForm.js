import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Input, Button, Spinner, UncontrolledTooltip, Modal, ModalBody, Table } from 'reactstrap';
import { toast } from 'react-toastify';
import { buttonStyles } from '../CommonStyle';
import SimpleBar from 'simplebar-react';
import 'react-toastify/dist/ReactToastify.css';
import 'simplebar-react/dist/simplebar.min.css';
import axios from 'axios';
import { PRO_GET_ACL_RULE_URL, PRO_DELETE_ACL_RULE_URL } from '../../../../helpers/url_helper';
import ACLRuleConfig from './ACLRuleConfig';
import { RiAddLine, RiRefreshLine} from 'react-icons/ri';

const styles = {
  ruleDetails: {
    color: '#666',
    fontSize: '13px',
    lineHeight: '1.5',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  detailItem: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: '2px 8px',
    borderRadius: '4px',
    border: '1px solid #e0e0e0'
  },
  noRules: {
    textAlign: 'center',
    padding: '40px 20px',
    color: '#666',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    border: '1px dashed #dee2e6'
  }
};

const ACLGroupForm = ({ groupid }) => {
  const deviceId = useParams().id;
  const [activeTab, setActiveTab] = useState('config');
  const [isLoading, setIsLoading] = useState(false);
  const [groupData, setGroupData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRule, setSelectedRule] = useState(null);

  useEffect(() => {
    fetchGroupData();
  }, [groupid, deviceId]);

  const fetchGroupData = useCallback(async () => {
    try {
      const response = await axios.post(PRO_GET_ACL_RULE_URL, {
        deviceId,
        group: groupid
      });
      setGroupData(response);
    } catch (error) {
      console.error('Error fetching group data:', error);
    }
  }, [deviceId, groupid]);

  const handleDelete = async (index) => {
    try {
      setIsLoading(true);
      const response = await axios.post(PRO_DELETE_ACL_RULE_URL, {
        deviceId,
        group: groupid,
        index
      });
      if (response?.statusCode === 200) {
        toast.success(response?.message || 'Rule deleted successfully');
        fetchGroupData();
      } else {
        toast.error(response?.message || 'Failed to delete rule');
      }
    } catch (error) {
      toast.error('Failed to delete rule');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (rule, index) => {
    const ruleData = {
      index: parseInt(index),
      ruleType: rule?.['Rule Type'] || '',
      ruleCfg: {
        ...rule?.['Rule Cfg'] || {}
      }
    };
    setSelectedRule(ruleData);
    console.log('Selected Rule Data:', ruleData);
    toggleModal();
  };

  const toggleModal = () => {
    if (isModalOpen) {
      setSelectedRule(null);
    }
    setIsModalOpen(!isModalOpen);
  };

  const handleRefresh = () => {
    fetchGroupData();
    toggleModal();
  };

  const handleAddRule = () => {
    setSelectedRule(null);
    toggleModal();
  };

  const renderRuleDetails = (rule) => {
    const ruleCfg = rule['Rule Cfg'];
    if (!ruleCfg) return 'No rule configuration available';

    const details = [];
    let currentPair = '';
    
    const commonFields = {
      'Source Ip': 'Source IP',
      'Source Ip Mask': 'Mask',
      'Destination Ip': 'Dest IP',
      'Destination Ip Mask': 'Mask',
      'Source Port': 'Source Port',
      'Destination Port': 'Dest Port',
      'Source Mac': 'Source MAC',
      'Destination Mac': 'Dest MAC',
      'Vlan L1': 'VLAN',
      'Imsi': 'IMSI',
      'Url': 'URL',
      'Packet Type': 'Type'
    };

    Object.entries(ruleCfg).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        const label = commonFields[key] || key;
        
        if (key.includes('Mask')) {
          // Append mask to the previous IP entry
          const lastDetail = details[details.length - 1];
          if (lastDetail) {
            const baseValue = lastDetail.props.children;
            details[details.length - 1] = (
              <span key={lastDetail.key} style={styles.detailItem}>
                {baseValue.split(':')[0]}: {baseValue.split(':')[1].trim()}/{value}
              </span>
            );
          }
        } else {
          details.push(
            <span key={key} style={styles.detailItem}>
              {`${label}: ${value}`}
            </span>
          );
        }
      }
    });

    return <div style={styles.ruleDetails}>{details}</div>;
  };

  const renderContent = () => {
    return (
      <div>
        <div className="d-flex justify-content-end align-items-center mb-3">
          <div className="d-flex align-items-center me-3">
            <Button
              style={{
                ...buttonStyles.base,
                background: activeTab === 'config' ? '#f0f7ff' : 'transparent',
                border: `1px solid ${activeTab === 'config' ? '#0d6efd' : '#e0e0e0'}`,
                color: activeTab === 'config' ? '#0d6efd' : '#666',
                fontWeight: activeTab === 'config' ? '500' : '400'
              }}
              onClick={() => setActiveTab('config')}
            >
              Config
            </Button>
            <div className="mx-2" style={{ width: '1px', height: '24px', background: '#e0e0e0' }}></div>
            <Button
              style={{
                ...buttonStyles.base,
                background: activeTab === 'stats' ? '#f0f7ff' : 'transparent',
                border: `1px solid ${activeTab === 'stats' ? '#0d6efd' : '#e0e0e0'}`,
                color: activeTab === 'stats' ? '#0d6efd' : '#666',
                fontWeight: activeTab === 'stats' ? '500' : '400'
              }}
              onClick={() => setActiveTab('stats')}
            >
              Stats
            </Button>
          </div>

          <div className="d-flex align-items-center gap-2">
            <Button
              id="refreshBtn"
              onClick={fetchGroupData}
              disabled={isLoading}
              style={{
                ...buttonStyles.iconButton,
                background: '#e6f3ff',
                border: '1px solid #0d6efd',
                color: '#0d6efd'
              }}
            >
              <RiRefreshLine style={{ fontSize: '14px' }} />
            </Button>
            <UncontrolledTooltip placement="bottom" target="refreshBtn">
              Refresh Rules
            </UncontrolledTooltip>

            {activeTab === 'config' && (
              <>
                <Button
                  id="addRuleBtn"
                  onClick={handleAddRule}
                  style={{
                    ...buttonStyles.iconButton,
                    background: '#e6f3ff',
                    border: '1px solid #0d6efd',
                    color: '#0d6efd'
                  }}
                >
                  <RiAddLine style={{ fontSize: '14px' }} />
                </Button>
                <UncontrolledTooltip placement="bottom" target="addRuleBtn">
                  Add New Rule
                </UncontrolledTooltip>
              </>
            )}
          </div>
        </div>

        {activeTab === 'config' && (
          <div className="mt-4">
            <h5 className="mb-3">Existing Rules</h5>
            {groupData?.AclGroups?.[groupid]?.Rules && 
             Object.entries(groupData.AclGroups[groupid].Rules).length > 0 ? (
              <SimpleBar style={{ maxHeight: '600px' }}>
                <Table hover responsive>
                  <thead>
                    <tr>
                      <th>Rule Index</th>
                      <th>Rule Type</th>
                      <th>Configuration</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(groupData.AclGroups[groupid].Rules).map(([index, rule]) => (
                      <tr key={index}>
                        <td>{index}</td>
                        <td>{rule['Rule Type']}</td>
                        <td>{renderRuleDetails(rule)}</td>
                        <td>
                          <div className="d-flex gap-2">
                            <Button
                              id={`editBtn${index}`}
                              onClick={() => handleEdit(rule, index)}
                              style={{
                                ...buttonStyles.iconButton,
                                background: '#e6f3ff',
                                border: '1px solid #0d6efd',
                                color: '#0d6efd'
                              }}
                            >
                              <i className="ri-edit-line" style={{ fontSize: '14px' }} />
                            </Button>
                            <UncontrolledTooltip placement="bottom" target={`editBtn${index}`}>
                              Edit Rule
                            </UncontrolledTooltip>

                            <Button
                              id={`deleteBtn${index}`}
                              onClick={() => handleDelete(index)}
                              disabled={isLoading}
                              style={{
                                ...buttonStyles.iconButton,
                                background: '#ffe6e6',
                                border: '1px solid #dc3545',
                                color: '#dc3545'
                              }}
                            >
                              {isLoading ? (
                                <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                              ) : (
                                <i className="ri-delete-bin-line" style={{ fontSize: '14px' }} />
                              )}
                            </Button>
                            <UncontrolledTooltip placement="bottom" target={`deleteBtn${index}`}>
                              Delete Rule
                            </UncontrolledTooltip>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </SimpleBar>
            ) : (
              <div style={styles.noRules}>
                <i className="ri-information-line mb-2" style={{ fontSize: '24px', color: '#999' }} />
                <p className="mb-0">No rules configured for this group. Click the "+" button to add a new rule.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'stats' && (
          <div>Stats Content</div>
        )}
      </div>
    );
  };

  return (
    <div>
      <div className="p-4">
        {renderContent()}
      </div>

      <Modal
        isOpen={isModalOpen}
        toggle={toggleModal}
        size="xl"
        centered
        backdrop="static"
      >
        <ModalBody>
          <ACLRuleConfig 
            deviceId={deviceId}
            groupid={groupid}
            selectedRule={selectedRule}
            groupData={groupData}
            onRefresh={handleRefresh}
            onClose={toggleModal}
          />
        </ModalBody>
      </Modal>
    </div>
  );
};

export default ACLGroupForm;
