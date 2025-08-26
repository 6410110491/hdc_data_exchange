import React, { useEffect, useState } from 'react';
import { Button, Container, Card, Row, Col, Spinner, Alert } from 'react-bootstrap';
import axios from 'axios';

function SearchChartPage() {
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');

    const changepage = (path) => {
        window.location.href = "/" + path;
    };

    useEffect(() => {
        const fetchTables = async () => {
            try {
                const res = await axios.get('http://localhost:4000/api/gettables');
                const tableList =  res.data
                setTables(tableList);
            } catch (error) {
                setErrorMsg('ไม่สามารถโหลดรายการตารางได้');
            } finally {
                setLoading(false);
            }
        };
        fetchTables();
    }, []);

    return (
        <Container className="mt-5 mb-5">
            <Card className="shadow-lg" style={{ margin: '0 auto', padding: '2rem' }}>
                <h3 className="text-center mb-4">เลือกตารางเพื่อดูแผนภูมิ</h3>

                {loading ? (
                    <div className="text-center">
                        <Spinner animation="border" role="status" />
                    </div>
                ) : errorMsg ? (
                    <Alert variant="danger">{errorMsg}</Alert>
                ) : (
                    <Row xs={1} md={2} lg={3} className="g-4">
                        {tables.map((table, idx) => (
                            <Col key={idx}>
                                <Card
                                    className="shadow-sm chart-card"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => changepage(`searchchart/${table}`)}
                                >
                                    <Card.Body>
                                        <Card.Title>{table}</Card.Title>
                                        <Card.Text>คลิกเพื่อดูแผนภูมิ</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}
            </Card>
        </Container>
    );
}

export default SearchChartPage;
