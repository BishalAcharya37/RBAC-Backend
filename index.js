const express = require ("express");
const dotenv = require("dotenv").config();
const dbConnect= require("./src/config/dbConnection");
const authRoutes = require("./src/routes/authRoutes");
const userRoutes= require("./src/routes/userRoutes");


dbConnect();
const app = express();
//midelleare 
app.use(express.json());

//routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);


// start the server 
const PORT = process.env.PORT || 7002;
app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`);
});