import { Router } from "express";
import { DriverController } from "../controllers/driver.controller";

const router = Router();

router.post("/", DriverController.create);
router.get("/", DriverController.findAll);
router.get("/:id", DriverController.findById);

export default router;