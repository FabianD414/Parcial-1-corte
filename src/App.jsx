import React, { useState } from "react";
import Header from "./components/Header.jsx";
import Profile from "./components/Profile.jsx";
import ExperienceList from "./components/ExperienceList.jsx";
import EducationList from "./components/EducationList.jsx";
import { experiences } from "./assets/data.js";

function App() {
  const [selectedId, setSelectedId] = useState(null);

  const handleSelectExperience = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const selectedExp = experiences.find((exp) => exp.id === selectedId);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <Header />

        {/* Perfil */}
        <Profile />

        {/* Experiencias */}
        <ExperienceList
          selectedId={selectedId}
          onSelectExperience={handleSelectExperience}
        />

        {/* Resumen */}
        <div className="bg-gray-50 border rounded-2xl p-6 shadow-inner">
          <h2 className="text-lg font-bold mb-2 text-blue-700">Resumen</h2>
          {selectedExp ? (
            <div>
              <p className="font-semibold">{selectedExp.title}</p>
              <p className="text-gray-600">{selectedExp.company}</p>
              <p className="text-sm text-gray-500">{selectedExp.period}</p>
              <p className="mt-2 text-gray-700">{selectedExp.description}</p>
            </div>
          ) : (
            <p className="text-gray-500 italic">No hay experiencia seleccionada.</p>
          )}
        </div>

        {/* Educación */}
        <EducationList />

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm mt-10">
          © 2025 – React Exam – Tailwind Design Pass
        </footer>
      </div>
    </div>
  );
}

export default App;



