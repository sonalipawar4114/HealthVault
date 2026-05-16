// Dashboard.jsx

import Sidenav from "../components/Sidenav";
import "./dashboard.css";
import TabList from "../components/TabList";
import TabStock from "../components/TabStock";
import Prescription from "../components/Prescription";
import Calendar from "../components/Calendar";
import Streaks from "../components/Streaks";
import Tips from "../components/Tips";
import { useState, useEffect } from "react";
import AllCharts from "../components/Charts";
import Navbar from "../components/Navbar";
import { useAuthContext } from "../hooks/useAuthContext";
import { Toast } from "react-bootstrap";
import LoadingCircle from "../components/SkeletonLoaders/LoadingCircle";

const Dashboard = () => {
  const { user } = useAuthContext();

  const [userDetails, setUserDetails] = useState(null);
  const [appointments, setAppointments] = useState(null);

  const [readingType] = useState("Blood Sugar");

  const [fetchedChartData, setFetchedChartData] = useState(null);
  const [fetchedMedicinesData, setFetchedMedicinesData] = useState(null);
  const [fetchedReportsData, setFetchedReportsData] = useState(null);

  const [tabletName, setTabletName] = useState(null);

  const [showTaken, setShowTaken] = useState(false);

  const [showAlreadyAddedToast, setShowAlreadyAddedToast] =
    useState(false);

  const [showStreakAddedToast, setShowStreakAddedToast] =
    useState(false);

	const [, setDoctorName] = useState("");
	const [, setDoctorNumber] = useState("");
	const [, setDoctorAddress] = useState("");
	const [, setNotes] = useState("");
	const [, setAppointmentDateAndTime] = useState("");

  useEffect(() => {
    handleFetch();
    // eslint-disable-next-line
  }, []);

  const handleFetch = async () => {
    const axios = require("axios");

    let data = JSON.stringify({
      testName: readingType,
    });

    let configCharts = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://medpal-backend.onrender.com/api/labcounts/type",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      data: data,
    };

    let configMedicines = {
      method: "get",
      maxBodyLength: Infinity,
      url: "https://medpal-backend.onrender.com/api/medicines",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
    };

    let configReports = {
      method: "get",
      maxBodyLength: Infinity,
      url: "https://medpal-backend.onrender.com/api/reportsStore",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
    };

    let configUser = {
      method: "get",
      maxBodyLength: Infinity,
      url: `https://medpal-backend.onrender.com/api/user/${user.user_id}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
    };

    let configAppointments = {
      method: "get",
      maxBodyLength: Infinity,
      url: `https://medpal-backend.onrender.com/api/appointments/`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
    };

    axios
      .request(configCharts)
      .then((response) => {
        setFetchedChartData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .request(configUser)
      .then((res) => setUserDetails(res.data))
      .catch((err) => console.log(err));

    axios
      .request(configMedicines)
      .then((res) => setFetchedMedicinesData(res.data))
      .catch((err) => console.log(err));

    axios
      .request(configReports)
      .then((res) => setFetchedReportsData(res.data))
      .catch((err) => console.log(err));

    axios
      .request(configAppointments)
      .then((res) => setAppointments(res.data))
      .catch((err) => console.log(err));
  };

  const handleAddLogs = async (medName) => {
    const axios = require("axios");

    let content = `Medicine ${medName} taken at ${new Date()}`;

    axios
      .post(
        "https://medpal-backend.onrender.com/api/logs",
        {
          content: content,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`,
          },
        }
      )
      .then((response) => {
        console.log(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <>
      <Navbar buttons="true" LogButton="false" />

      <div id="content">
        <Sidenav />

        {/* TOAST 1 */}

        <Toast
          onClose={() => {
            setShowTaken(false);
          }}
          bg="success"
          show={showTaken}
          delay={2000}
          autohide
          className="custom-toast success-toast"
        >
          <Toast.Header>
            <strong className="me-auto text-success">
              Tablet Taken!
            </strong>
          </Toast.Header>

          <Toast.Body className="text-white">
            {tabletName}
          </Toast.Body>
        </Toast>

        {/* TOAST 2 */}

        <Toast
          onClose={() => {
            setShowStreakAddedToast(false);
          }}
          bg="success"
          show={showStreakAddedToast}
          delay={2000}
          autohide
          className="custom-toast success-toast"
        >
          <Toast.Header>
            <strong className="me-auto text-success">
              Streak Updated!
            </strong>
          </Toast.Header>

          <Toast.Body className="text-white">
            Streak has been incremented
          </Toast.Body>
        </Toast>

        {/* TOAST 3 */}

        <Toast
          onClose={() => {
            setShowAlreadyAddedToast(false);
          }}
          bg="danger"
          show={showAlreadyAddedToast}
          delay={2000}
          autohide
          className="custom-toast danger-toast"
        >
          <Toast.Header>
            <strong className="me-auto text-danger">
              Streak already incremented!
            </strong>
          </Toast.Header>

          <Toast.Body className="text-white">
            Streak has already been incremented for today
          </Toast.Body>
        </Toast>

        {/* USER DETAILS */}

        <div id="user-details">
          {!userDetails ? (
            <div className="loading-container">
              <LoadingCircle />
            </div>
          ) : (
            <>
              <div id="profile">
                <img
                  id="profile-pic"
                  alt="profile"
                  src="https://ik.imagekit.io/0qlf5pqwx/am-a-19-year-old-multimedia-artist-student-from-manila_-_21.png?updatedAt=1681593465157"
                />

                <div id="uname">
                  <h2 id="name">{userDetails?.name}</h2>

                  <p id="email">{userDetails?.email}</p>
                </div>
              </div>

              <div id="info">
                <div id="details">
                  <div className="arrow-down"></div>

                  <p>Age : {userDetails?.age}</p>

                  <p>
                    Gender :{" "}
                    {userDetails?.gender[0]?.toUpperCase() +
                      userDetails?.gender.slice(1, 10)}
                  </p>

                  <p>Height : {userDetails?.height} cm</p>

                  <p>Weight : {userDetails?.weight} kg</p>
                </div>
              </div>

              <div id="tips-container">
                <Tips />
              </div>

              <div id="badge-container">
                <img
                  id="badge"
                  src="https://ik.imagekit.io/medpal/badge.png?updatedAt=1683912182980"
                  alt="Gold member badge"
                />

                <p>Gold Member</p>
              </div>
            </>
          )}
        </div>

        {/* DASHBOARD COMPONENTS */}

        <div
          id="dash-components"
          className="dashboard-grid-container"
        >
          <div id="c1" className="component">
            <TabList
              fetchedMedicineData={
                fetchedMedicinesData
                  ? fetchedMedicinesData
                  : null
              }
              handleFetch={handleFetch}
              showTaken={showTaken}
              setShowTaken={setShowTaken}
              setTabletName={setTabletName}
              handleAddLogs={handleAddLogs}
            />
          </div>

          <div id="c2" className="component">
            <TabStock
              fetchedMedicineData={
                fetchedMedicinesData
                  ? fetchedMedicinesData
                  : null
              }
              handleFetch={handleFetch}
              showTaken={showTaken}
              setShowTaken={setShowTaken}
              setTabletName={setTabletName}
              handleAddLogs={handleAddLogs}
            />
          </div>

          <div id="c3" className="component">
            <Prescription
              fetchedReportsData={
                fetchedReportsData
                  ? fetchedReportsData
                  : null
              }
            />
          </div>

          <div id="c4" className="component">
            {!fetchedChartData ? (
              <div className="dash-component">
                <legend align="center">Charts</legend>

                <LoadingCircle />
              </div>
            ) : (
              <AllCharts
                chartData={
                  fetchedChartData
                    ? fetchedChartData
                    : {}
                }
                chartType={readingType}
                width={450}
                height={230}
              />
            )}
          </div>

          <div id="c5" className="component calendar-container">
            {!appointments ? (
              <div className="dash-component">
                <legend align="center">
                  Appointments
                </legend>

                <LoadingCircle />
              </div>
            ) : (
              <>
                <legend align="center">
                  Appointments
                </legend>

                <Calendar
                  appointments={appointments}
                  setDoctorName={setDoctorName}
                  setDoctorNumber={setDoctorNumber}
                  setDoctorAddress={setDoctorAddress}
                  setNotes={setNotes}
                  setAppointmentDateAndTime={
                    setAppointmentDateAndTime
                  }
                />
              </>
            )}
          </div>

          <div id="c6" className="component">
            <Streaks
              setShowAlreadyAddedToast={
                setShowAlreadyAddedToast
              }
              setShowStreakAddedToast={
                setShowStreakAddedToast
              }
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;