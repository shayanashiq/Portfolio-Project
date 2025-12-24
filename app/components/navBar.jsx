'use client'
import { Phone, Menu } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/", active: true },
  { label: "Contact", href: "#contact" },
  { label: "Progress", href: "#progress" },
  { label: "Experience", href: "#experience" },
];

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed  top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/30">
      <div className="container mx-auto px-4 sm:px-5 md:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="font-script text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-foreground hover:text-primary transition-colors">
            HMF
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex text-lg lg:text-xl items-center gap-4 lg:gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`nav-link ${item.active ? "nav-link-active" : ""}  
                hover:border-b-2 hover:border-amber-700 transition-all duration-100`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu size={24} />
          </button>

          {/* Contact & Phone Button */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <span className="text-sm lg:text-md text-muted-foreground">
              +92 314 0747265
            </span>
            <div className="flex items-center gap-2 bg-slate-200 hover:bg-green-700 hover:text-white rounded-full">
              <button className="p-2 cursor-pointer rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <Phone size={18} />
              </button>
            </div>
          </div>

          {/* Mobile Phone Button */}
          {/* <div className="md:hidden flex items-center">
            <div className="flex items-center gap-2 bg-slate-200 hover:bg-green-700 hover:text-white rounded-full">
              <button className="p-2 cursor-pointer rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <Phone size={16} />
              </button>
            </div>
          </div> */}
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-3 pb-3 border-t border-border/30">
            <div className="flex flex-col space-y-3 pt-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`px-3 py-2 text-lg ${item.active ? "text-primary font-semibold" : "text-foreground"}  
                  hover:bg-slate-100 hover:text-secondary rounded-lg transition`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              {/* Mobile Phone Number */}
              <div className="px-3 py-2 text-sm text-muted-foreground flex gap-2 items-center">
                <div className="md:hidden flex items-center">
            <div className="flex items-center gap-2 bg-green-700 text-white rounded-full">
              <button className="p-2 cursor-pointer rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <Phone size={16} />
              </button>
            </div>
          </div>
                +92 314 0747265
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;