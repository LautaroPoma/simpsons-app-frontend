import { useEffect, useState } from "react"
import { getCities } from "../../api/cities"
import type { Character, CharacterGender, CharacterStatus } from "../../interface/Character"
import type { CitySmallDTO } from "../../interface/City"

interface Props {
  initialValues?: Character
  onSubmit: (data: Character) => void
  buttonText?: string
}

export const CharacterForm = ({
  initialValues,
  onSubmit,
  buttonText = "¡Ay Caramba!"
}: Props) => {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [cities, setCities] = useState<CitySmallDTO[]>([])

  const [form, setForm] = useState<Character>(
    initialValues || {
      name: "",
      occupation: "",
      gender: "MALE",
      age: 0,
      imgUrl: "",
      status: "ALIVE",
      phrase: "",
      city: { id: 0, name: "" }
    }
  );

  useEffect(() => {
    const loadCities = async () => {
      try {
        setLoading(true)
        const response = await getCities()
        setCities(response)
      } catch (err) {
        setError("Error al cargar personajes")
      } finally {
        setLoading(false)
      }
    }
    loadCities()
  }, [])

  const handleChange = (field: string, value: any) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleCityChange = (id: number) => {
    const city = cities.find(c => c.id === id)

    setForm(prev => ({
      ...prev,
      city: {
        id,
        name: city?.name || ""
      }
    }))
  }


  return (
    <div className=" p-6 max-w-4xl mx-auto">
      <form
        className=" bg-yellow-100 p-8 rounded-2xl border-4 border-blue-500 shadow-lg"
        onSubmit={e => {
          e.preventDefault()
          onSubmit(form)
        }}
      >
        {loading && (
          <p className="text-xl text-blue-700 font-bold text-center mt-4">
            Cargando ciudades...
          </p>
        )}
        {error && (
          <p className="text-xl text-red-600 font-bold text-center mt-4">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

          <div className="flex flex-col gap-2">
            <label className="font-bold text-xl text-blue-700">NOMBRE</label>
            <div className="relative">
              <div className="absolute -inset-1 bg-yellow-400 rounded-xl transform -rotate-1"></div>
              <input
                className="relative border-4 border-blue-500 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-orange-500"
                placeholder="Ej: Homer Simpson"
                value={form.name}
                onChange={e => handleChange("name", e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-xl text-blue-700">OCUPACIÓN</label>
            <div className="relative">
              <div className="absolute -inset-1 bg-yellow-400 rounded-xl transform rotate-1"></div>
              <input
                className="relative border-4 border-blue-500 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-orange-500"
                placeholder="Ej: Inspector de seguridad"
                value={form.occupation}
                onChange={e => handleChange("occupation", e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-xl text-blue-700">GÉNERO</label>
            <div className="relative">
              <div className="absolute -inset-1 bg-blue-300 rounded-xl"></div>
              <select
                className="relative border-4 border-blue-600 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-orange-500"
                value={form.gender}
                onChange={e => handleChange("gender", e.target.value as CharacterGender)}
              >
                <option value="MALE">Masculino</option>
                <option value="FEMALE">Femenino</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-xl text-blue-700">EDAD</label>
            <div className="relative">
              <div className="absolute -inset-1 bg-orange-300 rounded-xl transform -rotate-1"></div>
              <input
                className="relative border-4 border-orange-500 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-blue-500"
                placeholder="Ej: 39"
                type="number"
                value={form.age}
                onChange={e => handleChange("age", Number(e.target.value))}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-xl text-blue-700">ESTADO</label>
            <div className="relative">
              <div className="absolute -inset-1 bg-green-300 rounded-xl"></div>
              <select
                className="relative border-4 border-green-600 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-orange-500"
                value={form.status}
                onChange={e => handleChange("status", e.target.value as CharacterStatus)}
              >
                <option value="ALIVE">Vivo</option>
                <option value="DEAD">Muerto</option>
                <option value="UNKNOWN">Desconocido</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-xl text-blue-700">URL DE LA IMAGEN</label>
            <div className="relative">
              <div className="absolute -inset-1 bg-yellow-400 rounded-xl transform rotate-1"></div>
              <input
                className="relative border-4 border-blue-500 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-orange-500"
                placeholder="https://ejemplo.com/imagen.jpg"
                value={form.imgUrl}
                onChange={e => handleChange("imgUrl", e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="font-bold text-xl text-blue-700">FRASE FAMOSA</label>
            <div className="relative">
              <div className="absolute -inset-1 bg-orange-300 rounded-xl"></div>
              <input
                className="relative border-4 border-orange-500 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-blue-500"
                placeholder="Ej: ¡D'oh!"
                value={form.phrase}
                onChange={e => handleChange("phrase", e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="font-bold text-xl text-blue-700">CIUDAD</label>
            <div className="relative">
              <div className="absolute -inset-1 bg-blue-300 rounded-xl transform -rotate-1"></div>
              <select
                className="relative border-4 border-blue-600 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-orange-500"
                value={form.city.id || ""}
                onChange={e => handleCityChange(Number(e.target.value))}
                disabled={cities.length === 0}
              >
                <option value="">Selecciona una ciudad</option>
                {cities.map(city => (
                  <option key={city.id} value={city.id}>{city.name}</option>
                ))}
              </select>

            </div>
          </div>

        </div>

        <div className="flex justify-center mt-8">
          <button
            type="submit"
            className="py-4 bg-pink-300 border-black px-12 text-2xl font-bold rounded-full transform transition-all hover:scale-105 active:scale-95"
          >
            {buttonText.toUpperCase()}
          </button>
        </div>

      </form>

    </div>
  )
}