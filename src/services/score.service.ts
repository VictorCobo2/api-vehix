interface TripScoreData {
  completedOnTime: boolean;
}

export class ScoreService {
  static calculate(trips: TripScoreData[]): number {
    const baseScore = 50;

    const onTimeTrips = trips.filter((trip) => trip.completedOnTime).length;
    const lateTrips = trips.filter((trip) => !trip.completedOnTime).length;
    const totalTrips = trips.length;

    const onTimePoints = Math.min(onTimeTrips * 10, 40);
    const latePenalty = lateTrips * 15;
    const experienceBonus = totalTrips >= 5 ? 5 : 0;

    const finalScore = baseScore + onTimePoints - latePenalty + experienceBonus;

    return Math.max(0, Math.min(finalScore, 100));
  }
}