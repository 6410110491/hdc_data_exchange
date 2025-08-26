import React, { useCallback, useState } from 'react';
import axios from 'axios';
import { Button, Container, Form, Card, Alert } from 'react-bootstrap';
import { useDropzone } from 'react-dropzone';

function HomePage() {
    const [zipFile, setZipFile] = useState(null);
    const [tableName, setTableName] = useState('');
    const [cid, setCID] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const onDrop = useCallback((acceptedFiles) => {
        const file = acceptedFiles[0];
        if (file && file.name.toLowerCase().endsWith('.zip')) {
            setZipFile(file);
            setErrorMsg('');
        } else {
            setErrorMsg('กรุณาอัปโหลดเฉพาะไฟล์ .zip เท่านั้น');
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'application/zip': ['.zip'] },
        multiple: false,
    });

    const handleSubmitFile = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setSuccessMsg('');

        if (!zipFile || !tableName || !cid) {
            setErrorMsg('กรุณากรอกข้อมูลให้ครบถ้วน');
            return;
        }

        const formData = new FormData();
        formData.append('zipfile', zipFile);
        formData.append('tableName', tableName);
        formData.append('password', cid); // ใช้ CID เป็น password

        try {
            const response = await axios.post('http://localhost:4000/api/upload', formData);
            setSuccessMsg(response.data.message);
            setZipFile(null);
            setTableName('');
            setCID('');
        } catch (err) {
            setErrorMsg(err.response?.data?.error || 'เกิดข้อผิดพลาด');
        }
    };

    return (
        <Container style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center',
            justifyContent: 'center', flexDirection: "column"
        }}>
            <Card className="shadow-lg w-100" style={{ maxWidth: 600, margin: '0 auto', padding: '2rem' }}>
                <h3 className="mb-4 text-center">อัปโหลดไฟล์ Zip เพื่อสร้างตาราง</h3>

                {errorMsg && <Alert variant="danger">{errorMsg}</Alert>}
                {successMsg && <Alert variant="success">{successMsg}</Alert>}

                <div
                    {...getRootProps()}
                    className={`border  p-4 text-center rounded ${isDragActive ? 'bg-light' : ''}`}
                    style={{ cursor: 'pointer' }}
                >
                    <input {...getInputProps()} />
                    {
                        zipFile ? (
                            <p>เลือกไฟล์: {zipFile.name}</p>
                        ) : (
                            <p>{isDragActive ? 'วางไฟล์ตรงนี้...' : 'ลากไฟล์ .zip มาวาง หรือคลิกเพื่อเลือกไฟล์'}</p>
                        )
                    }
                </div>

                <Form onSubmit={handleSubmitFile} className="mt-4">
                    <Form.Group className="mb-3">
                        <Form.Label>ชื่อตาราง (Table Name)</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="กรุณากรอกชื่อตาราง"
                            value={tableName}
                            onChange={(e) => setTableName(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>เลขบัตรประจำตัวประชาชน (ใช้เป็นรหัสผ่าน zip)</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="กรุณากรอกเลขบัตร 13 หลัก"
                            value={cid}
                            onChange={(e) => setCID(e.target.value)}
                            maxLength={13}
                        />
                    </Form.Group>

                    <Button variant="primary" type="submit" className="w-100">
                        อัปโหลดและสร้างตาราง
                    </Button>
                </Form>
            </Card>
        </Container>
    );
}

export default HomePage;
