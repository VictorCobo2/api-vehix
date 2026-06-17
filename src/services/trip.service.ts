import prisma from "../config/prisma";
import { createTripSchema } from "../schemas/trip.schema";
import { AppError } from "../utils/appError";

interface CreateTripInput {
  driverId: number;
  origin: string;
  destination: string;
  freightValue: number;
  completedOnTime: boolean;
}

export class TripService {
  static async create(data: CreateTripInput) {
    const parsedData = createTripSchema.parse(data);

    const driver = await prisma.driver.findUnique({
      where: {
        id: parsedData.driverId
      }
    });

    if (!driver) {
      throw new AppError("Conductor no encontrado", 404);
    }

    const trip = await prisma.trip.create({
      data: {
        origin: parsedData.origin,
        destination: parsedData.destination,
        freightValue: parsedData.freightValue,
        completedOnTime: parsedData.completedOnTime,
        driverId: parsedData.driverId
      }
    });

    return trip;
  }
}