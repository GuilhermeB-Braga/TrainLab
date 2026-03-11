import { useEffect, useState } from "react";
import Container from "../../components/layout/Container";
import type { WorkoutData } from "../../Interfaces/Workout";
import WorkoutService from "../../services/WorkoutService";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import { CiPlay1 } from "react-icons/ci";
import { GoPlus } from "react-icons/go";
import Chip from "../../components/Chip";
import { FiTrash } from "react-icons/fi";
import BottomWrapper from "../../components/BottomWrapper";
import NavHeader from "../../components/layout/NavHeader";
import ExercisesList from "../../components/ExercisesList";
import SessionTitle from "../../components/SessionTitle";
import { GoPencil } from "react-icons/go";

const workoutService = new WorkoutService();

export default function WorkoutDetails() {
  const navigate = useNavigate();

  const [currentWorkout, setCurrentWorkout] = useState<WorkoutData>();
  const { id } = useParams<{ id: string }>();

  const onDelete = async () => {
    const response = await workoutService.deleteWorkout(Number(id));

    if (response.status === 204) return navigate("/treinos");

    return;
  };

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
        <div className="flex gap-2.5 items-center">
          <GoPencil
            className="text-xl cursor-pointer min-h-7.5 min-w-7.5 hover:p-0.5 text-white/50 hover:text-white"
            onClick={() => navigate(`/treinos/${id}/edit`)}
          />
          <h1 className="text-3xl font-medium">{currentWorkout.name}</h1>
        </div>

        <p className="text-sm text-text-muted mt-2.5 mb-5">
          {currentWorkout.description}
        </p>

        <div className="flex gap-5">
          <Chip style="bordered" text={currentWorkout.level} />
          <Chip style="bordered" text={currentWorkout.type} />
        </div>
      </section>
      <section>
        <SessionTitle title="Exercícios" />

        <ExercisesList exercises={currentWorkout.exercises} />
      </section>

      <BottomWrapper>
        <Button
          text="Novo"
          reverse
          icon={GoPlus}
          onClick={() => navigate(`/treinos/${id}/exercises/create`)}
        />

        <Button text="Iniciar" reverse icon={CiPlay1} />

        <Button reverse icon={FiTrash} text="Excluir" onClick={onDelete} />
      </BottomWrapper>
    </Container>
  );
}
