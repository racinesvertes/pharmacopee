import Link from "next/link"

export default function PraticienPage({ params }) {
    const praticiens = [
        {
          nom: "amadou",
          label: "Amadou Koné",
          specialite: "Phytothérapie",
          region: "Côte d'Ivoire",
          experience: 15,
          plantes: ["Baobab", "Moringa", "Karité"]
        },
        {
          nom: "fatima",
          label: "Fatima Diallo",
          specialite: "Aromathérapie",
          region: "Sénégal",
          experience: 8,
          plantes: ["Neem", "Vétiver", "Citronnelle"]
        },
        {
          nom: "kofi",
          label: "Kofi Mensah",
          specialite: "Médecine traditionnelle",
          region: "Ghana",
          experience: 20,
          plantes: ["Baobab", "Gingembre", "Curcuma"]
        },
    ]

    const praticien = praticiens.find((p) => p.nom === params.nom)

    if (!praticien) {
        return <p>Praticien introuvable</p>
    }

    return (
        <div className="min-h-screen bg-green-50">

            <div className="max-w-2xl mx-auto px-4 py-16">

                <h1 className="text-4xl font-bold text-green-800 mb-4">
                    Praticien : {praticien.label}
                </h1>

                <p className="text-gray-800">
                    Spécialité : {praticien.specialite}
                </p>

                <p className="text-gray-800">
                    Région : {praticien.region}
                </p>

                <p className="text-gray-800">
                    Expérience : {praticien.experience}
                </p>
                <p className="text-gray-800 font-medium">Plantes utilisées :</p>
                <div className="flex flex-col gap-2">
                    {praticien.plantes.map((plantes) => (
                    <p key={plantes} className="text-green-800 ml-4">• {plantes}</p>
                 ))}
                </div>
                
                <Link href={`/praticiens`} 
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 mt-8 inline-block"
                >
                  Retour à la liste
                </Link>

            </div>
            
        </div>
    )
}