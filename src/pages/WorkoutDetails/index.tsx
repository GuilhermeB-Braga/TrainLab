import { useEffect, useState } from "react";
import Container from "../../components/layout/Container";
import type { Workout } from "../../Interfaces/Workout";
import WorkoutService from "../../services/WorkoutService";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import { CiPlay1 } from "react-icons/ci";
import { GoPlus } from "react-icons/go";

const workoutService = new WorkoutService();

export default function WorkoutDetails() {
  const [workout, setworkout] = useState<Workout>([]);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const loadData = async (id: number) => {
      try {
        const data = await workoutService.getWorkoutById(id);

        setworkout(data);
      } catch (err) {
        return console.log("Houve uma falha ao consumir a API. Error: ", err);
      }
    };

    loadData(Number(id));
  }, [id]);

  return (
    <Container>
      <section>
        <h1>{workout.name}</h1>
        <div className="flex gap-5">
          <span>{workout.level}</span>
          <span>{workout.type}</span>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-medium mt-12">Exercícios</h2>

        <ul className="mt-7.5 mb-20 flex flex-col gap-5">
          {workout.exercises?.map((exercise, index) => (
            <li key={index} className="bg-bg-dark p-5 rounded-2xl">
              <div className="flex justify-between mb-5 text-sm">
                <h4>{exercise.name}</h4>
                <span className="bg-primary px-1.5 rounded-lg">
                  {exercise.muscleGroup.toLowerCase()}
                </span>
              </div>

              <div className="text-sm flex gap-5">
                
                <p>{exercise.repetitions}</p>
                
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div
        className="
      fixed bottom-0 left-0 p-5 w-full bg-linear-to-t from-black/60 to-transparent
      transition-opacity duration-500 ease-in-out 
      "
      >
        <div className="flex gap-5 w-full">
          <Button
            text="Novo exercício"
            reverse
            otherStyles="flex-1"
            icon={GoPlus}
            styleMode="default"
          />

          <Button
            text="Iniciar"
            reverse
            icon={CiPlay1}
            styleMode="default"
            otherStyles="w-[35%]"
          />
        </div>
      </div>
    </Container>
  );
}
