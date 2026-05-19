"use client";

import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  const form = useRef<HTMLFormElement>(null);

  
  useEffect(() => {
    const savedEmail = localStorage.getItem("email");
    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    
    localStorage.setItem("email", email);

    if (!form.current) return;

    emailjs
      .sendForm(
        "service_s9l3jql",
        "template_cdram8q",
        form.current,
        "VtHY07drRgHgZ_M5-"
      )
      .then(
        () => {
          setSuccess(true);
          form.current?.reset();
          setPassword("");
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3NW58Le2hOdNkZ9cnSloAMKM1TVRZJ-f2hg&s"

          alt="Login Icon"
          className="w-50 h-50 mx-auto mb-4"
        />

        <h1 className="text-2xl font-bold mb-4 text-center">
          contact us
        </h1>

        
        <form ref={form} onSubmit={handleLogin} className="space-y-4">

          <input
            type="email"
            name="user_email"
            placeholder="Votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
            autoComplete="email"
            required
          />

          <input
            type="password"
            name="user_password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 rounded"
            autoComplete="current-password"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded"
          >
            Connexion
          </button>
        </form>

        {success && (
          <div className="mt-4 p-3 bg-green-100 text-green-700 rounded">
           Connexion réussie + Email envoyé !
          </div>
        )}

      </div>
    </div>
  );
}