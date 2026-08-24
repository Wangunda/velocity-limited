import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Plus } from "lucide-react";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [healthOpen, setHealthOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Insights", path: "/insights" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const healthSubsectors = [
    { name: "Equipment", path: "/health-resources/equipment" },
    { name: "Infrastructure", path: "/health-resources/infrastructure" },
    { name: "Training", path: "/health-resources/training" },
    { name: "Planning", path: "/health-resources/planning" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      {/* Top bar with social icons */}
      <div className="bg-primary text-primary-foreground">
        <div className="container-custom flex justify-between items-center py-2 text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:+254720604003" className="hidden md:flex items-center gap-1 hover:opacity-80 transition-opacity">
              <span>+254 720 604 003</span>
            </a>
            <a href="mailto:info@velocityprojectmanagement.com" className="hidden md:flex items-center gap-1 hover:opacity-80 transition-opacity">
              <span>info@velocityprojectmanagement.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Velocity Project Management Limited" className="h-14 w-auto object-contain" />
            <div className="hidden lg:block">
              <span className="font-heading font-bold text-lg text-foreground leading-tight block">
                VELOCITY PROJECT
              </span>
              <span className="font-heading font-bold text-lg text-foreground leading-tight block">
                MANAGEMENT LIMITED
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                <Link
                  to={link.path}
                  className={`font-medium transition-colors duration-200 link-underline ${
                    isActive(link.path) ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>

                {/* Insert Sectors immediately AFTER Services */}
                {link.name === "Services" && (
                  <div
                    className="relative inline-block ml-8"
                    onMouseEnter={() => setSectorsOpen(true)}
                    onMouseLeave={() => {
                      setSectorsOpen(false);
                      setHealthOpen(false);
                    }}
                  >
                    <button className="flex items-center gap-1 font-medium text-foreground hover:text-primary transition-colors duration-200">
                      Sectors
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          sectorsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {sectorsOpen && (
                      <div className="absolute top-full left-0 pt-2 animate-fade-in">
                        <div className="bg-background border border-border rounded-lg shadow-velocity-lg min-w-[200px] py-2">
                          {/* Minerals Link 
                          <Link
                            to="/minerals"
                            className="block px-4 py-2 text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                          >
                            Minerals
                          </Link>
                          */}

                          {/* Health Resources with sub-dropdown */}
                          <div
                            className="relative"
                            onMouseEnter={() => setHealthOpen(true)}
                            onMouseLeave={() => setHealthOpen(false)}
                          >
                            <button className="w-full flex items-center justify-between px-4 py-2 text-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                              <span>Health Resources</span>
                              <Plus
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  healthOpen ? "rotate-45" : ""
                                }`}
                              />
                            </button>

                            {healthOpen && (
                              <div className="absolute left-full top-0 ml-1 animate-slide-in">
                                <div className="bg-background border border-border rounded-lg shadow-velocity-lg min-w-[180px] py-2">
                                  {healthSubsectors.map((sub) => (
                                    <Link
                                      key={sub.name}
                                      to={sub.path}
                                      className="block px-4 py-2 text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                                    >
                                      {sub.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>


          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border animate-fade-in">
          <div className="container-custom py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block py-2 font-medium ${
                  isActive(link.path) ? "text-primary" : "text-foreground"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <div className="border-t border-border pt-4">
              <p className="font-semibold text-foreground mb-2">Sectors</p>
              <Link
                to="/minerals"
                className="block py-2 pl-4 text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Minerals
              </Link>
              <p className="font-medium text-foreground mt-2 pl-4">Health Resources:</p>
              {healthSubsectors.map((sub) => (
                <Link
                  key={sub.name}
                  to={sub.path}
                  className="block py-2 pl-8 text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
