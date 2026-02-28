import useLongPress from "../../hooks/useLongPress";
import type { Exercise } from "../../Interfaces/Exercise";
import Chip from "../Chip";
import ListCardItem from "../ListCardItem";

interface ExercisesListProps {
  exercises: Exercise[] | undefined;
}

export default function ExercisesList({ exercises }: ExercisesListProps) {
  const onLongPress = () => {
    alert("Entrega!!");
  };

  const longPressEvents = useLongPress(onLongPress, 200);

  return (
    <ul className="mt-7.5 mb-20 flex flex-col gap-5">
      {exercises?.map((exercise, index) => (
        <ListCardItem key={index} {...longPressEvents}>
          <div className="flex justify-between mb-5 text-sm">
            <h4>{exercise.name}</h4>
            <Chip style="solid" text={exercise.muscleGroup.toLowerCase()} />
          </div>

          <div className="text-sm flex gap-5 text-text-muted">
            <p>
              {exercise.sets} séries - {exercise.repetitions} repetições
            </p>
          </div>
        </ListCardItem>
      ))}
    </ul>
  );
}
