import { ScoreService } from "../services/score.service";

describe("ScoreService", () => {
  it("Debe comenzar con 50 cuando el conductor no tenga viajes", () => {
    const score = ScoreService.calculate([]);

    expect(score).toBe(50);
  });

  it("Debe calcular la puntuación con viajes a tiempo y tardíos", () => {
    const trips = [
      { completedOnTime: true },
      { completedOnTime: true },
      { completedOnTime: false }
    ];

    const score = ScoreService.calculate(trips);

    expect(score).toBe(55);
  });

  it("No debe exceder 100", () => {
    const trips = [
      { completedOnTime: true }, 
      { completedOnTime: true },
      { completedOnTime: true },
      { completedOnTime: true },
      { completedOnTime: true },
      { completedOnTime: true }
    ];

    const score = ScoreService.calculate(trips);

    expect(score).toBe(95);
  });

  it("No debe ir por debajo de 0", () => {
    const trips = [
      { completedOnTime: false },
      { completedOnTime: false },
      { completedOnTime: false },
      { completedOnTime: false }
    ];

    const score = ScoreService.calculate(trips);

    expect(score).toBe(0);
  });
});