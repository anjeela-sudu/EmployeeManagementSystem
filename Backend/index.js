const adminRoutes = require("./routes/adminRoutes");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const employeeRoutes = require("./routes/empolyeeRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");


const app = express();


app.use(cors());
app.use(express.json());
app.use("/api/admin", adminRoutes);



// MongoDB Connection

mongoose.connect("mongodb://127.0.0.1:27017/EmployeeDB")

.then(()=>{

    console.log("MongoDB Connected");

})

.catch((err)=>{

    console.log(err);

});




// Routes

// Routes

app.use("/api/employees", employeeRoutes);

app.use("/api/users", userRoutes);

app.use("/api/auth", authRoutes);


// Test Route

app.get("/", (req,res)=>{

    res.send("Server Running");

});




// Server Start

app.listen(5000,()=>{

    console.log("Server running on port 5000");

});