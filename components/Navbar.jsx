"use client";
import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 fixed w-full z-50 top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
            >
              MyVlog
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-4">
            <Link
              href="/"
              className="text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:text-blue-600 hover:font-bold transition-colors"
            >
              Home
            </Link>
            <Link
              href="/features"
              className="text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:text-blue-600 hover:font-bold transition-colors"
            >
              Features
            </Link>
            <Link
              href="/pricing"
              className="text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:text-blue-600 hover:font-bold transition-colors"
            >
              Pricing
            </Link>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <details className="relative">
              <summary className="cursor-pointer px-3 py-2 rounded-md bg-gray-100 text-gray-800 hover:text-blue-600 hover:font-bold transition-colors">
                Menu
              </summary>
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg z-10">
                <Link
                  href="/"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600 hover:font-bold transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/features"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600 hover:font-bold transition-colors"
                >
                  Features
                </Link>
                <Link
                  href="/pricing"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600 hover:font-bold transition-colors"
                >
                  Pricing
                </Link>
              </div>
            </details>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
