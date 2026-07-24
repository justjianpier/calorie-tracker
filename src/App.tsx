import { Form } from "./components/Form";

function App() {
  return (
    <>
      <header className="bg-lime-600 py-3">
        <h1 className="text-white text-xl font-bold uppercase max-w-5xl mx-auto w-[90%]">
          Contador de Calorías
        </h1>
      </header>
      <section className="bg-lime-500 py-10">
        <Form />
      </section>
    </>
  );
}

export default App;
