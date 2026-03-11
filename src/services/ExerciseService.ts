import type { Exercise } from "../Interfaces/Exercise.js";
import Service from "./Service.js";

export default class ExerciseService extends Service {
  constructor() {
    super();
  }

  async postExercise(exerciseData: Exercise, workoutId: number) {
    return await this.axiosInstace.post(
      `/workouts/${workoutId}/exercises`,
      exerciseData,
    );
  }

  async getExerciseById(id: number): Promise<Exercise> {
    const response = await this.axiosInstace.get(`/exercises/${id}`);

    return response.data;
  }

  async putExercise(exerciseData: Exercise, id: number) {
    return await this.axiosInstace.put(`/exercises/${id}`, exerciseData);
  }

  async deleteExercise(id: number) {
    return await this.axiosInstace.delete(`/exercises/${id}`);
  }
}
