import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
} from "lucide-react";
import MobileMenu from "./MobileMenu";
import logo from "../assets/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const portfolioProjects = [
    {
      id: 1,
      title: "Aki Apartment Cambridge",
      image:
        "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      id: 2,
      title: "Aki Studio Builds",
      image:
        "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      id: 3,
      title: "Housing Block Aki Building",
      image:
        "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      id: 4,
      title: "Aki Pavilion Design Interiors",
      image:
        "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      id: 5,
      title: "Global Aki Terfa",
      image:
        "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      id: 6,
      title: "Oasis Terraces Aki Projects",
      image:
        "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
  ];

  const navItems = [
    {
      name: "Home",
      path: "/",
      hasDropdown: false,
    },
    {
      name: "Services",
      path: "/services",
      hasDropdown: true,
      dropdownItems: [
        { name: "Interior Design", path: "/services#interior" },
        { name: "Exterior Design", path: "/exterior-design" },
        { name: "Custom Design", path: "/services#custom" },
        { name: "Concept Planning", path: "/concept-planning" },
        { name: "Project Management", path: "/services#management" },
      ],
    },
    {
      name: "About",
      path: "/about",
      hasDropdown: true,
      dropdownItems: [
        { name: "Our Story", path: "/about" },
        { name: "Team", path: "/team" },
      ],
    },
    {
      name: "Portfolio",
      path: "/portfolio",
      hasDropdown: false,
    },
    {
      name: "Blog",
      path: "/blog",
      hasDropdown: false,
    },
    {
      name: "Contact",
      path: "/contact",
      hasDropdown: false,
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logo} alt="logo" className="w-12 h-16" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.path}
                  className={`flex items-center space-x-1 text-sm font-medium tracking-wider uppercase transition-colors duration-200 ${
                    isScrolled
                      ? "text-gray-700 hover:text-black"
                      : "text-white hover:text-gray-200"
                  } ${location.pathname === item.path ? "text-black" : ""}`}
                >
                  <span
                    className={`${isScrolled ? "text-black" : "text-black"}`}
                  >
                    {item.name}
                  </span>
                  {item.hasDropdown && (
                    <ChevronDown
                      size={14}
                      className={`${isScrolled ? "text-black" : "text-black"}`}
                    />
                  )}

                  <span
                    className={`absolute left-0 -bottom-1 h-[1px] bg-black transition-all duration-300
      ${
        location.pathname === item.path || activeDropdown === item.name
          ? "w-1/2 opacity-100"
          : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
      }`}
                  />
                </Link>

                {/* Dropdown Menu */}
                {item.hasDropdown && item.dropdownItems && (
                  <div
                    className={`absolute top-full left-0 mt-2 w-56 bg-white shadow-lg border transition-all duration-200 ${
                      activeDropdown === item.name
                        ? "opacity-100 visible"
                        : "opacity-0 invisible"
                    }`}
                  >
                    <div className="py-2">
                      {item.dropdownItems.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          to={dropdownItem.path}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Side Menu Button */}
            <div className="hidden lg:flex items-center ml-8">
              <button
                onClick={() => setIsSideMenuOpen(true)}
                className={`p-2 transition-colors duration-200 ${
                  isScrolled
                    ? "text-black hover:text-gray-600"
                    : "text-black hover:text-gray-800"
                }`}
              >
                <div className="flex flex-col space-y-1 group cursor-pointer">
                  <span className="w-8 h-0.5 bg-current transition-all duration-300"></span>
                  <span className="w-6 h-0.5 bg-current transition-all duration-300 group-hover:w-8"></span>
                  <span className="w-4 h-0.5 bg-current transition-all duration-300 group-hover:w-8"></span>
                </div>
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 ${
              isScrolled ? "text-black" : "text-white"
            }`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Side Header Menu */}
      <div
        className={`fixed inset-0 z-50 ${
          isSideMenuOpen ? "visible" : "invisible"
        }`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-300 ${
            isSideMenuOpen ? "opacity-50" : "opacity-0"
          }`}
          onClick={() => setIsSideMenuOpen(false)}
        ></div>

        {/* Side Menu Panel */}
        <div
          className={`absolute top-0  right-0 h-full w-96 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
            isSideMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsSideMenuOpen(false)}
            className="absolute top-6 right-6 text-gray-600 hover:text-black transition-colors duration-200"
          >
            <X size={24} />
          </button>

          {/* Side Menu Content */}
          <div className="p-8 pt-16 h-full overflow-y-auto">
            {/* Logo */}
            <div className="mb-8">
              <img src={logo} alt="logo" className="w-12 h-16" />
            </div>

            {/* Description */}
            <div className="mb-8">
              <p className="text-gray-600 leading-relaxed text-sm">
                VEEH Architecture is a New-York-based studio practice focused on
                modern design, interiors and landscapes. From our inception in
                2007, we have delivered exceptional public. As a full-service
                firm.
              </p>
            </div>

            {/* Recent Portfolio */}
            <div className="mb-8">
              <div className="grid grid-cols-3 gap-2">
                {portfolioProjects.map((project) => (
                  <Link
                    key={project.id}
                    to="/portfolio"
                    className="group relative overflow-hidden aspect-square"
                    onClick={() => setIsSideMenuOpen(false)}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                      <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-4 h-4 border border-white"></div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="mb-8 space-y-4">
              <div>
                <p className="text-gray-500 text-sm">2334 Peterson Street</p>
                <p className="text-gray-500 text-sm">Kingston UK London</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">T. +44 1123-2234-21</p>
                <p className="text-gray-500 text-sm">E. info@VEEH.com</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-black transition-colors duration-200"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-black transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-black transition-colors duration-200"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-black transition-colors duration-200"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
