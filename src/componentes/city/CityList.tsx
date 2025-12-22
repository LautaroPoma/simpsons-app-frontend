import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getCities } from "../../api/cities"
import type { CitySmallDTO } from "../../interface/City"
import { CityCard } from "./CityCard"

export const CityList = () => {
    const [cities, setCities] = useState<CitySmallDTO[]>([])
    const [loadingCities, setLoadingCities] = useState(true)
    const [cityError, setCityError] = useState("")

    useEffect(() => {
        const loadCities = async () => {
            try {
                setLoadingCities(true)
                const response = await getCities()
                setCities(response)
            } catch (err) {
                setCityError("Error al cargar ciudades")
            } finally {
                setLoadingCities(false)
            }
        }
        loadCities()
    }, [])

    if (cityError) return <h1 className="flex justify-center py-20 text-red-600 text-xl">{cityError}</h1>
    if (loadingCities) return <h1 className="flex justify-center py-20 text-blue-600 text-xl">Cargando...</h1>

    return (
        <div className="flex flex-col items-center pb-6">

            <div className="grid grid-cols-3 gap-6">
                {cities.map(c => (
                    <CityCard
                        key={c.id}
                        id={c.id}
                        name={c.name}
                        imageUrl={c.imageUrl || "/fondo.jpg"}
                    />
                ))}
            </div>
            {cities.length === 0 && (
                <p className="text-gray-500 text-lg mt-10">
                    No hay ciudades para mostrar
                </p>
            )}
            <div className="flex items-center gap-4 mt-6 ">
                <Link
                    to="/city/create"
                    className="flex-1 text-center bg-green-400 text-xl text-white px-4 py-3 rounded-lg hover:bg-green-700 transition font-bold border-4 border-green-800 hover:scale-105"
                >
                    CREAR CIUDAD
                </Link>

            </div>
        </div>

    )
}
