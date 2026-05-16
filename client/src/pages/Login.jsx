import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { useLogin } from "../hooks/useLogin";
import Navbar from "../components/Navbar";

const Login = () => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const { login, error, isLoading } = useLogin();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = await login(email, pass);

    if (success) {
      navigate("/dashboard");
    }
  };

  return (
    <>
      <Navbar />

      <div className="outer-container">
        <Container className="login-container">
          <Row>
            {/* Left Image Section */}
            <Col md="6" className="login-img">
              <img
                src="https://ik.imagekit.io/medpal/6333040.webp?updatedAt=1683912866695"
                alt="Login"
                className="img-fluid"
              />
            </Col>

            {/* Right Login Form */}
            <Col md="6" className="login">
              <Form onSubmit={handleSubmit} className="w-100">
                
                <Form.Group>
                  <h3 className="mt-4 text-center">Welcome Back!</h3>
                  <h5 className="mb-4 text-center">
                    Login to your Account
                  </h5>
                </Form.Group>

                {/* Email */}
                <Form.Group
                  className="mb-3"
                  controlId="formBasicEmail"
                >
                  <Form.Label>Email address</Form.Label>

                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                {/* Password */}
                <Form.Group
                  className="mb-3"
                  controlId="formBasicPassword"
                >
                  <Form.Label>Password</Form.Label>

                  <Form.Control
                    type="password"
                    placeholder="Enter Password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                    required
                  />
                </Form.Group>

                {/* Error Message */}
                {error && (
                  <div
                    style={{
                      color: "red",
                      marginBottom: "10px",
                      textAlign: "center",
                    }}
                  >
                    {error}
                  </div>
                )}

                {/* Login Button */}
                <Form.Group className="text-center mt-4 mb-3">
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={isLoading}
                    className="px-4"
                  >
                    {isLoading ? "Logging in..." : "Login"}
                  </Button>
                </Form.Group>

                {/* Register Link */}
                <Form.Group className="mb-3 text-center">
                  <Form.Text className="text-muted">
                    Don't have an account?
                  </Form.Text>

                  <br />

                  <Link
                    to="/register"
                    style={{
                      textDecoration: "none",
                      color: "blue",
                      fontSize: "14px",
                      fontWeight: "500",
                    }}
                  >
                    Register Here
                  </Link>
                </Form.Group>

              </Form>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Login;