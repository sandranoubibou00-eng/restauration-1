"use client";

import { useState } from "react";

export default function ReservationPage() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  // On garde les infos envoyées
  const [reservation, setReservation] = useState({
    nom: "",
    email: "",
  });

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();

    
    setReservation({
      nom,
      email,
    });

    
    setSuccess(true);

    
    setNom("");
    setEmail("");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4">
        Réservation de Table
      </h1>

      {/* FORMULAIRE */}
      <form onSubmit={handleReservation} className="space-y-4">
        <input
          type="text"
          placeholder="Votre nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="email"
          placeholder="Votre email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="bg-orange-500 text-white px-4 py-2 rounded w-full"
        >
          Réserver la table
        </button>
      </form>

      
      {success && (
        <div className="mt-4 p-4 bg-green-100 border border-green-500 rounded">
          <h2 className="font-bold text-green-700">
             Réservation confirmée
          </h2>

          <p>
            Merci <strong>{reservation.nom}</strong>, votre réservation est bien enregistrée.
          </p>

          <p>
             Email de confirmation envoyé à : <strong>{reservation.email}</strong>
          </p>
        </div>
      )}
    </div>
  );
}