import React, { useState } from "react";
import { education } from "../assets/data.js";

const EducationList = () => {
  const [show, setShow] = useState(true);

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden mt-6">
      {/* Header solo con el título */}
      <div className="bg-blue-600 text-white px-6 py-3">
        <h2 className="text-lg font-semibold">Educación</h2>
      </div>

      {/* Total y botón fuera de la barra azul */}
      <div className="flex justify-between items-center px-6 py-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-700 font-medium">Total:</span>
          <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {education.length}
          </span>
        </div>
        <button
          onClick={() => setShow(!show)}
          className="text-sm bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-500"
        >
          {show ? "Ocultar" : "Mostrar"}
        </button>
      </div>

      {/* Lista de items */}
      {show && (
        <ul className="p-6 space-y-3">
          {education.map((ed) => (
            <li
              key={ed.id}
              className="flex justify-between items-center border rounded-lg p-3 bg-gray-50 hover:bg-gray-100"
            >
              {/* Info izquierda */}
              <div>
                <p className="font-semibold">{ed.degree}</p>
                <p className="text-sm text-gray-600">{ed.institution}</p>
                <p className="text-xs text-gray-500">{ed.period}</p>
              </div>
              {/* Texto derecha */}
              <span className="text-xs font-semibold text-gray-500 uppercase">
                Formación
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EducationList;
