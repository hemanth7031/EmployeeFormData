// application out put GATEWAY

const express = require("express");
const dotEnv = require("dotenv");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const employeeRoutes = require("./routes/employeeRoutes");
const cors = require("cors")

const app = express();
app.use(cors())


const PORT = process.env.PORT || 5000;

const MONGO_URL =
  "mongodb+srv://hemanth:abcd1234@cluster0.zudbzaz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/UserData";

dotEnv.config();
app.use(bodyParser.json());
// app.use(express.json());
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log(`${error}`);
  });

// app.use('/employees',employeeRoutes)
app.use("/employees", employeeRoutes);

app.listen(PORT, () => {
  console.log(`Server start running at ${PORT}`);
});
