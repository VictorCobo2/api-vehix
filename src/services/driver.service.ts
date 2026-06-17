import prisma from "../config/prisma";
import { AppError } from "../utils/appError";
import { createDriverSchema } from "../schemas/driver.schema";
import { ScoreService } from "./score.service";

interface CreateDriverInput {
  name: string;
  documentNumber: string;
  city: string;
}

export class DriverService {
  static async create(data: CreateDriverInput) {
    const parsedData = createDriverSchema.parse(data);

    const existingDriver = await prisma.driver.findUnique({
      where: {
        documentNumber: parsedData.documentNumber
      }
    });

    if (existingDriver) {
      throw new AppError("Un conductor con este número de documento ya existe", 409);
    }

    const driver = await prisma.driver.create({
      data: parsedData
    });

    return driver;
  }

  static async findById(id: number) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("ID invalido", 400);
    }

    const driver = await prisma.driver.findUnique({
      where: { id },
      include: {
        trips: true
      }
    });

    if (!driver) {
      throw new AppError("Conductor no encontrado", 404);
    }

    const score = ScoreService.calculate(driver.trips);

    return {
      ...driver,
      score
    };
  }

  static async findAll() {
    const drivers = await prisma.driver.findMany({
      include: {
        trips: true
      }
    });

    return drivers
      .map((driver:any) => {
        const score = ScoreService.calculate(driver.trips);

        return {
          ...driver,
          score
        };
      })
      .sort((a:any, b:any) => b.score - a.score);
  }
}