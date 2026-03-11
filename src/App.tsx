import Button from "./components/Button";
import Container from "./components/layout/Container";
import Logo from "./components/layout/Logo";
import { IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import TrainLabIcon from "./assets/TrainLabIcon.png";

export default function App() {
  const navigate = useNavigate();

  return (
    <Container>
      <div className="flex flex-col gap-4 items-center">
        <Logo />

        <h1 className="text-2xl mt-7.5">Seja bem-vindo novamente!</h1>
        <h2 className="text-xl">Preparado para treinar hoje?</h2>

        <img
          src={TrainLabIcon}
          alt="Logo Train Lab"
          className="object-cover aspect-square"
        />

        <Button
          text="Ver meus treinos"
          icon={IoIosArrowForward}
          otherStyles="mt-5"
          onClick={() => navigate("/treinos")}
        />
      </div>
    </Container>
  );
}
