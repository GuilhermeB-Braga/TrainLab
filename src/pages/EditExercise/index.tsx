import { useParams } from "react-router-dom";
import Container from "../../components/layout/Container";
import NavHeader from "../../components/layout/NavHeader";
import ExerciseForm from "../../components/Forms/ExerciseForm";

export default function EditExercise() {
  const { id } = useParams<{ id: string }>();

  return (
    <Container>
      <NavHeader />

      <h1 className="text-xl mb-5">Editar exercício</h1>

      <ExerciseForm formType="edit" exerciseId={Number(id)} />
    </Container>
  );
}
