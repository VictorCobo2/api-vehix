import { Request, Response, NextFunction } from "express";
import { TripService } from "../services/trip.service";

export class TripController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const trip = await TripService.create(req.body);

      return res.status(201).json(trip);
    } catch (error) {
      next(error);
    }
  }
}