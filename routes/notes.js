const express = require('express');
const mongoose = require('mongoose');
const Note = require('../models/Note');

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
router.get(
  '/',
  wrap(async (req, res) => {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.render('index', { title: 'Notes', notes });
  })
);

// New form
router.get('/new', (req, res) => {
  res.render('new', { title: 'New note', note: {}, errors: [] });
});

// Create
router.post(
  '/',
  wrap(async (req, res) => {
    const { title, body } = req.body;
    try {
      await Note.create({ title, body });
      res.redirect('/notes');
    } catch (err) {
      if (err.name !== 'ValidationError') throw err;
      res.status(400).render('new', {
        title: 'New note',
        note: { title, body },
        errors: validationMessages(err),
      });
    }
  })
);

// Show
router.get(
  '/:id',
  wrap(async (req, res) => {
    const note = await findNote(req, res);
    if (note) res.render('show', { title: note.title, note });
  })
);

// Edit form
router.get(
  '/:id/edit',
  wrap(async (req, res) => {
    const note = await findNote(req, res);
    if (note) res.render('edit', { title: 'Edit note', note, errors: [] });
  })
);

// Update
router.put(
  '/:id',
  wrap(async (req, res) => {
    const note = await findNote(req, res);
    if (!note) return;
    note.title = req.body.title;
    note.body = req.body.body;
    try {
      await note.save();
      res.redirect(`/notes/${note.id}`);
    } catch (err) {
      if (err.name !== 'ValidationError') throw err;
      res.status(400).render('edit', {
        title: 'Edit note',
        note,
        errors: validationMessages(err),
      });
    }
  })
);

// Delete
router.delete(
  '/:id',
  wrap(async (req, res) => {
    if (mongoose.isValidObjectId(req.params.id)) {
      await Note.findByIdAndDelete(req.params.id);
    }
    res.redirect('/notes');
  })
);

module.exports = router;




//https://node-project-qpv4.onrender.com/notes