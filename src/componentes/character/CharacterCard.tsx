import { Link } from "react-router-dom";

interface Props {
  id: number;
  img: string;
  name: string;
  occupation: string;
  small?: boolean;
}

export const SimsomsCard = ({ id, img, name, occupation, small = false }: Props) => {

  const cardSize = small ? "w-48 p-3" : "w-100 p-4";
  const imgSize = small ? "h-32" : "h-90";
  const titleSize = small ? "text-lg" : "text-xl";
  const buttonTextSize = small ? "text-l" : "text-xl";

  return (
    <div
      className={`border rounded-2xl shadow hover:shadow-lg transition bg-yellow-300 ${cardSize}`}
    >
      <img
        src={img}
        alt={name}
        className={`rounded mb-3 object-contain bg-white w-full ${imgSize}`}
      />

      <h2 className={`font-bold ${titleSize}`}>{name}</h2>

      <p className="text-gray-500 mb-3">{occupation}</p>

      <div className="flex gap-2">

        <Link
          to={`/info/${id}`}
          className={`${buttonTextSize} bg-pink-600 text-white px-3 py-1 rounded-lg transition font-bold hover:scale-105 hover:bg-pink-700 `}
        >
          Ver más
        </Link>

        <Link
          to={`/edit/${id}`}
          className={`${buttonTextSize} bg-blue-600 text-white px-3 py-1 rounded-lg transition font-bold hover:scale-105 hover:bg-blue-700 `}
        >
          Editar
        </Link>

      </div>
    </div>
  );
};








