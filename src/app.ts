import express, { Application, Request, Response } from "express";
import cors from "cors";
import prisma from "./config/prisma";
import driverRoutes from "./routes/driver.routes";
import tripRoutes from "./routes/trip.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    message: "Vehix API corriendo correctamente"
  });
});

app.use("/drivers", driverRoutes);
app.use("/trips", tripRoutes);

app.use(errorMiddleware);

export default app;