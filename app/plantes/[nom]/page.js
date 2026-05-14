"use client"
import { useState, useEffect, use } from "react"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

export default function PlantePage({ params }) {
  const { nom } = use(params)

  const [plante, setPlante] = useState(null)
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    async function recupererPlante() {
      const { data, error } = await supabase
        .from("plantes")
        .select("*")
        .eq("nom", nom)
        .single()

      if (error) {
        console.log("Erreur :", error)
        setChargement(false)
        return
      }

      setPlante(data)
      setChargement(false)
    }

    recupererPlante()
  }, [nom])

  if (chargement) {
    return <p className="text-green-800 p-8">Chargement...</p>
  }

  if (!plante) {
    return <p className="text-red-600 p-8">Plante introuvable</p>
  }

  return (
    <div className="min-h-screen bg-green-50">
      <div className="max-w-2xl mx-auto px-4 py-16">

        <h1 className="text-4xl font-bold text-green-800 mb-4">
          {plante.label}
        </h1>

        <p className="text-gray-800 mb-2">Région : {plante.region}</p>

        <p className="text-gray-800 mb-2">
          Statut : {plante.medicinale ? "Médicinale" : "Non médicinale"}
        </p>

        <p className="text-gray-800 mb-6">
          Description : {plante.description}
        </p>
        
        <div className="mb-6">
          <p className="text-gray-800 font-medium mb-2">Bienfaits :</p>
          <div className="flex flex-col gap-2">
            {plante.bienfaits && plante.bienfaits.map((bienfait) => (
              <p key={bienfait} className="bg-white rounded-lg p-3 shadow-sm border border-green-100 text-green-800">
                • {bienfait}
              </p>
            ))}
          </div>
        </div>

        <Link
          href="/plantes"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 inline-block mt-4"
        >
          Retour à la liste
        </Link>

      </div>
    </div>
  )
}