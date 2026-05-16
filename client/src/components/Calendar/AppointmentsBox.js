import React from "react";
import { ListGroup } from "react-bootstrap";
import "./appointments.css";

const AppointmentsBox = ({
  appointmentsList,
}) => {

  if (!appointmentsList?.length) {
    return (
      <div id="appointments-list">
        <h4 id="no-appointments">
          No Appointments Found
        </h4>
      </div>
    );
  }

  return (
    <div id="appointments-list">

      <h3 className="appointments-title">
        Appointment Details
      </h3>

      <div id="appointments-list-box">

        <ListGroup>

          {appointmentsList.map((appointment) => {

            const appointmentDate = new Date(
              appointment.timeAndDate
            );

            return (
              <ListGroup.Item
                key={appointment._id}
                className="appointment-card"
              >

                <h5>
                  Dr. {appointment.doctorName}
                </h5>

                <p>
                  📞 {appointment.phoneNumber}
                </p>

                <p>
                  📅 {appointmentDate.toDateString()}
                </p>

                <p>
                  📍 {appointment.address}
                </p>

                <p>
                  📝 {appointment.notes}
                </p>

              </ListGroup.Item>
            );
          })}

        </ListGroup>

      </div>
    </div>
  );
};

export default AppointmentsBox;