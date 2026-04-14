import express, { type Request, type Response } from "express";
import routes from "./routes";
import cors from "cors";
import dotenv from "dotenv";
import { MastraServer } from "@mastra/express";
import { mastra } from "./src/mastra";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: "http://localhost:4000", // your Studio's exact origin
    credentials: true, // required when credentials: 'include' is used
  }),
);

// Middleware
app.use(express.json());

const server = new MastraServer({ app, mastra });
await server.init();

// const agent = mastra.getAgentById("weather-agent");
// const response = await agent.generate(
//   "What is the current weather in New York City?",
// );
// console.log(response.text);

// Routes
app.use("/", routes);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Route not found" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
