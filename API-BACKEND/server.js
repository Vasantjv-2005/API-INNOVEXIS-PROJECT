const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/keys", require("./routes/apiKeyRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/billing", require("./routes/billingRoutes"));
app.use("/api/gateway", require("./routes/gatewayRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/analytics", require("./routes/analyticsRoutes"));

app.get("/", (req, res) => {
  res.send("🚀 MeterFlow Running");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});