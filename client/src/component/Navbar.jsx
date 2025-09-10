import { useState } from "react";
import {
  FiSearch,
  FiHeart,
  FiUser,
  FiShoppingCart,
  FiHome,
} from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [search, setSearch] = useState("");

  return (
    <nav className="w-full bg-orange-50 shadow-md px-6 py-4">
      {/* Desktop Layout */}
      <div className="hidden md:flex items-center justify-between">
        {/* Logo */}
        <Link to={"/"}>
          <div className="text-2xl font-bold text-black hover:text-orange-500 cursor-pointer">
            AdviseMe
          </div>
        </Link>

        {/* Search Bar */}
        <div className="flex items-center w-1/2 max-w-lg bg-gray-200 rounded-full px-4 py-2">
          <FiSearch className="text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search experts..."
            className="w-full bg-transparent outline-none px-2 text-black"
          />
        </div>

        {/* Right Menu */}
        <div className="flex items-center gap-6">
          <Link to={"/"}>
            <button className="text-black hover:text-orange-500 font-medium">
              Home
            </button>
          </Link>

          <Link to={"/login"}>
            <button className="text-black hover:text-orange-500 font-medium">
              Login
            </button>
          </Link>

          <Link to={"/subscription"}>
            <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition">
              Buy Subscription
            </button>
          </Link>

          <Link to={"/fav"}>
            <button className="text-black hover:text-orange-500 text-xl">
              <FiHeart />
            </button>
          </Link>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex flex-col md:hidden gap-4">
        {/* Logo */}
        <Link to={"/"}>
          <div className="text-2xl font-bold text-black text-center hover:text-orange-500 cursor-pointer">
            AdviseMe
          </div>
        </Link>

        {/* Bottom Menu */}
        <div className="flex justify-around items-center text-black text-xl">
          {/* Home */}
          <Link to={"/"}>
            <button className="hover:text-orange-500">
              <FiHome />
            </button>
          </Link>

          {/* Favorite */}
          <Link to={"/fav"}>
            <button className="hover:text-orange-500">
              <FiHeart />
            </button>
          </Link>

          {/* Subscription (Shopping cart icon) */}
          <Link to={"/subscription"}>
            <button className="hover:text-orange-500">
              <FiShoppingCart />
            </button>
          </Link>

          {/* Login (User icon) */}
          <Link to={"/login"}>
            <button className="hover:text-orange-500">
              <FiUser />
            </button>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex items-center w-full bg-gray-200 rounded-full px-4 py-2">
          <FiSearch className="text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search experts..."
            className="w-full bg-transparent outline-none px-2 text-black"
          />
        </div>
      </div>
    </nav>
  );
}
