import { Router } from "express";
import { getDashboardOverviewController } from "../controllers/dashboard.controller";
import { authenticateUser } from "../middleware/auth.middleware";

const router = Router();

router.get("/overview", authenticateUser, getDashboardOverviewController);

export default router;
