import Link from "next/link"

export default function Praticiens() {
    const praticiens = [
        {id:1, nom: "amadou", label: "Amadou Koné", specialite: "Phytothérapie", region: "Côte d'Ivoire", experience: 15, plantes: ["Baobab", "Moringa", "Karité"]},
        {id:2, nom: "fatima", label: "Fatima Diallo", specialite: "Aromathérapie", region: "Sénégal", experience: 8, plantes: ["Neem", "Vétiver", "Citronnelle"]},
        {id:3, nom: "kofi", label: "Kofi Mensah", specialite: "Médecine traditinnelle", region: "Ghana", experience: 20, plantes: ["Moringa", "Gimgembre", "Curcuma"]},
    ]

    return (
        <div className="min-h-screen bg-green-50">

            <div className="max-w-2xl mx-auto px-4 py-16">

                <h1 className="text-4xl font-bold text-green-800 mb-4">
                    Praticiens
                </h1>

                <div className="flex flex-col gap-4">

                    {praticiens.map((praticien) => (
                  <div key={praticien.id}>
                    <Link href={`/praticiens/${praticien.nom}`}
                    className="bg-white rounded-lg p-4 shadow-sm border border-green-100 text-green-800 font-medium hover:bg-green-50 block"
                    >
                      {praticien.label} - {praticien.specialite}
                    </Link>
                  </div>
                 ))}
                 
                </div>
                
            </div>
            
        </div>
    )
}