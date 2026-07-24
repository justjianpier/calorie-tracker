import { categories } from "../data/categories";

export function Form() {
  return (
    <form className="bg-white max-w-5xl mx-auto w-[90%] p-8 rounded-lg space-y-5">
      <div className="grid grid-cols-1 gap-2">
        <label className="font-bold" htmlFor="">
          Categoría:
        </label>
        <select className="border border-slate-300 rounded-lg p-2 w-full" id="">
          {categories.map((option) => (
            <option>{option.name}</option>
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
        />
      </div>

      <div className="grid grid-cols-1 gap-2">
        <label className="font-bold" htmlFor="calories">
          Calorías:
        </label>
        <input
          className="border border-slate-300 rounded-lg p-2 w-full"
          type="text"
          id="calories"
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
