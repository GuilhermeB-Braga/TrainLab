import { useEffect, useState } from "react";
import { IoBarChartSharp } from "react-icons/io5";
import WorkoutService from "../../services/WorkoutService";
import type { Statistic } from "../../Interfaces/Workout";

const workoutService = new WorkoutService();

export default function StatsBox() {
  const [stats, setStats] = useState<Statistic[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await workoutService.getStats();

        setStats(data);
      } catch (err) {
        return console.log("Houve uma falha ao consumir a API. Error: ", err);
      }
    };

    loadData();
  }, []);

  return (
    <div className="bg-bg-dark p-5 rounded-2xl mb-5">
      <div className="flex items-center gap-2 text-xl mb-5">
        <IoBarChartSharp />
        <h2>Resumo</h2>
      </div>

      <ul className="grid grid-cols-3 gap-5">
        {stats.map((statistic, index) => {
            
            const [title, value] = Object.entries(statistic)[0]
            
          return (
            <li key={index} className="bg-bg-light p-2 rounded-2xl text-center">
              <h3 className="font-medium">{title}</h3>

              <span className="text-2xl text-text-muted">{value}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
