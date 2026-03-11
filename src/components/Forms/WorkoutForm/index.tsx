import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import type { WorkoutData } from "../../../Interfaces/Workout";
import WorkoutService from "../../../services/WorkoutService";
import Input from "../../Input";
import Button from "../../Button";
import Select from "../../Select";
import Radio from "../../Radio";
import TextArea from "../../TextArea";

const workoutService = new WorkoutService();

interface WorkoutFormProps {
  formType: "create" | "edit";
  workoutId?: number;
}

export default function WorkoutForm({ formType, workoutId }: WorkoutFormProps) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<WorkoutData>({
    name: "",
    description: "",
    level: "BEGGINER",
    type: "STRENGTH",
  });

  useEffect(() => {
    const setPrevWorkoutData = async (workoutId: number) => {
      const currentWorkout: WorkoutData =
        await workoutService.getWorkoutById(workoutId);

      return setFormData({
        name: currentWorkout.name,
        description: currentWorkout.description,
        level: currentWorkout.level,
        type: currentWorkout.type,
      });
    };

    if (formType === "edit") {
      setPrevWorkoutData(workoutId!);
    }
  }, [formType, workoutId]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ): void => {
    const { name, value } = e.target
    console.log(e.target);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      console.log(formData);
      const response =
        formType === "create"
          ? await workoutService.postWorkout(formData)
          : await workoutService.putWorkout(formData, workoutId!);

      if (response.status === 201 || response.status === 200)
        return navigate(-1);

      return;
    } catch (erro) {
      console.error("Erro ao enviar:", erro);
      alert("Ocorreu um erro ao enviar os dados.");
    }
  };

  const workoutsTypes = [
    ["STRENGTH", "Força"],
    ["HYPERTROPHY", "Hipertrofia"],
    ["CARDIO", "Cardio"],
    ["FUNCTIONAL", "Funcional"],
    ["ENDURANCE", "Resistência"],
  ];

  const difficulties = [
    ["BEGGINER", "Iniciante"],
    ["INTERMEDIATE", "Intermediário"],
    ["ADVANCED", "Avançado"],
  ];

  return (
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

      <TextArea
        textareaId="description"
        label="Descrição"
        name="description"
        value={formData.description}
        onChange={handleChange}
      />

      <Select
        inputId="workoutsTypes"
        label="Tipo do treino"
        formValue={formData.type}
        onChange={handleChange}
        optionsList={workoutsTypes}
        name="workouts"
      />

      <Radio
        formValue={formData.level}
        onChange={handleChange}
        label="Dificuldade"
        inputId="difficult"
        name="difficult"
        radioTags={difficulties}
      />

      <Button text="Salvar treino" otherStyles="w-full mt-5" />
    </form>
  );
}
