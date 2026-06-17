import { Request, Response, NextFunction } from "express";
import { DriverService } from "../services/driver.service";

export class DriverController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const driver = await DriverService.create(req.body);

      return res.status(201).json(driver);
    } catch (error) {
      next(error);
    }
  }

  static async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      const driver = await DriverService.findById(id);

      return res.status(200).json(driver);
    } catch (error) {
      next(error);
    }
  }

  static async findAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const drivers = await DriverService.findAll();

      return res.status(200).json(drivers);
    } catch (error) {
      next(error);
    }
  }
}
