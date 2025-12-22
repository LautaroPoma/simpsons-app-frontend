import { useState } from "react"
import type { City } from "../../interface/City"

interface Props {
    initialValues?: City
    onSubmit: (data: City) => void
    buttonText?: string
}

export const CityForm = ({
    initialValues,
    onSubmit,
    buttonText = "¡Excelente!"
}: Props) => {

    const [form, setForm] = useState<City>(
        initialValues || {
            name: "",
            description: "",
            imageUrl: ""
        }
    )

    const handleChange = (field: string, value: any) => {
        setForm(prev => ({
            ...prev,
            [field]: value
        }))
    }

    return (
        <div className=" p-6 max-w-3xl mx-auto">
            <form
                className="simpsons-form bg-yellow-100 p-8 rounded-2xl border-4 border-blue-500 shadow-lg"
                onSubmit={e => { e.preventDefault(); onSubmit(form) }}
            >
                <div className="flex flex-col gap-6 mb-6">

                    <div className="flex flex-col gap-2">
                        <label className="font-bold text-xl text-blue-700">
                            NOMBRE DE LA CIUDAD
                        </label>
                        <div className="relative">
                            <div className="absolute -inset-1 bg-yellow-400 rounded-xl transform -rotate-1"></div>
                            <input
                                className="relative border-4 border-blue-500 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-orange-500 placeholder-blue-300"
                                placeholder="Ej: Springfield"
                                value={form.name}
                                onChange={e => handleChange("name", e.target.value)}
                            />
                        </div>
                        <p className="text-blue-600 text-sm mt-1 pl-1">
                            * Nombre oficial de la ciudad
                        </p>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="font-bold text-xl text-blue-700">
                            DESCRIPCIÓN
                        </label>
                        <div className="relative">
                            <div className="absolute -inset-1 bg-blue-300 rounded-xl transform rotate-1"></div>
                            <textarea
                                className="relative border-4 border-blue-600 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-orange-500 placeholder-blue-300 min-h-32"
                                placeholder="Ej: Ciudad donde vive la familia Simpson..."
                                value={form.description}
                                onChange={e => handleChange("description", e.target.value)}
                                rows={4}
                            />
                        </div>
                        <p className="text-blue-600 text-sm mt-1 pl-1">
                            * Describe los lugares icónicos como la Planta Nuclear, la Taberna de Moe, etc.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="font-bold text-xl text-blue-700">
                            URL DE LA IMAGEN
                        </label>
                        <div className="relative">
                            <div className="absolute -inset-1 bg-orange-300 rounded-xl transform -rotate-1"></div>
                            <input
                                className="relative border-4 border-orange-500 p-4 rounded-xl text-lg bg-white w-full focus:outline-none focus:border-blue-500 placeholder-blue-300"
                                placeholder="https://ejemplo.com/springfield.jpg"
                                value={form.imageUrl}
                                onChange={e => handleChange("imageUrl", e.target.value)}
                            />
                        </div>
                        <p className="text-blue-600 text-sm mt-1 pl-1">
                            * Enlace a una imagen representativa de la ciudad
                        </p>
                    </div>

                </div>

                <div className="flex justify-center mt-8">
                    <button
                        type="submit"
                        className=" bg-blue-400 py-4 px-16 text-2xl font-bold rounded-full transform transition-all hover:scale-105 active:scale-95"
                    >
                        {buttonText.toUpperCase()}
                    </button>
                </div>

            </form>

        </div>
    )
}