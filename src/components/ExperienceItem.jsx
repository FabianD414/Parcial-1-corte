import React from "react";

const ExperienceItem = ({ exp, selectedId, onSelectExperience }) => {
  const isSelected = selectedId === exp.id;

  return (
   <div
  className={`flex justify-between items-center border rounded-xl p-4 shadow-sm transition 
    ${isSelected ? "bg-blue-50 border-blue-400" : "bg-white border-gray-200"}`}
>
  <div>
    <h3 className="text-lg font-semibold">{exp.title}</h3>
    <p className="text-sm text-gray-600">{exp.company}</p>
    <p className="text-xs text-gray-500">{exp.period}</p>
  </div>
  <button
    onClick={() => onSelectExperience(exp.id)}
    className="px-4 py-1 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-500"
  >
    {isSelected ? "Quitar" : "Seleccionar"}
  </button>
</div>
  );
};

export default ExperienceItem;
