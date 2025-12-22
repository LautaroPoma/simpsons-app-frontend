import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getCharacterById, updateCharacter } from "../api/characters"
import { CharacterForm } from "../componentes/character/CharacterForm"
import type { Character } from "../interface/Character"

export default function CharacterEditPage() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [character, setCharacter] = useState<Character | null>(null)
  const [loading, setLoading] = useState(false)
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const loadCharacter = async () => {
      try {
        setLoading(true)
        const res = await getCharacterById(Number(id))
        setCharacter(res)
      } catch (error) {
        setError("No se pudo cargar el personaje")
      } finally {
        setLoading(false)
      }
    }

    loadCharacter()

  }, [id])

  const handleUpdate = async (data: Character) => {
    try {
      setUpdating(true)
      await updateCharacter(Number(id), data)
      navigate(`/info/${id}`)
    } catch (error) {
      setError("No se pudo actualizar el personaje ")
    } finally {
      setUpdating(false)
    }
  }

  if (!character) return <h2 className="text-center mt-10 text-2xl font-semibold text-red-500">El personaje no existe</h2>
  if (loading) return <h2 className="text-center mt-10 text-2xl font-semibold text-blue-500">Cargando...</h2>

  return (

    <div className="bg-white/70 mx-auto w-500 shadow-xl rounded-lg p-6 mb-10 mt-10 flex flex-col items-center">

      <h1 className="text-3xl text-yellow-400 text-shadows-black font-bold">¡Editar Personaje!</h1>

      {error && (
        <p className="text-red-600 font-semibold mb-4">{error}</p>
      )}

      <CharacterForm
        initialValues={character}
        onSubmit={handleUpdate}
        buttonText={loading ? "Guardando..." : "Guardar cambios"}
      />
      {updating && (
        <p className="text-gray-600 mb-4">Guardando cambios...</p>
      )}

    </div>

  )
}
