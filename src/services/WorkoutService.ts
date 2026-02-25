import type { Workout } from "../Interfaces/Workout.js";
import Service from "./Service.js";

export default class WorkoutService extends Service {
  constructor() {
    super();
  }

  async getWorkouts(): Promise<Workout[]> {
    const response = await this.axiosInstace.get("/workouts");
    return response.data;
  }

  async getWorkoutById(id: number): Promise<Workout[]> {
    const response = await this.axiosInstace.get(`/workouts/${id}`);
    return response.data;
  }
}
