import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { createCity } from "../api/cities"
import { CityForm } from "../componentes/city/CityForm"
import type { City } from "../interface/City"

export default function CityCreatePage() {

  const navigate = useNavigate()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleCreate = async (data: City) => {
    try {
      setLoading(true)
      await createCity(data)
      navigate("/")
    } catch (err) {
      setError("No se pudo crear la ciudad")
    } finally {
      setLoading(false)
    }
  }

  if(loading) return <h1 className="text-center mt-10 mb-10 text-2xl font-semibold text-blue-500">Cargando....</h1>

  return (
    <div className=" bg-white/70 mb-8 mx-auto w-500 shadow-xl rounded-lg p-6 flex flex-col items-center">

      <h1 className="text-3xl text-yellow-400 text-shadows-black font-bold">¡Crea tu ciudad!</h1>

      {error && (
        <p className="text-red-600 font-semibold mb-4">{error}</p>
      )}

      <CityForm
        onSubmit={handleCreate}
        buttonText={loading ? "Creando..." : "Crear ciudad"}
      />

    </div>
  )
}
