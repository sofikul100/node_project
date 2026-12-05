
const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({

    date: {
        type: String,
        required: true,
        unique: true
    },

    day_type: {
        type: String,
        enum: ["working", "weekly_holiday", "general_holiday"],
        required: true
    },

    floor_in: {
        type: String,
        enum: ["", "pending", "done", "send_to_audit"],
        default: ""
    },

    floor_out: {
        type: String,
        enum: ["", "pending", "done", "send_to_audit"],
        default: ""
    },

    head_office_in: {
        type: String,
        enum: ["", "pending", "done", "send_to_audit"],
        default: ""
    },

    head_office_out: {
        type: String,
        enum: ["", "pending", "done", "send_to_audit"],
        default: ""
    },

    security: {
        type: String,
        enum: ["", "pending", "done", "send_to_audit"],
        default: ""
    },

    transport: {
        type: String,
        enum: ["", "pending", "done", "send_to_audit"],
        default: ""
    },

    fkl: {
        type: String,
        enum: ["", "pending", "done", "send_to_audit"],
        default: ""
    },

    dpqsl: {
        type: String,
        enum: ["", "pending", "done", "send_to_audit"],
        default: ""
    },

    unit2: {
        type: String,
        enum: ["", "pending", "done", "send_to_audit"],
        default: ""
    },

    remarks: {
        type: String,
        default: ""
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Attendance", attendanceSchema);
