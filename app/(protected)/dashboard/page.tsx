import { currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

export default async function DashboardPage() {
  const user = await currentUser();

  return (
    <main className="min-h-screen bg-amber-50">
    
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <Link href="/" className="text-xl font-bold text-amber-700">🍽️ Le Gourmet</Link>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">
            Bonjour, <strong>{user?.firstName}</strong>
          </span>
          <UserButton />
        </div>
      </nav>

      
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Mon espace client
        </h1>
        <p className="text-gray-500 mb-10">
          Gérez vos réservations et commandes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow text-center hover:shadow-md transition">
            <div className="text-4xl mb-3">📅</div>
            <h3 className="font-semibold text-gray-700 text-lg">Réserver une table</h3>
            <p className="text-gray-400 text-sm mt-1">Choisissez votre date et heure</p>
            <Link
              href="/reservations/new"
              className="block mt-4 bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700 transition text-sm"
            >
              Nouvelle réservation
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow text-center hover:shadow-md transition">
            <div className="text-4xl mb-3">🗂️</div>
            <h3 className="font-semibold text-gray-700 text-lg">Mes réservations</h3>
            <p className="text-gray-400 text-sm mt-1">Voir l'historique</p>
            <Link
              href="/reservations"
              className="block mt-4 border border-amber-400 text-amber-700 py-2 rounded-lg hover:bg-amber-50 transition text-sm"
            >
              Voir mes réservations
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow text-center hover:shadow-md transition">
            <div className="text-4xl mb-3">👤</div>
            <h3 className="font-semibold text-gray-700 text-lg">Mon profil</h3>
            <p className="text-gray-400 text-sm mt-1">Modifier mes informations</p>
            <Link
              href="/profile"
              className="block mt-4 border border-amber-400 text-amber-700 py-2 rounded-lg hover:bg-amber-50 transition text-sm"
            >
              Voir mon profil
            </Link>
          </div>
        </div>

        <section className="mt-12 bg-white rounded-3xl p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Vos suggestions du jour</h2>
              <p className="text-gray-500">Découvrez 10 plats inspirés pour votre prochaine commande.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {[
              {
                name: "Poulet Rôti",
                description: "Un classique croustillant.",
                image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&h=600&fit=crop",
              },
              {
                name: "Ndolé Spécial",
                description: "Épices et saveurs locales.",
                image: "https://upload.wikimedia.org/wikipedia/commons/9/91/Ndol%C3%A8_%C3%A0_la_viande%2C_morue_et_crevettes.jpg"
              },
              {
                name: "Tilapia Grillé",
                description: "Fraîcheur du lac dans votre assiette.",
                image: "https://img.freepik.com/premium-photo/spicy-grilled-tilapia-with-banku-isolated-transparent-background_787273-46906.jpg?w=360"
              },
              {
                name: "Achard de Légumes",
                description: "Accompagnement acidulé et relevé.",
                image: "https://img.cuisineactuelle.fr/660x495/2018/09/25/i17223-achards-de-legumes.jpg "
              },
              {
                name: "Brochettes Maison",
                description: "Viande tendre et grillée.",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgY9Gzh53EF2XzhZH1KA7w5ls0bNePz57G4A&s"
              },
              {
                name: "taro",
                description: "Racine douce et nourrissante.",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR44Z5VqLAsmClf0kGjeKp5vacvM_Y_shLIQA&s"
              },
              {
                name: "Pâté Chaud",
                description: "Snack chaud et croustillant.",
                image: "https://www.lesepicesrient.fr/wp-content/uploads/2011/02/pate-croute3.jpg"
              },
              {
                name: "Salade César",
                description: "Fraîcheur légère et gourmande.",
                image: "https://images.ctfassets.net/1p5r6txvlxu4/5BoMaZHe0FFFqrZjUEhRih/ea104cc4f7442fa88e049e7cc0b48711/AdobeStock_157570276-2.jpeg?w=768&h=541&fm=webp&q=100&fit=fill&f=center"
              },
              {
                name: "Pizza Margherita",
                description: "Tomate, mozzarella, basilic.",
                image: "https://img.cuisineaz.com/660x495/2013/12/20/i18445-margherite.jpeg"
              },
              {
                name: "Burger Gourmet",
                description: "Un incontournable modernisé.",
                image: "https://thumbs.dreamstime.com/b/cuisine-moderne-et-classique-hamburger-frites-gourmet-concept-burger-diner-fare-torse-d%C3%A9licieux-%C3%A9l%C3%A9vation-restauration-rapide-314695292.jpg"
              }
            ].map((item) => (
              <div key={item.name} className="rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition">
                <div className="relative h-52 w-full">
                  <Image src={item.image} alt={item.name} fill className="object-cover" unoptimized />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-gray-800 text-lg">{item.name}</h3>
                  <p className="text-gray-500 text-sm mt-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}