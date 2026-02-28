import { useEffect, useState } from "react";
import Container from "../../components/layout/Container";
import type { WorkoutData } from "../../Interfaces/Workout";
import WorkoutService from "../../services/WorkoutService";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import { CiPlay1 } from "react-icons/ci";
import { GoPlus } from "react-icons/go";
import Chip from "../../components/Chip";
import BottomWrapper from "../../components/BottomWrapper";
import NavHeader from "../../components/layout/NavHeader";
import ExercisesList from "../../components/ExercisesList";
import SessionTitle from "../../components/SessionTitle";

const workoutService = new WorkoutService();

export default function WorkoutDetails() {
  const [currentWorkout, setCurrentWorkout] = useState<WorkoutData>();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const loadData = async (id: number) => {
      try {
        const data: WorkoutData = await workoutService.getWorkoutById(id);
        setCurrentWorkout(data);
      } catch (err) {
        return console.log("Houve uma falha ao consumir a API. Error: ", err);
      }
    };

    loadData(Number(id));
  }, [id]);

  if (!currentWorkout) return null;

  return (
    <Container>
      <NavHeader />

      <section>
        <h1 className="text-3xl font-medium">{currentWorkout.name}</h1>
        <p className="text-sm text-text-muted mt-2.5 mb-5">
          {currentWorkout.description}
        </p>

        <div className="flex gap-5">
          <Chip style="bordered" text={currentWorkout.level} />
          <Chip style="bordered" text={currentWorkout.type} />
        </div>
      </section>
      <section>

        <SessionTitle title="Exercícios"/>

        <ExercisesList exercises={currentWorkout.exercises} />
        
      </section>

      <BottomWrapper>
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
      </BottomWrapper>
    </Container>
  );
}
