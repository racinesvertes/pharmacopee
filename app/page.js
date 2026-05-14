import Link from "next/link"

export default function Page() {
  return (
    <div className="min-h-screen bg-green-50">
      <div className="max-w-2x1 mx-auto px-4 py-16">

        <h1 className="text-4xl font-bold text-green-800">
          Bienvenue sur Racines Vertes 🌿
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Découvrez les plantes médicinales africaines, 
          leurs vertus et bienfaits pour votre santé.
        </p>

        <Link 
        href="/plantes"
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Voir les plantes
        </Link>
      </div>
    </div>
  )
}