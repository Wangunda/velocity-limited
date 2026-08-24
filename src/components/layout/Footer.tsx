import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Insights", path: "/insights" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const sectors = [
    { name: "Minerals", path: "/minerals" },
    { name: "Equipment", path: "/health-resources/equipment" },
    { name: "Infrastructure", path: "/health-resources/infrastructure" },
    { name: "Training", path: "/health-resources/training" },
    { name: "Planning", path: "/health-resources/planning" },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Velocity Project Management Limited" className="h-12 w-auto object-contain bg-background rounded" />
            </div>
            <p className="font-heading font-bold text-lg">
              VELOCITY PROJECT MANAGEMENT LIMITED
            </p>
            <p className="text-muted-foreground text-sm">
              Healthcare Resource Planning
            </p>
            <div className="flex items-center gap-4 pt-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-primary rounded-full hover:bg-primary/80 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-primary rounded-full hover:bg-primary/80 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-primary rounded-full hover:bg-primary/80 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-primary rounded-full hover:bg-primary/80 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Our Sectors</h3>
            <ul className="space-y-3">
              {sectors.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground text-sm">Senior Suites, Transview Estate, Athi River, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+254720604003" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  +254 720 604 003
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:info@velocityprojectmanagement.com" className="text-muted-foreground hover:text-primary transition-colors text-sm break-all">
                  info@velocityprojectmanagement.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-muted-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Velocity Project Management Limited. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Site by <a href="https://beicodeltd.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Beicode Enterprises Limited</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
