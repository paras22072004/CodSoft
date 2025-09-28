const express = require("express");
const cors = require("cors");
const connectDB = require("../backend/src/db/db");

const projectRoutes = require("./src/routes/projectRoutes");
const taskRoutes = require("./src/routes/taskRoutes");

const app = express();
app.use(cors());
app.use(express.json());
    

connectDB();

app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
