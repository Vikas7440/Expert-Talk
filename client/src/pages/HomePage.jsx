import { Star } from "lucide-react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className=" text-black font-sans bg-white ">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20">
        {/* Left - Image */}
        <div className="md:w-1/2 mb-8 md:mb-0">
          <img
            src="./expert.jpg"
            alt="Expert Advice"
            className="rounded-2xl shadow-lg"
          />
        </div>
        {/* Right - Text */}
        <div className="md:w-1/2 md:pl-10 text-center md:text-left">
          <h1 className="text-4xl font-bold text-orange-500">
            Get Expert Advice Anytime
          </h1>
          <p className="text-lg text-gray-400 mb-6">
            Connect with counselors, advocates, and professionals to solve your
            problems. Get instant advice through chat, call, or video.
          </p>
          <button
            onClick={() => {
              const section = document.getElementById("experts");
              section?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-3 bg-orange-500 text-black font-semibold rounded-lg hover:bg-orange-600"
          >
            Talk to an Expert
          </button>
        </div>
      </section>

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

      {/* Feedback Section */}
      <section className="px-10 py-16 bg-gradient-to-t from-orange-300  to-white text-white">
        <h2 className="text-3xl font-bold text-center mb-10 text-orange-500">
          User Feedback
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Amit Verma",
              feedback:
                "The counselor really helped me handle stress better. Highly recommend!",
            },
            {
              name: "Priya Singh",
              feedback:
                "I got quick legal advice from the advocate. The chat feature is amazing.",
            },
            {
              name: "Rahul Mehta",
              feedback:
                "The life coach gave me a new perspective on my career growth. Very motivating!",
            },
            {
              name: "Rahul Mehta",
              feedback:
                "The life coach gave me a new perspective on my career growth. Very motivating!",
            },
            {
              name: "Rahul Mehta",
              feedback:
                "The life coach gave me a new perspective on my career growth. Very motivating!",
            },
            {
              name: "Rahul Mehta",
              feedback:
                "The life coach gave me a new perspective on my career growth. Very motivating!",
            },
          ].map((user, i) => (
            <div
              key={i}
              className="bg-white text-black rounded-xl shadow-md p-6"
            >
              <p className="text-gray-700 italic mb-4">“{user.feedback}”</p>
              <h4 className="font-semibold text-orange-500">{user.name}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
