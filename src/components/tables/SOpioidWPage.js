import React, { useEffect, useState } from 'react'
import TableViewer from '../TableViewer';
import axios from 'axios';
import { Alert, Button, Col, Form, Row } from 'react-bootstrap';
import * as XLSX from "xlsx";

import { FaFileExcel, FaSearch } from "react-icons/fa";

function SOpioidWPage() {
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const [selected, setSelected] = useState('');
  const [pid, setPid] = useState('');

  const handleChange = (value) => {
    setSelected(prev => (prev === value ? '' : value)); // toggle on/off
  }

  useEffect(() => {
    const fetchTable = async () => {
      const res = await axios.get('http://localhost:4000/api/tables/s_opioid_w');
      setData(res.data);
      setColumns(Object.keys(res.data[0] || {}));
    };

    fetchTable();
  }, []);


  const fetchFilteredData = async () => {
    try {
      setErrorMsg('');
      let url = `http://localhost:4000/api/tables/s_opioid_w/filter`;
      const queryParams = new URLSearchParams();

      if (selected === 'option1') queryParams.append('pharma_code', '<NA>');
      if (selected === 'option2') queryParams.append('pharma_code', 'has');
      if (pid) queryParams.append('pid', pid);

      url += `?${queryParams.toString()}`;

      const res = await axios.get(url);
      setData(res.data);
      setColumns(Object.keys(res.data[0] || {}));
    } catch (err) {
      const msg = err.response?.data?.error || 'เกิดข้อผิดพลาดในการค้นหา';
      setData([]);
      setColumns([]);
      setErrorMsg(msg);
    }
  };

  // ฟังก์ชันคำนวณความกว้างของคอลัมน์
  const calculateColumnWidths = (data) => {
    if (!data || data.length === 0) return [];

    const keys = Object.keys(data[0]);
    return keys.map((key) => ({
      wch: Math.max(
        key.length, // ความยาวของหัวคอลัมน์
        ...data.map((item) =>
          item[key] ? item[key].toString().length : 0 // ความยาวสูงสุดของข้อมูลในแต่ละแถว
        )
      ) + 2,
    }));
  };

  const exportToExcel = () => {
    if (!data || data.length === 0) {
      console.error("ไม่มีข้อมูลสำหรับการส่งออก");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(data); // ใช้ข้อมูลที่ฟอร์แมตแล้ว
    const columnWidths = calculateColumnWidths(data);
    worksheet["!cols"] = columnWidths; // ตั้งค่าความกว้างของคอลัมน์

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Registrations");

    XLSX.writeFile(workbook, `s_opioid_w.xlsx`);
  };

  return (
    <div className="mt-4">
      <h5>ผลลัพธ์จากตาราง: <strong>s_opioid_w</strong></h5>
      <div>
        <Row className='mt-3 mb-3' style={{ display: 'flex', alignItems: "center", justifyContent: "space-between" }}>
          <Col md={12} lg={8}>
            <Form>
              <Form.Group className="mb-2">
                <Form.Check
                  type="checkbox"
                  label="เป้าหมายที่ยังไม่ดำเนินการ"
                  checked={selected === 'option1'}
                  onChange={() => handleChange('option1')}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Check
                  type="checkbox"
                  label="เป้าหมายที่ดำเนินการแล้ว"
                  checked={selected === 'option2'}
                  onChange={() => handleChange('option2')}
                />
              </Form.Group>

              <Form.Group className="mb-2 d-flex align-items-center gap-2">
                <Form.Control
                  type="text"
                  placeholder="กรอก PID"
                  value={pid}
                  onChange={(e) => setPid(e.target.value)}
                  style={{ maxWidth: '300px' }}
                />
              </Form.Group>
              <Button variant="outline-primary" onClick={fetchFilteredData}
                style={{ width: '100%', maxWidth: '300px' }}>
                <FaSearch /> กรอง
              </Button>
            </Form>
          </Col>



          {/* ปุ่มส่งออก Excel */}
          <Col md={12} lg={4} className="mt-3 mt-lg-0 d-flex justify-content-lg-end">
            <Button variant="outline-success"
              onClick={exportToExcel}>
              <FaFileExcel /> ส่งออกเป็นไฟล์ Excel
            </Button>
          </Col>
        </Row>
      </div>
      {errorMsg && (
        <Alert variant="danger" className="mt-3">
          {errorMsg}
        </Alert>
      )}
      <TableViewer data={data} columns={columns} />
    </div>
  )
}

export default SOpioidWPage