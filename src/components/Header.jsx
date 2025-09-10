import React from "react";

const Header = () => {
  return (
    <header className="bg-white shadow-md rounded-2xl mb-6 flex justify-between items-center px-6 py-3">
      {/* Logo + título */}
      <div className="flex items-center gap-2">
        <div className="bg-blue-700 text-white font-bold px-3 py-1 rounded-lg">
          CV
        </div>
        <h1 className="text-lg font-semibold text-gray-800">
          Examen React – Hoja de Vida
        </h1>
      </div>

      {/* Menú */}
      <nav className="text-sm text-gray-600 space-x-4">
        <span>Listas</span>
        <span>· Ternario</span>
        <span>· Lift</span>
        <span>· Drilling</span>
      </nav>
    </header>
  );
};

export default Header;
