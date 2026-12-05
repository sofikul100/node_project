const express = require('express');
const mongoose = require('mongoose');
const Note = require('../models/Note');
const Attendance = require('../models/Attendance');

const router = express.Router();

// Wraps async handlers so errors reach the error middleware
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Returns the note, or sends a 404 page and returns null
async function findNote(req, res) {
  const { id } = req.params;
  const note = mongoose.isValidObjectId(id) ? await Note.findById(id) : null;
  if (!note) res.status(404).render('404', { title: 'Note not found' });
  return note;
}

function validationMessages(err) {
  return Object.values(err.errors).map((e) => e.message);
}

// List
router.get('/', async (req, res) => {
    try {
        const records = await Attendance.find().sort({ date: 1 });

        res.render("index", {
            title: "Attendance Report",
            records
        });

    } catch (error) {
        console.error("Report Error:", error);
        res.status(500).send("Unable to load attendance report.");
    }
});

// New form
router.get('/new', (req, res) => {
  res.render('new', { title: 'New note', note: {}, errors: [] });
});

router.post(
    "/save",
    wrap(async (req, res) => {

        const {
            date,
            day_type,
            floor_in,
            floor_out,
            head_office_in,
            head_office_out,
            security,
            transport,
            fkl,
            dpqsl,
            unit2,
            remarks
        } = req.body;

        console.log("Attendance Data:", req.body);

        // Validate required fields
        if (!date || !day_type) {
            return res.status(400).send("Date and Day Type are required!");
        }

        // Validate date format
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            return res.status(400).send("Invalid date format!");
        }

        // Default attendance data
        const attendanceData = {
            date,
            day_type,

            floor_in: "",
            floor_out: "",
            head_office_in: "",
            head_office_out: "",

            security: "",
            transport: "",

            fkl: "",
            dpqsl: "",
            unit2: "",

            remarks: ""
        };

        // Working Day
        if (day_type === "working") {

            const allowedStatuses = [
                "pending",
                "done",
                "send_to_audit"
            ];

            const fields = [
                "floor_in",
                "floor_out",
                "head_office_in",
                "head_office_out",
                "security",
                "transport",
                "fkl",
                "dpqsl",
                "unit2"
            ];

            // Validate attendance statuses
            for (const field of fields) {

                if (!allowedStatuses.includes(req.body[field])) {
                    return res.status(400).send(
                        `Invalid attendance status: ${field}`
                    );
                }

                attendanceData[field] = req.body[field];
            }

            attendanceData.remarks = remarks || "";
        }

        // Weekly or General Holiday
        else if (
            day_type === "weekly_holiday" ||
            day_type === "general_holiday"
        ) {

            // All attendance fields and remarks remain empty

        }

        // Invalid Day Type
        else {
            return res.status(400).send("Invalid Day Type!");
        }

        // Save or update by date
        await Attendance.findOneAndUpdate(
            { date: date },
            { $set: attendanceData },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        console.log("Attendance Saved Successfully!");

        // Redirect
        res.redirect("/notes/new");

    })
);






module.exports = router;




//https://node-project-qpv4.onrender.com/notes