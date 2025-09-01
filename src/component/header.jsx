import React from 'react';
import {  Nav, Navbar, NavbarBrand, NavbarToggle, NavbarCollapse, NavLink } from 'react-bootstrap';
import "bootstrap/dist/css/bootstrap.min.css";

function Header() {
  return (
      
    <Navbar expand="lg" className="bg-light">
        <NavbarBrand href="/">React-Bootstrap</NavbarBrand>
        <NavbarToggle aria-controls="basic-navbar-nav " />
        <NavbarCollapse id="basic-navbar-nav">
          <Nav className="ms-5">
            <NavLink href="/" >Home</NavLink>
            <NavLink href="#link" className='ms-2'>Link</NavLink>
          
          </Nav>
        </NavbarCollapse>
    </Navbar>
      
  );
}

export default Header;
