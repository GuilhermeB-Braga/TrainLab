import { useState, type ChangeEvent, type FormEvent } from "react";
import Input from "../../components/Input";
import Container from "../../components/layout/Container";
import NavHeader from "../../components/layout/NavHeader";
import Button from "../../components/Button";
import type { WorkoutData } from "../../Interfaces/Workout";
import WorkoutService from "../../services/WorkoutService";
const workoutService = new WorkoutService()

export default function WorkoutForm() {
  const [formData, setFormData] = useState<WorkoutData>({

    name: "",
    description: "",
    level: "BEGGINER",
    type: "STRENGTH",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ): void => {
    const { name, value } = e.target;
    console.log(e.target);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      console.log(formData)
      const response = await workoutService.postWorkout(formData)
      console.log(response);
      alert("Dados enviados com sucesso!");
    } catch (erro) {
      console.error("Erro ao enviar:", erro);
      alert("Ocorreu um erro ao enviar os dados.");
    }
  };

  return (
    <Container>
      <NavHeader />

      <h1 className="text-xl mb-5">Criar treino</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          inputId="name"
          name="name"
          label="Treino"
          type="text"
          placeholder="ex. costas"
          value={formData.name}
          onChange={handleChange}
        />

        <Input
          inputId="description"
          label="Descrição"
          type="text"
          name="description"
          value={formData.description}
          placeholder="descreve brevemente seu treino..."
          onChange={handleChange}
        />

        <div className="flex flex-col gap-1.5">
          <label className="cursor-pointer text-sm">Tipo do treino</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="bg-bg-dark border-transparent rounded-xl px-2.5 py-1.5 cursor-pointer"
          >
            <option value="STRENGTH">Força</option>
            <option value="HYPERTROPHY">Hipertrofia</option>
            <option value="CARDIO">Cardio</option>
            <option value="FUNCTIONAL">Funcional</option>
            <option value="ENDURANCE">Funcional</option>
          </select>
        </div>

        <div className="space-y-3">
          <span className="block text-sm cursor-pointer">Dificuldade</span>
          <div className="flex flex-wrap gap-2">
            {["BEGGINER", "INTERMEDIATE", "ADVANCED"].map((level) => (
              <label
                key={level}
                className={`flex-1 min-w-25 text-center p-1 rounded-full cursor-pointer transition-all text-sm ${
                  formData.level === level
                    ? "bg-primary text-white shadow-md"
                    : "bg-primary/30 text-text-muted"
                }`}
              >
                <input
                  type="radio"
                  name="level"
                  value={level}
                  checked={formData.level === level}
                  onChange={handleChange}
                  className="hidden"
                />
                {level}
              </label>
            ))}
          </div>

          <Button text="Salvar treino" otherStyles="w-full mt-10" />
        </div>
      </form>
    </Container>
  );
}
