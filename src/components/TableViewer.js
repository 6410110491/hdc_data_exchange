import { TableCell, TableContainer, TableHead, TablePagination, TableRow, Paper, TableBody } from '@mui/material';
import React, { useState } from 'react';
import { Table } from 'react-bootstrap';

function TableViewer({ data, columns }) {
    const [page, setPage] = useState(0); // หน้าเริ่มต้น
    const [rowsPerPage, setRowsPerPage] = useState(5); // จำนวนแถวต่อหน้า

    // handle เปลี่ยนหน้า
    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    // handle เปลี่ยนจำนวนต่อหน้า
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    return (
        <div style={{ overflowX: 'auto' }}>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            {columns.map((col, index) => (
                                <TableCell key={index}>{col}</TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) // paginate
                            .map((row, rowIndex) => (
                                <TableRow
                                    key={rowIndex}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                >
                                    {columns.map((col, colIndex) => (
                                        <TableCell key={colIndex}>
                                            {row[col]}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                component="div"
                count={data.length}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                rowsPerPageOptions={[5, 10, 20]}
            />
        </div>
    );
}

export default TableViewer;
