"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

export default function Plantes() {
  const [plantes, setPlantes] = useState([])
  const [recherche, setRecherche] = useState("")
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    async function recupererPlantes() {
      const { data, error } = await supabase
        .from("plantes")
        .select("*")

      if (error) {
        console.log("Erreur :", error)
        return
      }

      setPlantes(data)
      setChargement(false)
    }

    recupererPlantes()
  }, [])

  const plantesFiltrees = plantes.filter((plante) =>
    plante.label.toLowerCase().includes(recherche.toLowerCase())
  )

  if (chargement) {
    return <p className="text-green-800 p-8">Chargement des plantes...</p>
  }

  return (
    <div className="min-h-screen bg-green-50">
      <div className="max-w-2xl mx-auto px-4 py-16">

        <h1 className="text-4xl font-bold text-green-800 mb-4">
          Nos plantes médicinales
        </h1>

        <input
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 placeholder-gray-400 bg-white text-gray-800"
          type="text"
          placeholder="Rechercher une plante"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <p className="text-gray-500 mb-4">
          Nombre de plantes : {plantesFiltrees.length}
        </p>

        <div className="flex flex-col gap-4">
          {plantesFiltrees.map((plante) => (
            <Link
              key={plante.id}
              href={`/plantes/${plante.nom}`}
              className="bg-white rounded-lg p-4 shadow-sm border border-green-100 text-green-800 font-medium hover:bg-green-50 block"
            >
              {plante.label} : {plante.region}
            </Link>
          ))}
        </div>

      </div>
    </div>
  )
}