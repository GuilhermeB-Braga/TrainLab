import type { Exercise } from "../../Interfaces/Exercise";
import ExerciseItem from "../ExerciseItem";

interface ExercisesListProps {
  exercises: Exercise[] | undefined;
}

export default function ExercisesList({ exercises }: ExercisesListProps) {
  return (
    <ul className="mt-7.5 mb-20 flex flex-col gap-5">
      {exercises?.map((exercise, index) => (
        <ExerciseItem key={index} exercise={exercise} />
      ))}
    </ul>
  );
}
