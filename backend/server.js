const express = require("express");
const cors = require("cors");
const connectToDB = require("./config/db");
const ProductRoutes = require("./routes/ProductRouter");

require("dotenv").config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

connectToDB();

app.use("/api/products", ProductRoutes);

app.listen(PORT, () => {
    console.log(`App running on port ${PORT}`);
});