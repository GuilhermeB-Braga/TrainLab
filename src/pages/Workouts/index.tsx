import Container from "../../components/layout/Container";
import { IoIosArrowBack } from "react-icons/io";
import { IoBarChartSharp } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import { type Workout } from "../../Interfaces/Workout.js";

import Button from "../../components/Button";
import { useEffect, useState } from "react";

import WorkoutService from "../../services/WorkoutService.js";
import { useNavigate } from "react-router-dom";

const workoutService = new WorkoutService();

export default function Workouts() {
  const navigate = useNavigate()
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await workoutService.getWorkouts();

        setWorkouts(data);
      } catch (err) {
        return console.log("Houve uma falha ao consumir a API. Error: ", err);
      }
    };

    loadData();
  }, []);

  const statistics = [
    {
      title: "Treinos",
      data: 6,
    },
    {
      title: "Exercícios",
      data: 60,
    },
    {
      title: "Séries",
      data: 120,
    },
  ];

  return (
    <Container>
      <header className="flex w-full mb-5">
        <div
          onClick={() => (window.location.href = "/")}
          className="flex items-center cursor-pointer hover:text-text-muted"
        >
          <IoIosArrowBack /> Voltar
        </div>
      </header>

      <section className="min-h-50 w-full">
        <div className="bg-bg-dark p-5 rounded-2xl mt-5">
          <div className="flex items-center gap-2 text-xl mb-5">
            <IoBarChartSharp />
            <h2>Resumo</h2>
          </div>

          <ul className="grid grid-cols-3 gap-5">
            {statistics.map((statistic, index) => (
              <li
                key={index}
                className="bg-bg-light p-2 rounded-2xl text-center"
              >
                <h3 className="font-medium">{statistic.title}</h3>

                <span className="text-2xl text-text-muted">
                  {statistic.data}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-medium">Meus treinos</h1>
          <Button styleMode="default-bordered" textSize="13px" icon={FaPlus} />
        </div>

        <ul className="mt-7.5 flex flex-col gap-5">
          {workouts.map((workout, index) => (
            <li
              key={index}
              className="bg-bg-dark p-5 rounded-2xl hover:bg-bg-light cursor-pointer"
              onClick={() => navigate("/treinos/"+ workout.id)}
            >
              <h3 className="font-medium text-md">{workout.name}</h3>

              <div className="flex gap-5 text-sm mt-5 justify-between items-center">
                <span className="bg-primary px-1.5 rounded-lg">
                  {workout.level.toLowerCase()}
                </span>

                <span>{workout.type.toLowerCase()}</span>

                <span>
                  {workout.totalExercises} exs - {workout.totalSets} sets
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
