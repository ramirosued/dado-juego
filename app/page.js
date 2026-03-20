"use client";
import { useState } from "react";

export default function Home() {
  const [numero, setNumero] = useState(null);
  const [texto, setTexto] = useState("Tirar dado");

  const tirarDado = () => {
    setNumero(null);

    setTexto("3");
    setTimeout(() => {
      setTexto("2");
    }, 1000);

    setTimeout(() => {
      setTexto("1");
    }, 2000);

    setTimeout(() => {
      const random = Math.floor(Math.random() * 6) + 1;
      setNumero(random);
      setTexto("Tirar dado");
    }, 3000);
  };

  return (
    <div>
      <h1>Tira el dado 🎲</h1>

      <button className="boton" onClick={tirarDado}>
        {texto}
      </button>

      {numero && <h2>Salió el número {numero}</h2>}
    </div>
  );
}