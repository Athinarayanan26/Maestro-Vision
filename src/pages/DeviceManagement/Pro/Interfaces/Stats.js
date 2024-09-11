import React from 'react';
import { Table, Card, CardBody, CardHeader } from 'reactstrap';

const data = {
    "IG1": {
        "deduplication_stat": {},
        "drop_packets": 0,
        "in_bps": 0,
        "in_octets": 0,
        "in_packets": 0,
        "in_pps": 0,
        "out_bps": 0,
        "out_octets": 0,
        "out_packets": 0,
        "out_pps": 0,
        "packet_type_bps": {},
        "packet_type_octets": {},
        "packet_type_packets": {},
        "packet_type_pps": {},
        "rule_not_hit_packets": 0,
        "rx_broken_packets": 0,
        "rx_miss_packets": 0,
        "tx_error_packets": 0
    },
    "IG2": {
        "deduplication_stat": {},
        "drop_packets": 0,
        "in_bps": 0,
        "in_octets": 0,
        "in_packets": 0,
        "in_pps": 0,
        "out_bps": 0,
        "out_octets": 0,
        "out_packets": 0,
        "out_pps": 0,
        "packet_type_bps": {},
        "packet_type_octets": {},
        "packet_type_packets": {},
        "packet_type_pps": {},
        "rule_not_hit_packets": 0,
        "rx_broken_packets": 0,
        "rx_miss_packets": 0,
        "tx_error_packets": 0
    }
    // ... other interface data
};

const Stats = () => {
 
  const allKeys = Object.keys(data[Object.keys(data)[0]]);

  return (
    <Card>
      <CardHeader>
        <h4 className="card-title mb-0">Interface Statistics</h4>
      </CardHeader>
      <CardBody>
        <div className="table-responsive">
          <Table className="table-striped table-nowrap align-middle mb-0">
            <thead>
              <tr>
                <th>Interface</th>
                {allKeys.map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(data).map(([key, stats]) => (
                <tr key={key}>
                  <td>{key}</td>
                  {allKeys.map((statKey) => (
                    <td key={statKey}>
                      {typeof stats[statKey] === 'object'
                        ? JSON.stringify(stats[statKey])
                        : stats[statKey]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </CardBody>
    </Card>
  );
};

export default Stats;
