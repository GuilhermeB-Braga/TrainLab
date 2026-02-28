import Container from "../../components/layout/Container";
import { FaFilter, FaPlus } from "react-icons/fa6";
import Button from "../../components/Button";
import BottomWrapper from "../../components/BottomWrapper/index.js";
import NavHeader from "../../components/layout/NavHeader/index.js";
import StatsBox from "../../components/StatsBox/index.js";
import WorkoutsList from "../../components/WorkoutsList/index.js";
import { useNavigate } from "react-router-dom";
import SessionTitle from "../../components/SessionTitle/index.js";

export default function Workouts() {
  const navigate = useNavigate()
  
  return (
    <Container>
      <NavHeader />

      <StatsBox />

      <section className="mb-20">

        <SessionTitle title="Treinos"/>
        
        <WorkoutsList />
      </section>

      <BottomWrapper>
        <Button icon={FaFilter} reverse text="Filtrar" />
        <Button
          icon={FaPlus}
          reverse
          text="Novo Treino"
          onClick={() => navigate("/treinos/create")}
        />
      </BottomWrapper>

    </Container>
  );
}
