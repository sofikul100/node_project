const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [120, 'Title must be 120 characters or fewer'],
    },
    body: {
      type: String,
      trim: true,
      default: '',
      maxlength: [5000, 'Body must be 5000 characters or fewer'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', noteSchema);
