import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Toast from "react-bootstrap/Toast";
import Calendar from "../components/Calendar";
import Navbar from "../components/Navbar";
import { FaClinicMedical } from "react-icons/fa";
import "./appointments.css";
import { useAuthContext } from "../hooks/useAuthContext";
import Sidenav from "../components/Sidenav";
import Footer from "../components/Footer";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const Appointments = () => {
  const [doctorName, setDoctorName] = useState(null);
  const [doctorNumber, setDoctorNumber] = useState(null);
  const [doctorAddress, setDoctorAddress] = useState(null);
  const [notes, setNotes] = useState(null);
  const [appointmentDateAndTime, setAppointmentDateAndTime] = useState(null);
  const [fetchedData, setFetchedData] = useState(null);
  const [show, setShow] = useState(false);
  const [month, setMonth] = useState("");
  const [error, setError] = useState(false);
  const { user } = useAuthContext();

  const getMonthName = (date) => {
    if (!date) return "";
    return MONTH_NAMES[date.getMonth()] || "";
  };

  const handleFetch = useCallback(async () => {
    try {
      const config = {
        method: "get",
        url: "https://medpal-backend.onrender.com/api/appointments",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.token}`,
        },
      };
      const response = await axios(config);
      setFetchedData(response.data);
    } catch (err) {
      console.error(err);
    }
  }, [user?.token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const monthName = getMonthName(appointmentDateAndTime);
    setMonth(monthName);

    const data = JSON.stringify({
      doctorName,
      phoneNumber: doctorNumber,
      address: doctorAddress,
      timeAndDate: appointmentDateAndTime,
      notes,
    });

    const config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "http://localhost:4000/api/appointments",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user?.token}`,
      },
      data,
    };

    try {
      await axios.request(config);
      handleFetch();
      if (doctorName) {
        setShow(true);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error(err);
      setError(true);
    }
  };

  useEffect(() => {
    handleFetch();
  }, [handleFetch]);

  const formatTime = (date) => {
    if (!date) return "";
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  return (
    <>
      <div
        id="toasts"
        style={{
          position: "relative",
          zIndex: 30,
        }}
      >
        <Toast
          onClose={() => setShow(false)}
          bg="success"
          show={show}
          delay={3000}
          autohide
          style={{
            position: "fixed",
            top: "10%",
            right: "3%",
          }}
        >
          <Toast.Header className="text-success">
            <img
              src="holder.js/20x20?text=%20"
              className="rounded me-2"
              alt=""
            />
            <strong className="me-auto">Appointment Added!</strong>
            <small className="text-secondary">
              Doctor {doctorName ? doctorName.charAt(0).toUpperCase() + doctorName.slice(1) : ""}
            </small>
          </Toast.Header>
          <Toast.Body className="text-white">
            <b>{appointmentDateAndTime?.getDate()}th of {month}</b> at{" "}
            <b>{formatTime(appointmentDateAndTime)}</b>
          </Toast.Body>
        </Toast>

        <Toast
          onClose={() => setError(false)}
          bg="danger"
          show={error}
          delay={2000}
          autohide
          style={{
            position: "fixed",
            top: "10%",
            right: "3%",
          }}
        >
          <Toast.Header>
            <img
              src="holder.js/20x20?text=%20"
              className="rounded me-2"
              alt=""
            />
            <strong className="me-auto text-danger">
              Appointment is already scheduled!
            </strong>
          </Toast.Header>
          <Toast.Body className="text-white">
            You can update the existing appointment if you want to
          </Toast.Body>
        </Toast>
      </div>

      <Navbar buttons="true" LogButton="true" />

      <div className="page-container">
        <Sidenav />

        <div
          className="w-100"
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ marginBottom: "auto" }}>
            <h3 className="charts-heading">
              My Appointments <FaClinicMedical style={{ fontSize: "30px" }} />
            </h3>

            <div id="appointments-container">
              <Calendar
                id="calendar-component"
                appointments={fetchedData || null}
                setDoctorName={setDoctorName}
                setDoctorNumber={setDoctorNumber}
                setDoctorAddress={setDoctorAddress}
                setNotes={setNotes}
                setAppointmentDateAndTime={setAppointmentDateAndTime}
                handleSubmit={handleSubmit}
                handleFetch={handleFetch}
                showList={true}
              />
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Appointments;