import { Router } from "express";
import { AIController } from "./controller";

const router = Router();

const controller = new AIController();

router.post("/analyze", controller.analyze);

export default router;