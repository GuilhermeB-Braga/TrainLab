import ExerciseForm from "../../components/Forms/ExerciseForm";
import Container from "../../components/layout/Container";
import NavHeader from "../../components/layout/NavHeader";

export default function CreateExercise() {
  return (
    <Container>
      <NavHeader />

      <h1 className="text-xl mb-5">Adicionar Exercício</h1>

      <ExerciseForm formType="create"/>
    </Container>
  );
}
