const express = require("express");

const {
  getAllAppointments,
  getSingleAppointment,
  createAppointment,
  deleteAppointment,
  updateAppointment,
} = require("../controllers/appointmentController");

const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

router.use(requireAuth);

// GET all appointments
router.get("/", getAllAppointments);

// GET single appointment
router.get("/:id", getSingleAppointment);

// CREATE appointment
router.post("/", createAppointment);

// DELETE appointment
router.delete("/:id", deleteAppointment);

// UPDATE appointment
router.patch("/:id", updateAppointment);

module.exports = router;