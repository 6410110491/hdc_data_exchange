import React, { useEffect, useState } from 'react'
import TableViewer from '../TableViewer';
import axios from 'axios';

function SAncQualityPage() {
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);

  useEffect(() => {
    const fetchTable = async () => {
      const res = await axios.get('http://localhost:4000/api/tables/s_anc_quality');
      setData(res.data);
      setColumns(Object.keys(res.data[0] || {}));
    };
    fetchTable();
  }, []);
  return (
    <div className="mt-4">
      <h5>ผลลัพธ์จากตาราง: <strong>s_anc_quality</strong></h5>
      <TableViewer data={data} columns={columns} />
    </div>
  )
}

export default SAncQualityPage