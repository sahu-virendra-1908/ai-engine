import { Router } from "express";
import { analyzePR } from "../controllers/analyze.controller";

const router = Router();

router.post("/", analyzePR);

export default router;
