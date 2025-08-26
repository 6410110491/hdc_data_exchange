import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'

function Topbar() {
    return (
        <Navbar bg="primary" data-bs-theme="dark">
            <Container>
                <Navbar.Brand href="/">Navbar</Navbar.Brand>
                <Nav className="me-auto">
                    <Nav.Link href="/">Home</Nav.Link>
                    <Nav.Link href="/searchtable">Tables</Nav.Link>
                    <Nav.Link href="/searchchart">Chart</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    )
}

export default Topbar