'use client'
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-yellow-600 flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-lg shadow-2xl border border-gray-700 w-full max-w-md">
        <h1 className="text-4xl font-bold text-white mb-2 text-center">Hellas Verona</h1>
        <p className="text-gray-300 text-center mb-8">Portale Hostess</p>
        
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Login - Verifica che la app funziona!') }}>
          <input type="email" placeholder="marco@hellas.it" className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white" />
          <input type="password" placeholder="Password" className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white" />
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded">
            Accedi
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-900 border border-blue-700 rounded text-sm text-blue-100">
          <p className="font-bold mb-2">✅ APP FUNZIONANTE!</p>
          <p>Se vedi questa pagina, Vercel funziona.</p>
          <p className="mt-2 text-xs">Prossimo: collegare Supabase</p>
        </div>
      </div>
    </div>
  )
}
