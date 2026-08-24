import { Link } from "react-router-dom";
import { ArrowRight, Wrench, Settings, Stethoscope, Monitor, Thermometer } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const Equipment = () => {
  const equipmentCategories = [
    {
      title: "Medical Equipment",
      items: ["Lab Equipment", "Radiology Equipment", "ICU Equipment", "Critical Care", "OR Equipment", "Clinical Equipment"],
    },
    {
      title: "Support Equipment",
      items: ["Kitchen", "Laundry", "Mortuary", "C.S.S.D Equipment", "Furniture", "Fittings"],
    },
    {
      title: "Technology",
      items: ["ICT Systems", "Medical Records Systems", "Hospital Information Systems", "Diagnostic Equipment"],
    },
  ];

  const services = [
    {
      icon: Wrench,
      title: "Equipment Maintenance",
      description: "Comprehensive maintenance services for medical and non-medical equipment.",
    },
    {
      icon: Settings,
      title: "Installation",
      description: "Professional installation and commissioning of healthcare equipment.",
    },
    {
      icon: Stethoscope,
      title: "Procurement",
      description: "Expert guidance on equipment selection and procurement processes.",
    },
    {
      icon: Monitor,
      title: "Training",
      description: "User training and technical support for equipment operation.",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Equipment
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Comprehensive healthcare equipment solutions from procurement to maintenance.
          </p>
        </div>
      </section>

      {/* Equipment Categories */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">
            Equipment Categories
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {equipmentCategories.map((category, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <h3 className="font-heading font-bold text-xl text-foreground mb-4 pb-4 border-b border-border">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2 text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-background rounded-xl p-6 border border-border card-hover text-center"
              >
                <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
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

      {/* CTA */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Need Equipment Solutions?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Our team can help you with all your healthcare equipment needs.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-velocity-red-dark">
            <Link to="/contact">
              Contact Us <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Equipment;
