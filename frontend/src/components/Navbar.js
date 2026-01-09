// components/Navbar.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/_context/AuthProvider";
import Link from "next/link";

export default function Navbar() {
  const { authenticated, authloading, setAuthenticated } = useAuth();
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


  const handleLogout = async()=>{
    const res = await fetch(`http://localhost:8080/auth/logout`,{
      credentials:'include'
    })
    const data = await res.json();
    if(!res.ok){
      alert(data.message || "logout failed.")
    }else{
      alert(data.message)
      setAuthenticated(false);
    }
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Left: Logo / Title */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              {/* Optional: Simple logo icon (using emoji or SVG) */}
              <span className="text-xl md:text-2xl font-bold text-gray-900">
                Track My Money
              </span>
            </Link>
          </div>

          {/* Right: Desktop Login Button */}
          <div className="hidden md:flex items-center">
            {!authloading && authenticated ? (
              <button
                onClick={handleLogout}
                className="px-6 py-3 text-base font-medium text-white bg-red-600 rounded-lg
                 hover:bg-red-700 transition duration-200 shadow-md hover:shadow-lg"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/auth"
                className="px-6 py-3 text-base font-medium text-white bg-indigo-600 rounded-lg
                 hover:bg-indigo-700 transition duration-200 shadow-md hover:shadow-lg"
              >
                Login
              </Link>
            )}

          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
              aria-label="Toggle menu"
            >
              {/* Hamburger Icon */}
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 pt-4 pb-6 space-y-3">
            <Link
              href="/auth"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center px-6 py-3 text-lg font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition shadow-md"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}