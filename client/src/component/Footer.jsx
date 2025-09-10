import React from "react";
import { FiFacebook, FiTwitter, FiInstagram, FiMail } from "react-icons/fi";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <h3 className="text-xl font-bold text-orange-500 mb-4">AdviseMe</h3>
          <p className="text-gray-400 text-sm">
            AdviseMe connects you with professional experts. Get guidance on
            personal, legal, career, and other challenges anytime.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-orange-500 mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/" className="hover:text-orange-500">
                Home
              </Link>
            </li>
            <li>
              <Link to="/subscription" className="hover:text-orange-500">
                Buy Subscription
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-orange-500">
                Login
              </Link>
            </li>
            <li>
              <Link to="/fav" className="hover:text-orange-500">
                Favorites
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold text-orange-500 mb-4">
            Contact Us
          </h4>
          <p className="text-gray-400 text-sm mb-2">
            <FiMail className="inline mr-2" />
            support@adviseMe.com
          </p>
          <p className="text-gray-400 text-sm">+91 9876543210</p>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold text-orange-500 mb-4">
            Follow Us
          </h4>
          <div className="flex gap-4 text-white text-xl">
            <a href="#" className="hover:text-orange-500">
              <FiFacebook />
            </a>
            <a href="#" className="hover:text-orange-500">
              <FiTwitter />
            </a>
            <a href="#" className="hover:text-orange-500">
              <FiInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} AdviseMe. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
