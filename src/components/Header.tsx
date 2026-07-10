"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  authorName: string;
  navigationLinks: Array<{
    label: string;
    path: string;
  }>;
}

export default function Header({ navigationLinks, authorName }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Determine active section based on scroll position
      const sections = navigationLinks
        .map((link) => link.path.replace("#", ""))
        .map((id) => document.getElementById(id))
        .filter(Boolean) as HTMLElement[];

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100) {
          setActiveSection(`#${section.id}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navigationLinks]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    e.preventDefault();
    const targetId = path.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed w-full z-50 py-6 ${isScrolled
        ? "2xl:px-0 px-4" : "px-4 md:px-0"}`}
    >
      <nav className={`max-w-7xl mx-auto transition-all duration-300 ${isScrolled
        ? "backdrop-blur-sm bg-slate-900/80 rounded-none md:rounded-full py-4"
        : "backdrop-blur-sm md:backdrop-blur-none bg-slate-900/80 md:bg-transparent 2xl:px-0 md:px-8 py-4 md:py-0"}`}>
        {/* Desktop Navigation */}
        <div className={`hidden md:flex items-center justify-between ${isScrolled
          ? "px-12"
          : ""}`}>
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="font-medium text-2xl text-slate-200 tracking-wide"
          >
            {authorName}
          </a>
          <div className="flex items-center space-x-12">
            {navigationLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className={`text-lg font-medium transition-colors duration-200 ${activeSection === link.path
                  ? "text-teal-400"
                  : "text-slate-300 hover:text-teal-400"
                  }`}
              >
                {link.label}
              </a>
            ))}
            <a
              className="text-lg font-medium text-teal-400 border border-teal-400 hover:scale-105 transition-all duration-200 rounded-full px-4 py-2"
              href="https://jmperezbu-cv.netlify.app/"
              target="_blank"
            >
              Resume
            </a>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-between items-center transition-all duration-300 px-8">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="font-medium text-xl text-slate-200 tracking-wide"
          >
            {authorName}
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-t-(--navy)">
            <nav className="flex flex-col space-y-3 px-8 mt-4">
              {navigationLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className={`text-base leading-9 font-medium ${activeSection === link.path
                    ? "text-teal-400"
                    : "text-slate-300 hover:text-teal-400"
                    }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                type="button"
                className="text-base text-center font-medium text-teal-400 border border-teal-400 hover:scale-105 transition-all duration-200 rounded-full mt-4 px-6 py-3"
                href="https://jmperezbu-cv.netlify.app/"
                target="_blank"
              >
                Resume
              </a>
            </nav>
          </div>
        )}
      </nav>
    </header>
  );
}
