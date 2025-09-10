import React, { useState } from "react";

function Payment() {
  const [method, setMethod] = useState("card");

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-black py-16 px-6 flex justify-center">
      <div className="bg-white text-black rounded-2xl shadow-xl w-full max-w-3xl p-8">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-orange-500 mb-6">
          Complete Your Payment
        </h2>

        {/* Amount */}
        <p className="text-center text-lg mb-8 text-gray-600">
          You are purchasing:{" "}
          <span className="font-semibold text-black">Yearly Subscription</span>{" "}
          <br />
          <span className="text-orange-500 font-bold text-xl">₹4999</span>
        </p>

        {/* Payment Methods */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Select Payment Method</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "card", label: "Credit / Debit Card" },
              { id: "upi", label: "UPI" },
              { id: "netbanking", label: "Net Banking" },
              { id: "wallet", label: "Wallets" },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setMethod(opt.id)}
                className={`border rounded-lg px-4 py-3 text-sm font-medium transition ${
                  method === opt.id
                    ? "border-orange-500 bg-orange-50 text-orange-600"
                    : "border-gray-300 hover:border-orange-400"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Payment Form */}
        <div className="mb-8">
          {method === "card" && (
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Card Number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Expiry (MM/YY)"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <input
                type="text"
                placeholder="Card Holder Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
              />
            </div>
          )}

          {method === "upi" && (
            <div>
              <input
                type="text"
                placeholder="Enter UPI ID (e.g. username@upi)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
              />
            </div>
          )}

          {method === "netbanking" && (
            <div>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400">
                <option>Select Bank</option>
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>SBI</option>
                <option>Axis Bank</option>
              </select>
            </div>
          )}

          {method === "wallet" && (
            <div className="grid grid-cols-2 gap-4">
              {["Paytm", "PhonePe", "Google Pay", "Amazon Pay"].map((w) => (
                <button
                  key={w}
                  className="border border-gray-300 rounded-lg py-3 hover:border-orange-400"
                >
                  {w}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pay Now Button */}
        <button className="w-full py-3 bg-orange-500 text-black font-semibold rounded-lg hover:bg-orange-600 transition">
          Pay Now
        </button>

        {/* Back to Subscription */}
        <p className="text-center mt-4 text-sm text-gray-600">
          <a href="/subscription" className="hover:text-orange-500">
            ← Back to Plans
          </a>
        </p>
      </div>
    </div>
  );
}

export default Payment;
