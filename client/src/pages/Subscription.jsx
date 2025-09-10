import React from "react";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

function Subscription() {
  const plans = [
    {
      name: "Monthly Plan",
      price: "₹499 / month",
      features: [
        "Premium Customer Service",
        "No Waiting Time",
        "Talk on Call (Unlimited Duration)",
        "24/7 Expert Support",
        "Chat History Access",
        "Cancel Anytime",
      ],
    },
    {
      name: "Yearly Plan",
      price: "₹4999 / year",
      features: [
        "All Monthly Features",
        "2 Months Free (Save ₹989)",
        "Priority Support Queue",
        "Exclusive Webinars with Experts",
        "Early Access to New Features",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-t  from-orange-300  to-white py-16 px-8">
      <h2 className="text-4xl font-bold text-center text-orange-500 mb-12">
        Choose Your Subscription
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <div
            key={i}
            className="bg-white text-black rounded-2xl shadow-xl p-8 flex flex-col items-center hover:scale-105 transition"
          >
            <h3 className="text-2xl font-bold text-orange-500 mb-2">
              {plan.name}
            </h3>
            <p className="text-xl font-semibold mb-6">{plan.price}</p>

            <ul className="space-y-3 mb-6 w-full">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="text-orange-500 w-5 h-5" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link to={"/payment-gateway"}>
              <button className="w-full py-3 p-2 bg-orange-500 text-black font-semibold rounded-lg hover:bg-orange-600 transition">
                Buy Now
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Subscription;
