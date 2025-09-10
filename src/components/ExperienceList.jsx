import React from "react";
import { experiences } from "../assets/data.js";
import ExperienceItem from "./ExperienceItem.jsx";

const ExperienceList = ({ selectedId, onSelectExperience }) => {
  return (
  <div className="bg-white rounded-2xl shadow-md overflow-hidden">
    <div className="bg-blue-700 text-white px-6 py-3 flex justify-between items-center">
      <h2 className="text-lg font-semibold">Experiencia</h2>
      <span className="text-sm opacity-80">
        Selecciona una experiencia para ver el resumen
      </span>
    </div>
    <div className="p-6 space-y-4">
      {experiences.map((exp) => (
        <ExperienceItem
          key={exp.id}
          exp={exp}
          selectedId={selectedId}
          onSelectExperience={onSelectExperience}
        />
      ))}
    </div>
  </div>
);
};

export default ExperienceList;
