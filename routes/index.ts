// src/routes/index.js
import { Request, Response, Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  console.log("running on port");
  res.send("Node.js server is running!");
});

// Basic health check
router.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "OK" });
});

export default router;
