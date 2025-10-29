import React from "react";
import { Navbar, Nav, Container, Button, Badge } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const NavbarComponent = () => {
  const { logout, user } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const isPublicRoute = () => {
    return location.pathname === "/login" || location.pathname === "/register";
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow">
      <Container>
        <Navbar.Brand className="fw-bold">CRUD App</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          {!isPublicRoute() && (
            <Nav className="me-auto">
              <Nav.Link
                as={Link}
                to="/dashboard"
                className={`fw-semibold ${
                  isActive("/dashboard") ? "active" : ""
                }`}
              >
                <i className="bi bi-house-door me-1"></i>
                Dashboard
              </Nav.Link>
            </Nav>
          )}
          <Nav className="ms-auto">
            {user ? (
              <>
                <Navbar.Text className="me-3">
                  <Badge bg="light" text="dark">
                    <i className="bi bi-person-circle me-1"></i>
                    {user?.email || "User"}
                  </Badge>
                </Navbar.Text>
                <Button
                  variant="outline-light"
                  onClick={handleLogout}
                  size="sm"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className="fw-semibold">
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/register" className="fw-semibold">
                  Register
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
