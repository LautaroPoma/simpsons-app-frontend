import { CityList } from "../componentes/city/CityList";
import { CharacterList } from "../componentes/character/CharacterList";

export default function HomePage() {
  return (
    <div className="bg-white/70 mx-auto w-500 shadow-xl rounded-lg p-6 flex flex-col items-center">

      <div className="text-center mb-8">
        <h1 className="text-5xl font-extrabold text-yellow-500 drop-shadow-md">
          ¡Bienvenidos a Los Simpsons App!
        </h1>

        <p className="mt-4 text-xl text-gray-700 font-medium max-w-2xl mx-auto">
          Explorá los personajes más icónicos de Los Simpsons, descubrí sus ciudades,
          conocé su historia y administrá tu propio universo de Springfield
        </p>

      </div>

      <section className="mb-8">
        <h2 className="text-3xl font-bold mb-6 text-blue-700 drop-shadow-sm text-center">
          👨‍👩‍👧‍👦 Personajes:
        </h2>
        <CharacterList />
      </section>

      <section className="mb-6">
        <h2 className="text-3xl font-bold mb-6 text-blue-700 drop-shadow-sm text-center">
          🏙️ Ciudades:
        </h2>
        <CityList />
      </section>

    </div>
  );
}





