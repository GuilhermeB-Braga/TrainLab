import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { type WorkoutData } from "../../Interfaces/Workout.js";
import WorkoutService from "../../services/WorkoutService.js";
import Chip from "../../components/Chip/index.js";
import ListCardItem from "../ListCardItem/index.js";

const workoutService = new WorkoutService();

export default function WorkoutsList() {
  const navigate = useNavigate();
  const [workouts, setWorkouts] = useState<WorkoutData[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await workoutService.getWorkouts();

        setWorkouts(data);
      } catch (err) {
        return console.log("Houve uma falha ao consumir a API. Error: ", err);
      }
    };

    loadData();
  }, []);

  return (
    <ul className="mt-7.5 flex flex-col gap-5">
      {workouts.map((workout, index) => (
        <ListCardItem
          key={index}
          onClick={() => navigate("/treinos/" + workout.id)}
        >
          <h3 className="font-medium text-md">{workout.name}</h3>

          <div className="flex gap-5 text-sm mt-5 justify-between items-center">
            <Chip style="solid" text={workout.type} />
            <Chip style="bordered" text={workout.level} />

            <span>
              {workout.totalExercises} exs - {workout.totalSets} sets
            </span>
          </div>
        </ListCardItem>
      ))}
    </ul>
  );
}
