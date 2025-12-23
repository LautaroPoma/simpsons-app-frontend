import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import { deleteCharacter, getCharacterById } from "../api/characters"
import type { Character } from "../interface/Character"
import { ModalConfirm } from "../componentes/ModalConfirm"


export default function CharacterDetailPage() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [character, setCharacter] = useState<Character | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [deleting, setDeleting] = useState(false)
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const loadCharacter = async () => {
      try {
        const res = await getCharacterById(Number(id))
        setCharacter(res)       
      } catch (err) {
        setError("Error al cargar personaje")
      } finally {
        setLoading(false)
      }
    }
    loadCharacter()
  }, [id])

  const handleDelete = async () => {

    try {
      setDeleting(true)
      await deleteCharacter(Number(id))
      navigate("/")
    } catch (err) {
      setError("¡No se pudo eliminar el personaje!")
    } finally {
      setDeleting(false)
    }
  }

  if (loading) return <h2 className="text-center mt-10 text-2xl font-semibold text-blue-700 bg-yellow-200 p-4 rounded-lg border-4 border-blue-500">Cargando...</h2>
  if (error) return <h2 className="text-center mt-10 text-2xl font-semibold text-red-600 bg-yellow-100 p-4 rounded-lg border-4 border-red-500">{error}</h2>

  return (
    <div className="mx-auto max-w-5xl bg-yellow-200 mt-10 mb-10 rounded-xl shadow-xl overflow-hidden p-8 border-4 border-blue-600">

      <div className="text-center mb-8 p-4 bg-blue-500 rounded-xl border-4 border-yellow-400">
        <h1 className="text-4xl font-bold text-yellow-300 mb-2" >
          {character?.name.toUpperCase()}
        </h1>
        <p className="text-white font-semibold">Personaje de {character?.cityName}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        <div className="bg-blue-500 p-6 rounded-xl border-4 border-yellow-400">

          <div className="space-y-4 text-lg text-white mb-8">

            <div className="bg-yellow-400 p-3 rounded-lg border-2 border-white">
              <p className="font-bold text-blue-700">OCUPACIÓN:</p>
              <p className="text-blue-800 font-semibold">{character?.occupation}</p>
            </div>

            <div className="bg-blue-400 p-3 rounded-lg border-2 border-white">
              <p className="font-bold text-white">GÉNERO:</p>
              <p className="text-white font-semibold">     {character?.gender === 'MALE' ? 'HOMBRE' :
                character?.gender === 'FEMALE' ? 'MUJER' :
                  character?.gender === 'OTHER' ? 'OTRO' : 'DESCONOCIDO'}</p>
            </div>

            <div className={`p-3 rounded-lg border-2 border-white ${character?.status === 'ALIVE' ? 'bg-green-400' : character?.status === 'DEAD' ? 'bg-red-400' : 'bg-gray-400'}`}>
              <p className="font-bold text-white">ESTADO:</p>
              <p className="text-white font-bold">
                {character?.status === 'ALIVE' ? '¡VIVO!' :
                  character?.status === 'DEAD' ? 'MUERTO' : 'DESCONOCIDO'}
              </p>
            </div>

            <div className="bg-orange-500 p-3 rounded-lg border-2 border-white">
              <p className="font-bold text-white">EDAD:</p>
              <p className="text-white font-bold">{character?.age} años</p>
            </div>

            <div className="bg-purple-500 p-3 rounded-lg border-2 border-white">
              <p className="font-bold text-white">FRASE:</p>
              <p className="text-white italic">"{character?.phrase}"</p>
            </div>

            <div className="bg-pink-500 p-3 rounded-lg border-2 border-white">
              <p className="font-bold text-white">CIUDAD:</p>
              <p className="text-white font-semibold">{character?.cityName}</p>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row gap-4">

            <Link
              to="/"
              className="flex-1 text-center bg-yellow-400 text-xl px-4 py-3 rounded-lg hover:bg-yellow-300 transition font-bold border-4 border-orange-500 text-blue-700 hover:scale-105"
            >
              VOLVER
            </Link>

            <Link
              to={`/edit/${id}`}
              className="flex-1 text-center bg-blue-600 text-xl text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-bold border-4 border-blue-800 hover:scale-105"
            >
              EDITAR
            </Link>

            <button
              onClick={() => setShowModal(true)}
              disabled={deleting}
              className="flex-1 text-center bg-red-600 text-xl text-white px-4 py-3 rounded-lg hover:bg-red-700 transition font-bold border-4 border-red-800 hover:scale-105"
            >
              {deleting ? "Eliminando..." : "ELIMINAR"}
            </button>

            <ModalConfirm
              open={showModal}
              title="Eliminar personaje"
              message="¿Seguro que deseas eliminar este personaje?"
              onCancel={() => setShowModal(false)}
              onConfirm={() => {
                setShowModal(false);
                handleDelete();
              }}
            />
          </div>

        </div>
        <div className="flex justify-center bg-white p-6 rounded-xl border-4 border-blue-500">
          <div className="relative">
            <div className="absolute -inset-2  rounded-lg transform rotate-3"></div>
            <img
              src={character?.imgUrl}
              alt={character?.name}
              className="relative max-h-[400px] w-[400px] object-contain drop-shadow-lg rounded-lg "
            />
          </div>
        </div>

      </div>

    </div>
  )
}