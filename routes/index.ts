// src/routes/index.js
import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  console.log("running on port");
  res.send("Node.js server is running!");
});

export default router;
