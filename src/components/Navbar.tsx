import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Flame } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const navRef = useRef(null);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Clients", path: "/clients" },
    { name: "Contact", path: "/contact" },
  ];

  // Adjust body padding to avoid content hiding behind navbar
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const setBodyPadding = () => {
      const height = el.offsetHeight || 80;
      const prev = document.body.style.paddingTop;
      document.body.style.paddingTop = `${height}px`;
      return () => {
        document.body.style.paddingTop = prev;
      };
    };
    const cleanup = setBodyPadding();

    const onResize = () => {
      document.body.style.paddingTop = `${el.offsetHeight}px`;
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      if (typeof cleanup === "function") cleanup();
    };
  }, []);

  // Handle Home navigation even when already on "/"
  const handleHomeClick = () => {
    if (location.pathname === "/") {
      navigate(0); // reload same page to trigger re-animation
    } else {
      navigate("/");
    }
    setIsOpen(false);
  };

  const navContent = (
    <nav
      ref={navRef}
      className="fixed inset-x-0 top-0 z-[9999] bg-slate-900/95 backdrop-blur-md shadow-2xl transition-all duration-300"
      style={{ WebkitBackdropFilter: "blur(6px)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* LOGO */}
          <Link to="/" className="flex items-center space-x-3" onClick={() => setIsOpen(false)}>
            <motion.div
              whileHover={{
                rotateY: 20,
                rotateX: 5,
                scale: 1.15,
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
              }}
              transition={{ type: "spring", stiffness: 250, damping: 15 }}
              className="bg-blue-600 p-2 rounded-lg shadow-lg"
            >
              <Flame className="h-8 w-8 text-white" />
            </motion.div>

            <motion.div
              whileHover={{ rotateY: 10, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <h1 className="text-white font-bold text-xl">Feton Alkalej</h1>
              <p className="text-gray-300 text-xs">Contracting Ltd.</p>
            </motion.div>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) =>
              link.name === "Home" ? (
                <motion.div
                  key={link.path}
                  whileHover={{
                    scale: 1.1,
                    rotateY: 15,
                    rotateX: 2,
                    textShadow: "0 0 10px rgba(59,130,246,0.7)",
                  }}
                  transition={{ type: "spring", stiffness: 250 }}
                >
                  <button
                    onClick={handleHomeClick}
                    className={`text-sm font-medium transition-colors duration-300 ${
                      location.pathname === "/" ? "text-blue-400" : "text-white hover:text-blue-300"
                    }`}
                  >
                    {link.name}
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={link.path}
                  whileHover={{
                    scale: 1.1,
                    rotateY: 15,
                    rotateX: 2,
                    textShadow: "0 0 10px rgba(59,130,246,0.7)",
                  }}
                  transition={{ type: "spring", stiffness: 250 }}
                >
                  <Link
                    to={link.path}
                    className={`text-sm font-medium transition-colors duration-300 ${
                      location.pathname === link.path
                        ? "text-blue-400"
                        : "text-white hover:text-blue-300"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              )
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-slate-900/95 backdrop-blur-md shadow-inner"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) =>
                link.name === "Home" ? (
                  <motion.div
                    key={link.path}
                    whileHover={{
                      scale: 1.05,
                      rotateY: 10,
                      textShadow: "0 0 8px rgba(59,130,246,0.6)",
                    }}
                    transition={{ type: "spring", stiffness: 250 }}
                  >
                    <button
                      onClick={handleHomeClick}
                      className={`block py-2 text-sm font-medium transition-colors duration-300 ${
                        location.pathname === "/"
                          ? "text-blue-400"
                          : "text-white hover:text-blue-300"
                      }`}
                    >
                      {link.name}
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={link.path}
                    whileHover={{
                      scale: 1.05,
                      rotateY: 10,
                      textShadow: "0 0 8px rgba(59,130,246,0.6)",
                    }}
                    transition={{ type: "spring", stiffness: 250 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`block py-2 text-sm font-medium transition-colors duration-300 ${
                        location.pathname === link.path
                          ? "text-blue-400"
                          : "text-white hover:text-blue-300"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );

  // Render to body (portal)
  if (typeof document === "undefined") return null;
  return createPortal(navContent, document.body);
}
