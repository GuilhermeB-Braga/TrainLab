import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { Exercise } from "../../../Interfaces/Exercise";
import { useNavigate, useParams } from "react-router-dom";
import ExerciseService from "../../../services/ExerciseService";
import Input from "../../Input";
import Button from "../../Button";
import Select from "../../Select";
import SliderInput from "../../SliderInput";

const exerciseService = new ExerciseService();

interface ExerciseFormProps {
  formType: "create" | "edit";
  exerciseId?: number;
}

export default function ExerciseForm({
  formType,
  exerciseId,
}: ExerciseFormProps) {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const muscleGroups = [
    ["CHEST", "Peito"],
    ["BACK", "Costas"],
    ["LEGS", "Pernas"],
    ["SHOULDERS", "Ombros"],
    ["BICEPS", "Bíceps"],
    ["TRICEPS", "Tríceps"],
    ["ABS", "Abdômen"],
    ["GLUTES", "Glúteos"],
  ];

  const [formData, setFormData] = useState<Exercise>({
    name: "",
    sets: 3,
    repetitions: 10,
    muscleGroup: "ABS",
  });

  useEffect(() => {
    const setPrevExerciseData = async (exerciseId: number) => {
      const currentExercise: Exercise =
        await exerciseService.getExerciseById(exerciseId);

      console.log(currentExercise);

      return setFormData({
        name: currentExercise.name,
        muscleGroup: currentExercise.muscleGroup,
        repetitions: currentExercise.repetitions,
        sets: currentExercise.sets,
      });
    };

    if (formType === "edit") {
      setPrevExerciseData(exerciseId!);
    }
  }, [formType, exerciseId]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      console.log(formData);
      const response =
        formType === "create"
          ? await exerciseService.postExercise(formData, Number(id))
          : await exerciseService.putExercise(formData, Number(id));

      if (response.status === 201 || response.status === 200)
        return navigate(-1);

      console.log(response);
    } catch (erro) {
      console.error("Erro ao enviar:", erro);
      alert("Ocorreu um erro ao enviar os dados.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input
        label="Nome"
        inputId="name"
        name="name"
        type="text"
        placeholder="Treino para braços"
        value={formData.name}
        onChange={handleChange}
      />

      <Select
        formValue={formData.muscleGroup}
        inputId="muscleGroup"
        label="Grupo Muscular"
        name="muscleGroup"
        onChange={handleChange}
        optionsList={muscleGroups}
      />

      <SliderInput
        label="Séries"
        inputId="sets"
        name="sets"
        placeholder="3"
        max={30}
        min={1}
        value={formData.sets}
        onChange={handleChange}
      />

      <SliderInput
        label="Repetições"
        inputId="repetitions"
        name="repetitions"
        placeholder="15"
        max={30}
        min={1}
        value={formData.repetitions}
        onChange={handleChange}
      />

      <Button text="Adicionar exercício" otherStyles="w-full mt-2" />
    </form>
  );
}
