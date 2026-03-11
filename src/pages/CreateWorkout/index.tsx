import WorkoutForm from "../../components/Forms/WorkoutForm";
import Container from "../../components/layout/Container";
import NavHeader from "../../components/layout/NavHeader";


export default function CreateWorkout() {


  return (
    <Container>
      <NavHeader />

      <h1 className="text-xl mb-5">Criar treino</h1>

      <WorkoutForm formType="create"/>
      
    </Container>
  );
}
