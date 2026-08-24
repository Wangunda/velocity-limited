import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, Target, TrendingUp, Users, FileText, BarChart3 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const Planning = () => {
  const planningServices = [
    {
      icon: ClipboardList,
      title: "Business Planning",
      description: "Comprehensive business plans including market surveys, strategic plans, and marketing plans.",
    },
    {
      icon: Target,
      title: "Feasibility Studies",
      description: "Prefeasibility and project feasibility studies with SWOT analysis.",
    },
    {
      icon: TrendingUp,
      title: "Financial Planning",
      description: "Financial projections, cash flows, and preparation of IM for investors.",
    },
    {
      icon: Users,
      title: "HR Planning",
      description: "Human resources planning and organizational structure guidance.",
    },
    {
      icon: FileText,
      title: "Legal Services",
      description: "Formation of company, share structure guidance, and secretarial services.",
    },
    {
      icon: BarChart3,
      title: "Services Planning",
      description: "Equipment plans, services plans, and operational planning.",
    },
  ];

  const allServices = [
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
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Planning
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Strategic planning services to guide your healthcare project from conception to success.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Strategic Planning Excellence
            </h2>
            <p className="text-muted-foreground text-lg">
              Our key strengths are in guiding clients from CONCEPTION TO OPERATIONS. We provide
              comprehensive planning services that cover every aspect of healthcare project development,
              from initial market surveys to investor preparation.
            </p>
          </div>
        </div>
      </section>

      {/* Key Services */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">
            Planning Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {planningServices.map((service, index) => (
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

      {/* All Services List */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">
            Complete Planning Services
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-4">
              {allServices.map((service, index) => (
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
            Start Planning Today
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Let our experts help you plan your next healthcare project for success.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-velocity-red-dark">
            <Link to="/contact">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Planning;
