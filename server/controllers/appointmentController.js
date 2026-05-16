const Appointments = require("../models/appointmentModel");
const mongoose = require("mongoose");

// GET all appointments
const getAllAppointments = async (req, res) => {
  try {
    const user_id = req.user._id;

    const appointments = await Appointments.find({ user_id })
      .sort({ timeAndDate: 1 })
      .lean();

    res.status(200).json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single appointment
const getSingleAppointment = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Invalid appointment ID" });
  }

  const appointment = await Appointments.findById(id);

  if (!appointment) {
    return res.status(404).json({ error: "Appointment not found" });
  }

  res.status(200).json(appointment);
};

// CREATE appointment
const createAppointment = async (req, res) => {
  try {
    const { doctorName, phoneNumber, address, timeAndDate, notes } = req.body;

    const user_id = req.user._id;

    const appointment = await Appointments.create({
      doctorName,
      phoneNumber,
      address,
      timeAndDate,
      notes,
      user_id,
    });

    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE appointment
const deleteAppointment = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Invalid appointment ID" });
  }

  const appointment = await Appointments.findByIdAndDelete(id);

  if (!appointment) {
    return res.status(404).json({ error: "Appointment not found" });
  }

  res.status(200).json({ message: "Appointment deleted" });
};

// UPDATE appointment
const updateAppointment = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Invalid appointment ID" });
  }

  const appointment = await Appointments.findByIdAndUpdate(
    id,
    { ...req.body },
    { new: true }
  );

  if (!appointment) {
    return res.status(404).json({ error: "Appointment not found" });
  }

  res.status(200).json(appointment);
};

module.exports = {
  getAllAppointments,
  getSingleAppointment,
  createAppointment,
  deleteAppointment,
  updateAppointment,
};