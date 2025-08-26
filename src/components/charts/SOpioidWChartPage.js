import React, { useEffect, useState } from 'react';
import { Button, Card, Container } from 'react-bootstrap';
import { BarChart } from '@mui/x-charts/BarChart';
import axios from 'axios';

function SOpioidWChartPage() {
    const [data, setData] = useState(null);

    const changepage = (path) => {
        window.location.href = '/' + path;
    };

    useEffect(() => {
        const fetchTable = async () => {
            const res = await axios.get('http://localhost:4000/api/tables/s_opioid_w/chart');
            setData(res.data);
        };
        fetchTable();
    }, []);

    return (
        <Container className="mt-5 mb-5">
            <div className="mb-4">
                <Button variant="outline-primary" onClick={() => changepage('searchchart')}>
                    Back
                </Button>
            </div>

            <Card className="shadow-lg" style={{ margin: '0 auto', padding: '2rem' }}>
                <h5>แผนภูมิแท่งจากตาราง: <strong>s_opioid_w</strong></h5>

                {data && (
                    <BarChart
                        height={300}
                        xAxis={[
                            {
                                scaleType: 'band',
                                data: ['รายการ'],
                            },
                        ]}
                        series={[
                            {
                                data: [data.total],
                                label: 'ทั้งหมด',
                                color: '#007bff', // ฟ้า
                            },
                            {
                                data: [data.notNa],
                                label: 'ดำเนินการแล้ว',
                                color: '#28a745', // เขียว
                            },
                            {
                                data: [data.na],
                                label: 'ยังไม่ดำเนินการ',
                                color: '#dc3545', // แดง
                            },
                        ]}
                    />
                )}
            </Card>
        </Container>
    );
}

export default SOpioidWChartPage;
