const express = require("express");
const connectDB = require("./config/db");
const courseRoutes = require("./routes/course.routes");

const app = express();


app.use(express.json());


connectDB();


app.use("/", courseRoutes);


const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});