import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import type { City } from "../interface/City"
import { deleteCity, getCityById } from "../api/cities"
import { SimsomsCard } from "../componentes/character/CharacterCard"
import { ModalConfirm } from "../componentes/ModalConfirm"

export const CityDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [city, setCity] = useState<City | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [deleting, setDeleting] = useState(false)
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const loadCity = async () => {
      try {
        const res = await getCityById(Number(id))
        setCity(res)
      } catch (err) {
        setError("Error al cargar personaje")
      } finally {
        setLoading(false)
      }
    }
    loadCity()
  }, [id])

  const handleDelete = async () => {

    try {
      setDeleting(true)
      await deleteCity(Number(id))
      navigate("/")
    } catch (err) {
      setError("¡No se pudo eliminar la ciudad!")
    } finally {
      setDeleting(false)
    }
  }

  if (loading) return <h2 className="text-center mt-10 text-2xl font-semibold">Cargando...</h2>

  return (
    <div className="mx-auto max-w-6xl bg-yellow-200 mt-10 mb-10 rounded-xl shadow-xl overflow-hidden p-8">
      {error && (
        <p className="text-red-600 font-semibold mb-4">{error}</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

        <div className="flex flex-col items-center">
          <img
            src={city?.imageUrl}
            alt={city?.name}
            className="h-[500px] w-[500px] object-contain rounded-xl shadow-md bg-white"
          />


          <div className="flex flex-col sm:flex-row gap-4 mt-10">

            <Link
              to="/"
              className="flex-1 text-center bg-yellow-400 text-xl px-4 py-3 rounded-lg hover:bg-yellow-300 transition font-bold border-4 border-orange-500 text-blue-700 hover:scale-105"
            >
              VOLVER
            </Link>

            <Link
              to={`/city/edit/${id}`}
              className="flex-1 text-center bg-blue-600 text-xl text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-bold border-4 border-blue-800 hover:scale-105"
            >
              EDITAR
            </Link>

            <button
              onClick={() => setShowModal(true)}
              disabled={deleting}
              className="flex-1 text-center bg-red-600 text-xl text-white px-4 py-3 rounded-lg hover:bg-red-700 transition font-bold border-4 border-red-800 hover:scale-105"
            >
              {deleting ? "Eliminando..." : "Eliminar"}
            </button>

            <ModalConfirm
              open={showModal}
              title="Eliminar ciudad"
              message="¿Seguro que deseas eliminar esta ciudad?"
              onCancel={() => setShowModal(false)}
              onConfirm={() => {
                setShowModal(false);
                handleDelete();
              }}
            />

          </div>
        </div>
        <div className="bg-blue-500 p-6 rounded-xl border-4 border-yellow-400">
          <div className="flex flex-col h-[600px] overflow-hidden">

            <h1 className="text-5xl font-bold text-white mb-6">
              {city?.name}
            </h1>

            <div className="bg-blue-500 p-3 rounded-lg border-2 border-white">
              <p className="font-bold text-2xl text-white">DESCRIPCION:</p>
              <p className="text-white text-xl pt-4 font-semibold">{city?.description}</p>
            </div>

            <div className="flex-1 overflow-y-auto mt-2 bg-blue-600 border-2 border-white rounded-lg pr-2">
              <h1 className="text-white text-2xl p-4">CIUDADANOS:</h1>

              {(!city?.citizens || city.citizens.length === 0) && (
                <p className="text-center text-white text-xl font-semibold py-6 opacity-90">
                  Esta ciudad no tiene ciudadanos todavía
                </p>
              )}

              <div className="grid grid-cols-2 gap-4 mb-4 px-6">
                {city?.citizens?.map(c => (
                  <SimsomsCard
                    key={c.id}
                    id={c.id}
                    name={c.name}
                    occupation={c.occupation}
                    img={c.imgUrl}
                    small
                  />
                ))}
              </div>
            </div>


          </div>
        </div>
      </div>
    </div>
  )


}
