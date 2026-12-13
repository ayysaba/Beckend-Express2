const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: false,
      trim: true
    },
    status: {
      type: String,
      enum: ['planned', 'in_progress', 'completed'],
      default: 'in_progress'
    },
    link: {
      type: String,
      required: false,
      trim: true
    }
  },
  {
    timestamps: true,
    collection: 'Projects'
  }
);

const Project = mongoose.model('Project', projectSchema, 'Projects');

module.exports = Project;
