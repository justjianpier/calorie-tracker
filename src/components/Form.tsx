import { useState, type ChangeEvent } from "react";
import { categories } from "../data/categories";
import type { Activity } from "../types";

export function Form() {
  const [activity, setActivity] = useState<Activity>({
    category: 1,
    name: "",
    calories: 0,
  });

  const handleChange = (
    e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>,
  ) => {
    setActivity({
      ...activity,
      [e.target.id]: e.target.value,
    });
  };

  console.log(activity);
  return (
    <form className="bg-white max-w-5xl mx-auto w-[90%] p-8 rounded-lg space-y-5">
      <div className="grid grid-cols-1 gap-2">
        <label className="font-bold" htmlFor="category">
          Categoría:
        </label>
        <select
          className="border border-slate-300 rounded-lg p-2 w-full"
          value={activity.category}
          onChange={handleChange}
          id="category"
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-2">
        <label className="font-bold" htmlFor="name">
          Actividad:
        </label>
        <input
          className="border border-slate-300 rounded-lg p-2 w-full"
          type="text"
          id="name"
          value={activity.name}
          placeholder="Ej. Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta"
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-2">
        <label className="font-bold" htmlFor="calories">
          Calorías:
        </label>
        <input
          className="border border-slate-300 rounded-lg p-2 w-full"
          type="number"
          id="calories"
          value={activity.calories}
          onChange={handleChange}
        />
      </div>

      <input
        className="bg-black text-white font-bold uppercase w-full py-2"
        type="submit"
        value="Guardar Comida o Ejercicio"
      />
    </form>
  );
}
