import type { Statistic, WorkoutData } from "../Interfaces/Workout.js";
import Service from "./Service.js";

export default class WorkoutService extends Service {
  constructor() {
    super();
  }

  async getWorkouts(): Promise<WorkoutData[]> {
    const response = await this.axiosInstace.get("/workouts");
    return response.data;
  }

  async getWorkoutById(id: number): Promise<WorkoutData> {
    const response = await this.axiosInstace.get(`/workouts/${id}`);
    return response.data;
  }

  async getStats(): Promise<Statistic[]>{
    const response = await this.axiosInstace.get('/workouts/stats')
    return response.data
  }

  async postWorkout(workoutData: WorkoutData): Promise<void> {
    return await this.axiosInstace.post('/workouts', workoutData)
  }
  
}
