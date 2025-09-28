const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
  title: { type: String, required: true },
  status: { type: String, enum: ["Pending", "In-Progress", "Done"], default: "Pending" },
  deadline: { type: Date },
});

module.exports = mongoose.model("Task", TaskSchema);
