const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    doctorName: {
      type: String,
      required: true,
    },

    phoneNumber: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    notes: {
      type: String,
    },

    timeAndDate: {
      type: Date,
      required: true,
    },

    user_id: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointments", appointmentSchema);