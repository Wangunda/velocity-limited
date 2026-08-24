import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, Building, Wrench, GraduationCap } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const Services = () => {
  const serviceCategories = [
    {
      title: "PLANNING",
      icon: ClipboardList,
      link: "/health-resources/planning",
      items: [
        "Market Survey",
        "Business Plan",
        "Strategic Plan",
        "Marketing Plan",
        "Services Plan",
        "Equipment Plan",
        "Human Resources Planning",
        "Prefeasibility Study",
        "Project Feasibility Study",
        "SWOT Analysis",
        "Services Planning",
        "HR Planning",
        "Financial, Cash Flows",
        "Preparation Of IM For Investors",
        "Identifying Key Investors",
        "Legal Services",
        "Formation of Company",
        "Guidance on Share structure",
        "Secretarial Service",
      ],
    },
    {
      title: "INFRASTRUCTURE",
      icon: Building,
      link: "/health-resources/infrastructure",
      items: [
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
      ],
    },
    {
      title: "EQUIPMENT",
      icon: Wrench,
      link: "/health-resources/equipment",
      items: [
        "Medical, Non-Medical Equipment Maintenance",
        "Lab Equipment",
        "Radiology Equipment",
        "ICU Equipment",
        "Critical Care",
        "Kitchen",
        "Laundry",
        "Mortuary",
        "OR Equipment",
        "Clinical Equipment",
        "Furniture",
        "Fittings",
        "C.S.S.D Equipment",
        "ICT",
      ],
    },
    {
      title: "MANAGEMENT & OPERATIONS TRAINING",
      icon: GraduationCap,
      link: "/health-resources/training",
      items: [
        "H.I.M.S",
        "S.O.P.S",
        "Electronic Medical Records",
        "Management Trainings",
        "Biomedical Training",
        "Quality Of Services",
        "Standard Operating Procedures",
        "Facility Management Trainings",
        "Emerging Technologies",
        "ICT Trainings",
        "Artificial Intelligence",
        "Cad & Cam",
        "3d Printing",
        "Data Mining",
        "Data security",
      ],
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Our Services
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Comprehensive project management and consulting services across Planning, Infrastructure,
            Equipment, and Training domains.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {serviceCategories.map((category, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl overflow-hidden card-hover"
              >
                <div className="bg-accent p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h2 className="text-xl font-heading font-bold text-foreground">
                      {category.title}
                    </h2>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-2 mb-6">
                    {category.items.slice(0, 8).map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                    {category.items.length > 8 && (
                      <li className="text-primary font-medium">
                        +{category.items.length - 8} more services
                      </li>
                    )}
                  </ul>
                  <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <Link to={category.link}>
                      Learn More <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Our team of experts can tailor our services to meet your specific project requirements.
            Get in touch to discuss your needs.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-velocity-red-dark">
            <Link to="/contact">
              Contact Our Team <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
