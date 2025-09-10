import React, { useState } from "react";
import { Star, X } from "lucide-react";
import { FiHeart } from "react-icons/fi";

function Favorite_Expert() {
  const [selectedExpert, setSelectedExpert] = useState(null);

  const experts = [
    {
      role: "Counselor",
      name: "Dr. Sarah Johnson",
      age: 34,
      expertise: "Mental Health, Stress Management",
      experience: "10+ years",
      img: "https://randomuser.me/api/portraits/women/45.jpg",
      desc: "Helping you overcome challenges with professional guidance.",
      rating: 4,
      bio: "Dr. Sarah has been working with individuals and families for over a decade, focusing on personal growth, stress management, and emotional resilience.",
    },
    {
      role: "Advocate",
      name: "John Doe",
      age: 40,
      expertise: "Criminal & Civil Law",
      experience: "15 years",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      desc: "Expert legal guidance to help you with your concerns.",
      rating: 5,
      bio: "John specializes in both criminal and civil law, helping clients with strong representation and trusted advice.",
    },
  ];

  return (
    <div>
      {/* Experts Section */}
      <section id="experts" className="px-10 py-16 bg-white text-black">
        <h2 className="text-3xl font-bold text-center mb-10 text-orange-500">
          Our Experts
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {experts.map((expert, i) => (
            <div
              key={i}
              className="bg-white text-black rounded-xl shadow-lg p-6 flex flex-col items-center"
            >
              <img
                src={expert.img}
                alt={expert.role}
                className="w-24 h-24 rounded-full mb-4 border-4 border-orange-500"
              />
              <h3 className="text-xl font-semibold text-black mb-2">
                {expert.role}
              </h3>
              <div className="flex mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className={`w-5 h-5 ${
                      j < expert.rating
                        ? "text-orange-400 fill-orange-400"
                        : "text-gray-400"
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-400 text-sm mb-4 text-center">
                {expert.desc}
              </p>
              <div className="flex gap-3">
                <button
                  className="px-4 py-2 bg-orange-500 text-black rounded-lg hover:bg-orange-600"
                  onClick={() => setSelectedExpert(expert)}
                >
                  View Profile
                </button>
                <button className="px-4 py-2 border border-orange-500 text-orange-400 rounded-lg hover:bg-orange-600 hover:text-black">
                  Chat Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal for Profile */}
      {selectedExpert && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
          <div className="bg-white text-black rounded-xl shadow-2xl w-[90%] max-w-lg p-6 relative">
            {/* Close Button */}
            <button
              className="absolute top-3 left-3 text-gray-600 hover:text-orange-500"
              onClick={() => setSelectedExpert(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Profile Info */}
            <div className="flex flex-col items-center">
              <img
                src={selectedExpert.img}
                alt={selectedExpert.name}
                className="w-28 h-28 rounded-full border-4 border-orange-500 mb-4"
              />
              <h3 className="text-2xl font-bold mb-2">{selectedExpert.name}</h3>
              <div className="flex mb-2">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className={`w-5 h-5 ${
                      j < selectedExpert.rating
                        ? "text-orange-400 fill-orange-400"
                        : "text-gray-400"
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-600 mb-1">
                <b>Age:</b> {selectedExpert.age}
              </p>
              <p className="text-gray-600 mb-1">
                <b>Expertise:</b> {selectedExpert.expertise}
              </p>
              <p className="text-gray-600 mb-1">
                <b>Experience:</b> {selectedExpert.experience}
              </p>
              <p className="text-gray-500 text-center mt-3 mb-4">
                {selectedExpert.bio}
              </p>
              <div className="flex gap-3">
                <button
                  className="px-4 py-2 bg-orange-500 text-black rounded-lg hover:bg-orange-600"
                  onClick={() => setSelectedExpert(expert)}
                >
                  Chat Now
                </button>
                <button className=" flex gap-3 px-4 py-2 border border-orange-500 text-orange-400 rounded-lg hover:bg-orange-600 hover:text-black">
                  Add to Favroite
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Favorite_Expert;
