import { Star } from "lucide-react";
import { Link } from "react-router-dom";

function ExpertCatagory() {
  return (
    <div>
      {/* Experts Section */}
      <section id="experts" className="px-10 py-16 bg-white text-black">
        <h2 className="text-3xl font-bold text-center mb-10 text-orange-500">
          Our Experts
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              role: "Counselor",
              img: "https://randomuser.me/api/portraits/women/45.jpg",
              desc: "Helping you overcome challenges with professional guidance.",
              rating: 4,
            },
            {
              role: "Advocate",
              img: "https://randomuser.me/api/portraits/men/46.jpg",
              desc: "Legal expert with years of experience in client support.",
              rating: 5,
            },
            ,
            {
              role: "Life Coach",
              img: "https://randomuser.me/api/portraits/women/47.jpg",
              desc: "Motivating and guiding you towards personal growth.",
              rating: 4,
            },
            {
              role: "Life Coach",
              img: "https://randomuser.me/api/portraits/women/47.jpg",
              desc: "Motivating and guiding you towards personal growth.",
              rating: 4,
            },
            {
              role: "Life Coach",
              img: "https://randomuser.me/api/portraits/women/47.jpg",
              desc: "Motivating and guiding you towards personal growth.",
              rating: 4,
            },
            {
              role: "Life Coach",
              img: "https://randomuser.me/api/portraits/women/47.jpg",
              desc: "Motivating and guiding you towards personal growth.",
              rating: 4,
            },
            {
              role: "Life Coach",
              img: "https://randomuser.me/api/portraits/women/47.jpg",
              desc: "Motivating and guiding you towards personal growth.",
              rating: 4,
            },
          ].map((expert, i) => (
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
                <Link to="/expert">
                  <button className="px-4 py-2 bg-orange-500 text-black rounded-lg hover:bg-orange-600">
                    EXPLORE
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ExpertCatagory;
