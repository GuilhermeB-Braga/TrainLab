import Button from "./components/Button";
import Container from "./components/layout/Container";
import Logo from "./components/layout/Logo";
import { IoIosArrowForward } from "react-icons/io";

export default function App() {
  return (
    <Container>
      <div className="flex flex-col gap-4 items-center">
        <Logo />
        <h1 className="text-2xl mt-7.5">Seja bem-vindo novamente!</h1>
        <h2 className="text-xl">Preparado para treinar hoje?</h2>

        <Button
          text="Ver meus treinos"
          icon={IoIosArrowForward}
          otherStyles="mt-15"
        />
      </div>
    </Container>
  );
}
