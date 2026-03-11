import { useParams } from "react-router-dom";
import WorkoutForm from "../../components/Forms/WorkoutForm";
import Container from "../../components/layout/Container";
import NavHeader from "../../components/layout/NavHeader";

export default function EditWorkout() {
  const { id } = useParams<{ id: string }>();

  return (
    <Container>
      <NavHeader />

      <h1 className="text-xl mb-5">Editar treino</h1>

      <WorkoutForm formType="edit" workoutId={Number(id)} />
    </Container>
  );
}
