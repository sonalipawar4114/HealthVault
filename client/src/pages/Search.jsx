import React, { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import "../components/searchsidebar.css";
import axios from "axios";

import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import "./search.css";
import Card from "react-bootstrap/Card";
import { IoIosNavigate } from "react-icons/io";
import { useAuthContext } from "../hooks/useAuthContext";
import Navbar from "../components/Navbar";
import { AiFillUpCircle } from "react-icons/ai";
import Sidenav from "../components/Sidenav";
import Footer from "../components/Footer";

const Search = () => {
  const [filters, setFilters] = useState("");
  const [results, setResults] = useState(null);

  const [distanceValue, setDistanceValue] = useState(500);

  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);

  const { user } = useAuthContext();

  /* =========================================
     GET USER LOCATION
  ========================================= */

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);
        },
        (error) => {
          console.log(error);
        }
      );
    }
  }, []);

  /* =========================================
     SEARCH DOCTORS
  ========================================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!latitude || !longitude) {
      alert("Location not fetched yet");
      return;
    }

    try {
      const payload = {
        latitude: Number(latitude),
        longitude: Number(longitude),

        // increase distance
        distance: Number(distanceValue),

        speciality: filters,
      };

      const response = await axios.post(
        "https://medpal-backend.onrender.com/api/doctors/nearby",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      console.log(response.data);

      setResults(response.data || []);
    } catch (error) {
      console.log(error);
      setResults([]);
    }
  };

  return (
    <>
      <Navbar buttons="true" LogButton="true" />

      <div className="page-container">
        <Sidenav />

        <div className="sidebar-content">

          {/* =========================================
             HEADING
          ========================================= */}

          <h2 className="search-header-title">
            Search Doctors Nearby
          </h2>

          {/* =========================================
             SEARCH BAR
          ========================================= */}

          <div className="search-bar-container">

            <Form
              onSubmit={handleSubmit}
              className="custom-search-form"
            >

              {/* DISTANCE */}

              <div className="search-input-group">
                <label>
                  Distance : {distanceValue} KM
                </label>

                <Form.Control
                  type="range"
                  min={1}
                  max={5000}
                  value={distanceValue}
                  onChange={(e) =>
                    setDistanceValue(e.target.value)
                  }
                />
              </div>

              {/* CATEGORY */}

              <div className="search-input-group">
                <label>Category</label>

                <DropdownButton
                  title={filters ? filters : "All"}
                  onSelect={(e) => setFilters(e)}
                >
                  <Dropdown.Item eventKey="">
                    All
                  </Dropdown.Item>

                  <Dropdown.Item eventKey="Cardiologist">
                    Cardiologist
                  </Dropdown.Item>

                  <Dropdown.Item eventKey="Rheumatologist">
                    Rheumatologist
                  </Dropdown.Item>

                  <Dropdown.Item eventKey="Pediatrician">
                    Pediatrician
                  </Dropdown.Item>

                  <Dropdown.Item eventKey="General Physician">
                    General Physician
                  </Dropdown.Item>
                </DropdownButton>
              </div>

              {/* BUTTON */}

              <Button
                type="submit"
                className="search-submit-btn"
              >
                Search
              </Button>
            </Form>
          </div>

          {/* =========================================
             RESULTS
          ========================================= */}

          <div className="results-wrapper mx-auto">

            {results ? (

              results.length > 0 ? (

                results.map((elem, id) => {
                  return (
                    <Card
                      className="doctor-info-card"
                      key={id}
                    >
                      <Card.Body className="d-flex align-items-center justify-content-between flex-wrap">

                        {/* LEFT */}

                        <div className="d-flex align-items-center">

                          <img
                            src="https://t4.ftcdn.net/jpg/00/64/67/63/360_F_64676383_LdbmhiNM6Ypzb3FM4PPuFP9rHe7ri8Ju.jpg"
                            alt="doctor"
                            id="doctor-image"
                            width={100}
                            height={100}
                          />

                          <div className="doctor-text-details mx-4">

                            <h4 className="doc-name">
                              {elem.doctorName}
                            </h4>

                            <p className="doc-clinic">
                              {elem.clinicOrHospitalName}
                            </p>

                            <p className="doc-location">
                              {elem.city},{" "}
                              {elem.district},{" "}
                              {elem.state}
                            </p>

                            <div className="doc-footer-info">

                              <span className="spec-tag">
                                {elem.speciality}
                              </span>

                              <span className="fees-text">
                                ₹ {elem.fees}
                              </span>
                            </div>

                            <p
                              style={{
                                marginTop: "10px",
                                fontWeight: "600",
                              }}
                            >
                              📞 {elem.phoneNumber}
                            </p>
                          </div>
                        </div>

                        {/* RIGHT */}

                        <Button
                          variant="success"
                          className="navigate-icon-btn"
                        >
                          <IoIosNavigate
                            style={{
                              fontSize: "1.2rem",
                            }}
                          />
                        </Button>
                      </Card.Body>
                    </Card>
                  );
                })

              ) : (

                <p className="no-data-msg">
                  No Doctors Found!
                </p>

              )

            ) : (

              <p className="no-data-msg">
                Set search parameters to search{" "}
                <AiFillUpCircle />
              </p>

            )}
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default Search;