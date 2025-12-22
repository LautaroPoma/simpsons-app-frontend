export default function Footer() {
    return (
      <footer className="bg-yellow-300 border-t-4 border-amber-200 text-blue-900 py-6 shadow-xl">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-2">
          <p className="text-2xl font-bold tracking-wide">
            © 2025 - The Simpsons App
          </p>
  
          <p className="text-lg italic">
            ¡Gracias por visitar Springfield!
          </p>
  
          <img
            src="/footer.png"            
            alt="Simpsons"
            className="w-24 drop-shadow-lg"
          />
        </div>
      </footer>
    )
  }
  