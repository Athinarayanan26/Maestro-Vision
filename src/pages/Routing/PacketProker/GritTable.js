import React from "react"
import { Grid, _ } from 'gridjs-react';
const data = [
  ["01", "Jonathan", "jonathan@example.com", "Senior Implementation Architect"],
  ["02", "Harold", "harold@example.com", "Forward Creative Coordinator"],
  ["03", "Shannon", "shannon@example.com", "Legacy Functionality Associate"],
  ["04", "Robert", "robert@example.com", "Product Accounts Technician"],
  ["05", "Noel", "noel@example.com", "Customer Data Director"],
  ["06", "Traci", "traci@example.com", "Corporate Identity Director"],
  ["07", "Kerry", "kerry@example.com", "Lead Applications Associate"],
  ["08", "Patsy", "patsy@example.com", "Dynamic Assurance Director"],
  ["09", "Cathy", "cathy@example.com", "Customer Data Director"],
  ["10", "Tyrone", "tyrone@example.com", "Senior Response Liaison"],
];

const GridTable = (tabledata) => {
    return (
        <div>
            <Grid
                data={data}
                columns={[{
                    name: 'ID',
                    formatter: (cell) => _(<span className="fw-semibold">{cell}</span>)
                },
                    "Name",
                {
                    name: 'Email',
                    formatter: (cell) => _(<a href="/#"> {cell} </a>)
                },
                {
                    name: 'Actions',
                    width: '120px',
                    formatter: (cell) => _(<a href='/#' className='text-reset text-decoration-underline'> Details </a>)
                },
                ]}
                search={true}
                sort={true}
                pagination={{ enabled: true, limit: 20, }}
            />
        </div>
    );
};

export default GridTable;
