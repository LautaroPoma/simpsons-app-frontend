import { Link } from "react-router-dom"

interface Props {
  id: number,
  imageUrl: string,
  name: string
}

export const CityCard = ({ id, imageUrl, name }: Props) => {
  return (
    <div className="border rounded-2xl p-4 shadow hover:shadow-lg transition w-100 bg-yellow-300">
      <img src={imageUrl} alt={name} className="rounded h-90 w-200 mb-3" />
      <h2 className="font-bold text-2xl mb-5">{name}</h2>

      <div className="flex gap-2">

        <Link
          to={`/city/${id}`}
          className="text-xl  bg-pink-600 text-white px-3 py-1 rounded-lg transition font-bold hover:scale-105 hover:bg-pink-700 "
        >
          Ver más
        </Link>

        <Link
          to={`/city/edit/${id}`}
          className="text-xl bg-blue-600 text-white px-3 py-1 rounded-lg transition font-bold hover:scale-105 hover:bg-blue-700"
        >
          Editar
        </Link>

      </div>
    </div>
  )
}
