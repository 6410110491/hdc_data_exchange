import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Container, Form, Alert, Row, Col, Card, Spinner } from 'react-bootstrap';
import SAncQualityPage from './tables/SAncQualityPage';
import SOpioidWPage from './tables/SOpioidWPage';
import BracaPage from './tables/BracaPage';

function SearchTablePage() {
    const [tableName, setTableName] = useState('');
    const [showtableName, setShowTableName] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const [alltablesName, setAllTableName] = useState([])


    const changepage = (path) => {
        window.location.href = "/" + path
    }

    const handleSearch = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setLoading(true);

        if (!tableName) {
            setLoading(false);
            setErrorMsg('กรุณาเลือกชื่อตาราง');
            return;
        }
        try {
            setShowTableName(tableName)
        } catch (error) {
            console.error('Error fetching data:', error.message);
        } finally {
            setLoading(false);
        }

    };

    useEffect(() => {
        const fetchTableName = async () => {
            try {
                const response = await axios.get('http://localhost:4000/api/gettables');
                setAllTableName(response.data);
            } catch (error) {
                console.error('Error fetching data:', error.message);
            }
        };

        fetchTableName();
    }, []);

    const getCustomPageComponent = (tableName) => {
        switch (tableName) {
            case 's_anc_quality':
                return <SAncQualityPage />;
            case 's_opioid_w':
                return <SOpioidWPage />;
            case 'braca1_2':
                return <BracaPage />;

            default:
                return null; // ถ้าไม่ match จะ return null
        }
    };


    return (
        <Container className="mt-5 mb-5">
            <Card className="shadow-lg" style={{ margin: '0 auto', padding: '2rem' }}>
                <h3 className="mb-4 text-center">ค้นหาตารางข้อมูล</h3>

                <Form onSubmit={handleSearch}>
                    <Row className="align-items-center">
                        <Col xs={12} md={8}>
                            <Form.Select aria-label="Default select example"
                                onChange={(e) => setTableName(e.target.value)}>
                                <option>-- เลือกตาราง --</option>
                                {alltablesName.map((table, index) => (
                                    <option key={index} value={table}>{table}</option>
                                ))}
                            </Form.Select>

                        </Col>
                        <Col xs={12} md={4} className="mt-2 mt-md-0">
                            <Button type="submit" variant="primary" className="w-100">
                                ค้นหา
                            </Button>
                        </Col>
                    </Row>
                </Form>

                {errorMsg && <Alert variant="danger" className="mt-3">{errorMsg}</Alert>}


                {loading ? (
                    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
                        <Spinner animation="border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </Spinner>
                    </div>
                ) : <>
                    {getCustomPageComponent(showtableName)}
                </>}
            </Card>
        </Container>
    );
}

export default SearchTablePage;
