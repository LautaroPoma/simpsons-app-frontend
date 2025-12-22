import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getCityById, updateCity } from "../api/cities"
import type { City } from "../interface/City"
import { CityForm } from "../componentes/city/CityForm"

export const CityEditPage = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const [city, setCity] = useState<City | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const loadCity = async () => {
      try {
        setLoading(true)
        const res = await getCityById(Number(id))
        setCity(res)
      } catch (err) {
        setError("Error al cargar ciudad")
      } finally {
        setLoading(false)
      }
    }

    loadCity()

  }, [id])

  const handleUpdate = async (data: City) => {
    try {
      setSaving(true)
      setError("")
      await updateCity(Number(id), data)
      navigate(`/city/${id}`)
    } catch (err) {
      setError("No se pudo actualizar la ciudad")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <h2 className="text-center mt-10 text-2xl font-semibold">Cargando...</h2>
  if (error) return <h2 className="text-center mt-10 text-2xl font-semibold">{error}</h2>

  return (
    <div className="bg-white/70 mt-10 mb-10 flex justify-center items-start">

      <div className=" mx-auto w-500 shadow-xl rounded-lg p-6 flex flex-col items-center">

      <h1 className="text-3xl text-yellow-400 text-shadows-black font-bold">¡Editar Ciudad!</h1>

        <CityForm
          initialValues={city!}
          onSubmit={handleUpdate}
          buttonText={saving ? "Guardando..." : "Guardar cambios"}
        />

      </div>

    </div>
  )
}
