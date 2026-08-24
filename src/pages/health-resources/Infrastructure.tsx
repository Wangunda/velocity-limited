import { Link } from "react-router-dom";
import { ArrowRight, Building, HardHat, Ruler, Zap, Droplet, Paintbrush } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const Infrastructure = () => {
  const services = [
    {
      icon: Ruler,
      title: "Design of Concept & Development",
      description: "Comprehensive concept development and detailed design services for healthcare facilities.",
    },
    {
      icon: Building,
      title: "Architectural Services",
      description: "Full architectural services including site surveys and structural design.",
    },
    {
      icon: Zap,
      title: "MEP Engineering",
      description: "Mechanical, electrical, and plumbing design and installation services.",
    },
    {
      icon: Paintbrush,
      title: "Interior Design",
      description: "Healthcare-specific interior design focusing on patient comfort and functionality.",
    },
    {
      icon: Droplet,
      title: "Medical Gases Planning",
      description: "Specialized planning and installation of medical gas systems.",
    },
    {
      icon: HardHat,
      title: "Project Management",
      description: "End-to-end project management for healthcare construction projects.",
    },
  ];

  const fullServices = [
    "Design of Concept & Development",
    "Site Survey",
    "Architectural",
    "Structural",
    "Mechanical",
    "Electrical",
    "Plumbing",
    "Interior",
    "Equipment planning",
    "Infection control measures",
    "Space planning",
    "Medical Gases Planning",
    "Procurement Services",
    "Pre-tender activities",
    "Post-tender activities",
    "Project Management Services",
    "Quality, Quantity and Testing Services",
    "E.P.C. & F",
    "Turnkey Services",
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Infrastructure
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Complete healthcare infrastructure development from concept to completion.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Building Healthcare Excellence
            </h2>
            <p className="text-muted-foreground text-lg">
              Our infrastructure services cover every aspect of healthcare facility development,
              from initial concept design through construction and commissioning. We ensure your
              facility meets the highest standards of quality, safety, and efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Key Services */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">
            Key Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-background rounded-xl p-6 border border-border card-hover"
              >
                <div className="w-14 h-14 rounded-lg bg-accent flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Service List */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">
            Complete Infrastructure Services
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-4">
              {fullServices.map((service, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-foreground">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Ready to Build?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Let us help you develop world-class healthcare infrastructure.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-velocity-red-dark">
            <Link to="/contact">
              Start Your Project <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Infrastructure;
