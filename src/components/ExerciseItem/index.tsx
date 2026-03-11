import { useState, type HTMLAttributes } from "react";
import Button from "../Button";
import useLongPress from "../../hooks/useLongPress";
import type { Exercise } from "../../Interfaces/Exercise";
import Chip from "../Chip";
import ExerciseService from "../../services/ExerciseService";
import { useLocation, useNavigate } from "react-router-dom";

const exerciseService = new ExerciseService();

interface ExerciseItem extends HTMLAttributes<HTMLLIElement> {
  exercise: Exercise;
  onClick?: () => void;
  isPressing?: boolean;
}

export default function ExerciseItem({ exercise, onClick }: ExerciseItem) {
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);

  const onLongPress = () => {
    setOpen(!open);
  };

  const longPressEvents = useLongPress(onLongPress, 500);

  const onDelete = async () => {
    await exerciseService.deleteExercise(exercise.id!);
    navigate(location.pathname, { replace: true });
  };

  return (
    <li
      {...longPressEvents}
      onClick={onClick}
      className={`
        bg-bg-dark p-5 rounded-2xl  cursor-pointer
        `}
    >
      <div className="flex justify-between mb-5 text-sm">
        <h4>{exercise.name}</h4>
        <Chip style="solid" text={exercise.muscleGroup.toLowerCase()} />
      </div>

      <div className="text-sm flex gap-5 text-text-muted">
        <p>
          {exercise.sets} séries - {exercise.repetitions} repetições
        </p>
      </div>
      {open && (
        <div className="mt-5 flex gap-5">
          <Button
            text="Remover"
            otherStyles="text-[12px] w-[50%]"
            onClick={onDelete}
          />

          <Button
            text="Editar"
            otherStyles="text-[12px] flex-1"
            onClick={() => navigate(`/treinos/exercises/${exercise.id}/edit`)}
          />
        </div>
      )}
    </li>
  );
}
