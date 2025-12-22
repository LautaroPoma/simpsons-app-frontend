import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import Footer from "./Footer"

export function Layout() {
    return (
        <div
            className="
                min-h-screen
                bg-[url('/fondo2.webp')]
                bg-cover
                bg-center
                bg-fixed
                flex
                flex-col
            "
        >
            <Header />

            <div className="flex justify-center items-start">
                <Outlet />
            </div>
        <Footer/>
        </div>
    )
}

