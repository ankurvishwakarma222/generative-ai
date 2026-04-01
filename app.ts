import express from "express";
import routes from "./routes";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/", routes);

// Basic health check
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(process.env.PORT, () => {
  console.log(`Application is running on port ${process.env.PORT}`);
});

export default app;
