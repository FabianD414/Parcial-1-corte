import React from "react";
import { profile } from "../assets/data.js";

const Profile = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <div className="bg-blue-700 text-white px-6 py-3 text-xl font-semibold">
        Perfil
      </div>
      <div className="p-6 flex items-start gap-6">
        {/* Foto */}
        <img
          src={profile.image}
          alt={profile.name}
          className="w-40 h-40 rounded-lg object-cover border-4 border-blue-500 shadow-md"
        />

        {/* Info */}
        <div>
          <h2 className="text-2xl font-bold mb-2">{profile.name}</h2>
          <p className="mb-2">
            <span className="bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full">
              {profile.profession ? profile.profession : "Sin profesión registrada"}
            </span>
          </p>
          <p className="text-gray-600 leading-relaxed mb-2">
            {profile.description}
          </p>
          <p className="text-sm text-gray-500 italic">
            Edad: {profile.age} años
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;


