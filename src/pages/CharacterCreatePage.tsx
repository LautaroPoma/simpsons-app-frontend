import { CharacterForm } from "../componentes/character/CharacterForm"
import { createCharacter } from "../api/characters"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import type { Character } from "../interface/Character"

export default function CharacterCreatePage() {

  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleCreate = async (data: Character) => {
    try {
      setLoading(true)
      await createCharacter(data)
      navigate("/")
    } catch (err) {
      setError("Error al crear personaje")
    } finally {
      setLoading(false)
    }
  }

  return (

    <div className="bg-white/70 mx-auto w-500 mt-10 mb-10 shadow-xl rounded-lg p-6 flex flex-col items-center">

      <h1 className="text-3xl text-yellow-400 text-shadows-black font-bold">¡Crea tu personaje de los Simpsons!</h1>

      {error && (
        <p className="text-red-600 font-semibold mb-4">{error}</p>
      )}

      <CharacterForm
        onSubmit={handleCreate}
        buttonText={loading ? "Creando..." : "Crear personaje"}
      />

    </div>
  )
}
