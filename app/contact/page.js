"use client"
import { useState } from "react"

export default function Contact() {
  const [nom, setNom] = useState("")
  const [email, setEmail] = useState("")
  const [texte, setTexte] = useState("")
  const [statut, setStatut] = useState("")

  function handleSubmit() {
    if (nom === "") {
      setStatut("Le nom est obligatoire !")
      return
    } else if (email === "") {
      setStatut("L'email est obligatoire !")
      return
    } else if (texte === "") {
      setStatut("Le message est obligatoire !")
      return
    } else if (!email.includes("@")) {
      setStatut("Email invalide !")
      return
    }
    setStatut("Message envoyer avec succès")
  }

  return (
    <div className="min-h-screen bg-green-50">

      <div className="max-w-2xl mx-auto px-4 py-16">

        <h1 className="text-4xl font-bold text-green-800 mb-4">
          Contactez-nous
        </h1>

        <div 
        className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white text-gray-800 placeholder-gray-400"
        >
          <input
            type="text"
            placeholder="Votre nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />

          <input
            type="email"
            placeholder="Votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Ecrivez un message"
            value={texte}
            onChange={(e) => setTexte(e.target.value)}
          />
        </div>

        <button onClick={handleSubmit} 
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Envoyer
        </button>

        {statut && <p className="text-green-600 mt-2">{statut}</p>}

      </div>
      
    </div>
  )
}