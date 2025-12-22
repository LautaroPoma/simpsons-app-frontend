import { useEffect, useState } from "react"
import { getCharacters } from "../../api/characters"
import type { CharacterCard } from "../../interface/Character"
import { SimsomsCard } from "./CharacterCard"
import { Link } from "react-router-dom"

export const CharacterList = () => {
  const [characters, setCharacters] = useState<CharacterCard[]>([])
  const [loadingCharacters, setLoadingCharacters] = useState(true)
  const [characterError, setCharacterError] = useState("")

  useEffect(() => {
    const loadCharacters = async () => {
      try {
        setLoadingCharacters(true)
        const response = await getCharacters()
        setCharacters(response)
      } catch (err) {
        setCharacterError("Error al cargar personajes")
      } finally {
        setLoadingCharacters(false)
      }
    }
    loadCharacters()
  }, [])

  if (loadingCharacters) return <h2 className="flex justify-center py-20 text-red-600 text-xl">Cargando....</h2>
  if (characterError) return <h2 className="flex justify-center py-20 text-red-600 text-xl">{characterError}</h2>
 
  return (
    <div className="flex flex-col items-center py-5">

      <div className="grid grid-cols-3 gap-6">
        {characters.map(c => (
          <SimsomsCard
            key={c.id}
            id={c.id}
            name={c.name}
            occupation={c.occupation}
            img={c.imgUrl || "/logo.webp"}
          />
        ))}
      </div>
      {characters.length === 0 && (
        <p className="text-gray-500 text-lg mt-10">
          No hay personajes para mostrar
        </p>
      )}
      <div className="flex items-center gap-4 mt-6 mb-3">

        <Link
          to="/create"
          className="flex-1 text-center bg-yellow-400 text-xl text-white px-4 py-3 rounded-lg hover:bg-yellow-700 transition font-bold border-4 border-yellow-800 hover:scale-105"
        >
         CREAR PERSONAJE
        </Link>

      </div>
    </div>

  )
}
